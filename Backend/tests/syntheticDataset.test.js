import test from 'node:test';
import assert from 'node:assert/strict';
import { createSyntheticDataset, stableObjectId, summarizeSyntheticDataset } from '../qa/syntheticDataset.js';
import { assertSafeTestDatabase } from '../qa/safety.js';
import { validateJwtSecret } from '../config/security.js';
import { canAccessProject, isProjectMember } from '../lib/projectAccess.js';
import { serializePublicProfile } from '../lib/publicProfile.js';

const referenceDate = new Date('2026-12-19T00:00:00.000Z');

test('creates the requested deterministic minimum dataset', () => {
  const first = createSyntheticDataset({ referenceDate });
  const second = createSyntheticDataset({ referenceDate });
  const summary = summarizeSyntheticDataset(first);

  assert.deepEqual(summary, {
    students: 60,
    staffAccounts: 3,
    organizations: 5,
    projects: 15,
    projectTeams: 15,
    projectTasks: 100,
    projectMilestones: 35,
    directMessages: 150,
    directConversations: 30,
    connectionRequests: 40,
    posts: 15,
    notifications: 150,
    challenges: 8,
    challengeSubmissions: 25,
    opportunities: 20,
    opportunityApplications: 50,
    knowledgeDocuments: 100,
    resumes: 60,
    githubProfiles: 60,
    repositories: 100,
    projectConversations: 12,
    projectMessages: 300,
    certifications: 40,
    activityRecords: 200,
    aiRecommendations: 50,
    aiEvaluationCases: 100,
  });
  assert.deepEqual(first.users.map(({ id, email, userName }) => [id, email, userName]),
    second.users.map(({ id, email, userName }) => [id, email, userName]));
  assert.equal(new Set(first.students.map(({ studentId }) => studentId)).size, 60);
  assert.equal(new Set(first.students.map(({ fullName }) => fullName)).size, 60);
  assert.equal(first.students.every(({ role }) => role === 'student'), true);
  assert.equal(first.students.every(({ email }) => email.endsWith('@commune.test')), true);
  assert.equal(new Set(first.students.map(({ profilePicture }) => profilePicture)).size, 60);
  assert.equal(first.students.every(({ profilePicture }, index) =>
    profilePicture === `/avatars/qa-student-${String(index + 1).padStart(2, '0')}.svg`,
  ), true);
  assert.equal(first.users.slice(60).every(({ profilePicture }) =>
    profilePicture.startsWith('/avatars/qa-'),
  ), true);
  assert.equal(first.students.every(({ about, experience }) =>
    about.length > 100 && experience[0].description.length > 40,
  ), true);
  assert.match(stableObjectId('commune-qa-v1-student-1'), /^[a-f0-9]{24}$/);
});

test('links seeded records only to existing synthetic entities', () => {
  const dataset = createSyntheticDataset({ referenceDate });
  const userIds = new Set(dataset.users.map(({ id }) => id));
  const studentIds = new Set(dataset.students.map(({ id }) => id));
  const projectIds = new Set(dataset.projects.map(({ id }) => id));
  const postIds = new Set(dataset.posts.map(({ id }) => id));

  for (const project of dataset.projects) {
    assert.equal(userIds.has(project.owner), true);
    for (const member of project.members) assert.equal(userIds.has(member.user), true);
    for (const task of project.tasks) {
      assert.equal(project.members.some(({ user }) => user === task.assignee), true);
    }
  }
  for (const request of dataset.connectionRequests) {
    assert.equal(studentIds.has(request.sender), true);
    assert.equal(studentIds.has(request.recipient), true);
    assert.notEqual(request.sender, request.recipient);
  }
  for (const message of dataset.messages) {
    assert.equal(studentIds.has(message.senderId), true);
    assert.equal(studentIds.has(message.receiverId), true);
    assert.notEqual(message.senderId, message.receiverId);
  }
  const directConversations = new Set(dataset.messages.map((message) =>
    [message.senderId, message.receiverId].sort().join(':'),
  ));
  assert.equal(directConversations.size, 30);
  for (const notification of dataset.notifications) {
    assert.equal(studentIds.has(notification.recipient), true);
    assert.equal(studentIds.has(notification.relatedUser), true);
    assert.equal(postIds.has(notification.relatedPost), true);
  }
  for (const challenge of dataset.challenges) {
    for (const submission of challenge.submissions) {
      assert.equal(projectIds.has(submission.project), true);
      assert.equal(studentIds.has(submission.submittedBy), true);
    }
  }
  for (const opportunity of dataset.opportunities) {
    for (const application of opportunity.applications) {
      assert.equal(studentIds.has(application.applicant), true);
    }
  }
});

test('synthetic activity dates are bounded to the configured historical window', () => {
  const dataset = createSyntheticDataset({ referenceDate });
  const activities = dataset.fixtureRecords
    .filter(({ entityType }) => entityType === 'activity')
    .map(({ payload }) => payload.occurredAt);

  assert.equal(activities.length, 200);
  for (const date of activities) {
    const ageDays = (referenceDate.getTime() - date.getTime()) / 86_400_000;
    assert.ok(ageDays >= 0 && ageDays < 180);
  }
});

test('database safety guard requires explicit test configuration and isolated database name', () => {
  const uri = 'mongodb://qa-user:qa-password@localhost:27017/commune_qa?authSource=admin';
  assert.equal(assertSafeTestDatabase({ uri, nodeEnv: 'test' }), 'commune_qa');
  assert.throws(() => assertSafeTestDatabase({ uri, nodeEnv: 'development' }), /NODE_ENV=test/);
  assert.throws(() => assertSafeTestDatabase({ uri: undefined, nodeEnv: 'test' }), /explicit MONGODB_TEST_URI/);
  assert.throws(() => assertSafeTestDatabase({
    uri,
    nodeEnv: 'test',
    productionUris: [uri],
  }), /must not match MONGODB_URI or MONGO_URI/);
  assert.throws(() => assertSafeTestDatabase({
    uri: 'mongodb://localhost:27017/commune',
    nodeEnv: 'test',
  }), /isolated database/);
  assert.throws(() => assertSafeTestDatabase({
    uri: 'https://localhost:27017/commune_qa',
    nodeEnv: 'test',
  }), /MongoDB protocol/);
});

test('JWT configuration rejects missing or weak secrets instead of using a fallback', () => {
  assert.throws(() => validateJwtSecret(undefined), /at least 32 characters/);
  assert.throws(() => validateJwtSecret('known-default-secret'), /at least 32 characters/);
  const secret = 'a-test-secret-that-is-long-enough-123456';
  assert.equal(validateJwtSecret(secret), secret);
});

test('project access rules protect private work and limit task access to members', () => {
  const owner = { _id: 'owner-id', organization: 'org-a' };
  const member = { _id: 'member-id', organization: 'org-a' };
  const sameOrganization = { _id: 'colleague-id', organization: 'org-a' };
  const outsider = { _id: 'outsider-id', organization: 'org-b' };
  const privateProject = {
    owner: 'owner-id',
    organization: 'org-a',
    visibility: 'private',
    members: [{ user: 'member-id' }],
  };
  const organizationProject = { ...privateProject, visibility: 'organization' };
  const publicProject = { ...privateProject, visibility: 'public' };

  assert.equal(isProjectMember(owner, privateProject), true);
  assert.equal(isProjectMember(member, privateProject), true);
  assert.equal(isProjectMember(sameOrganization, privateProject), false);
  assert.equal(canAccessProject(sameOrganization, organizationProject), true);
  assert.equal(canAccessProject(outsider, organizationProject), false);
  assert.equal(canAccessProject(outsider, privateProject), false);
  assert.equal(canAccessProject(outsider, publicProject), true);
});

test('guest profile responses expose only approved summary fields', () => {
  const user = {
    _id: 'user-id',
    fullName: 'Sample Member',
    userName: 'sample-member',
    email: 'private@example.test',
    password: 'hashed-password',
    dob: new Date('2000-01-01'),
    headline: 'Student builder',
    location: 'Pune',
    profilePicture: '/avatar.png',
    about: 'Detailed private introduction',
    skills: ['React'],
    experience: [{ title: 'Intern' }],
    education: [{ school: 'University' }],
    interests: ['Open source'],
    connections: ['friend-id'],
    consent: { recruiterProfileSharing: false },
  };
  const guestProfile = serializePublicProfile(user);
  const memberProfile = serializePublicProfile(user, { isAuthenticated: true });

  assert.deepEqual(Object.keys(guestProfile).sort(), [
    '_id', 'connectionCount', 'fullName', 'headline', 'location', 'profilePicture', 'skills', 'userName',
  ].sort());
  assert.equal(guestProfile.connectionCount, 1);
  assert.equal('email' in guestProfile, false);
  assert.equal('dob' in guestProfile, false);
  assert.equal('password' in guestProfile, false);
  assert.equal('about' in guestProfile, false);
  assert.equal(memberProfile.about, user.about);
  assert.equal(memberProfile.experience, user.experience);
  assert.equal('email' in memberProfile, false);
  assert.equal('consent' in memberProfile, false);
});
