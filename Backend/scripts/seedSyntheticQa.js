import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { createSyntheticDataset, summarizeSyntheticDataset } from '../qa/syntheticDataset.js';
import { assertSafeTestDatabase } from '../qa/safety.js';
import Organization from '../models/organizationModel.js';
import User from '../models/user.model.js';
import Project from '../models/projectModel.js';
import ConnectionRequest from '../models/connectionRequest.model.js';
import Message from '../models/message.model.js';
import Challenge from '../models/challengeModel.js';
import Opportunity from '../models/opportunityModel.js';
import Notification from '../models/notification.model.js';
import Post from '../models/post.model.js';
import RagDocument from '../models/ragDocumentModel.js';
import QaFixture from '../models/qaFixture.model.js';

const toObjectId = (id) => new mongoose.Types.ObjectId(id);

async function upsertById(Model, records) {
  if (!records.length) return;
  await Model.bulkWrite(records.map(({ id, ...record }) => ({
    updateOne: {
      filter: { _id: toObjectId(id) },
      update: { $setOnInsert: { _id: toObjectId(id), ...record } },
      upsert: true,
    },
  })), { ordered: true });
}

async function upsertUsers(records) {
  if (!records.length) return;
  await User.bulkWrite(records.map(({ id, role, profilePicture, ...record }) => ({
    updateOne: {
      filter: { email: record.email },
      update: {
        $setOnInsert: { _id: toObjectId(id), ...record },
        $set: { role, profilePicture },
      },
      upsert: true,
    },
  })), { ordered: true });
}

async function upsertQaFixtures(seedVersion, records) {
  if (!records.length) return;
  await QaFixture.bulkWrite(records.map(({ entityType, fixtureId, payload }) => ({
    updateOne: {
      filter: { seedVersion, entityType, fixtureId },
      update: { $setOnInsert: { seedVersion, entityType, fixtureId, payload } },
      upsert: true,
    },
  })), { ordered: true });
}

function referenceDateFromEnvironment() {
  const configuredDate = process.env.QA_REFERENCE_DATE;
  if (!configuredDate) return new Date('2026-12-19T00:00:00.000Z');
  const parsedDate = new Date(configuredDate);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error('QA_REFERENCE_DATE must be a valid ISO date');
  }
  return parsedDate;
}

async function seed() {
  const uri = process.env.MONGODB_TEST_URI;
  const databaseName = assertSafeTestDatabase({
    uri,
    nodeEnv: process.env.NODE_ENV,
    productionUris: [process.env.MONGODB_URI, process.env.MONGO_URI],
  });
  const dataset = createSyntheticDataset({ referenceDate: referenceDateFromEnvironment() });

  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

  const studentIds = new Set(dataset.students.map(({ id }) => id));
  const userRecords = dataset.users.map((user) => {
    const organizationId = user.organizationId
      || (user.role === 'recruiter'
        ? dataset.organizations[4].id
        : dataset.organizations[0].id);
    const { id, organizationId: ignoredOrganizationId, password, ...userFields } = user;
    return {
      id,
      ...userFields,
      password: bcrypt.hashSync(password, 10),
      organization: toObjectId(organizationId),
      connections: user.connections.filter((connectionId) => studentIds.has(connectionId)).map(toObjectId),
    };
  });

  const organizationRecords = dataset.organizations.map((organization) => {
    const members = dataset.users
      .filter((user) => {
        const orgId = user.organizationId
          || (user.role === 'recruiter'
            ? dataset.organizations[4].id
            : dataset.organizations[0].id);
        return orgId === organization.id;
      })
      .map((user) => ({
        user: toObjectId(user.id),
        role: user.role === 'admin' || user.role === 'institution' ? 'admin' : 'member',
      }));
    return { ...organization, members };
  });

  const projectRecords = dataset.projects.map((project) => ({
    ...project,
    owner: toObjectId(project.owner),
    organization: toObjectId(project.organization),
    members: project.members.map((member) => ({ ...member, user: toObjectId(member.user) })),
    tasks: project.tasks.map((task) => ({ ...task, assignee: toObjectId(task.assignee) })),
  }));
  const requestRecords = dataset.connectionRequests.map((request) => ({
    ...request,
    sender: toObjectId(request.sender),
    recipient: toObjectId(request.recipient),
  }));
  const messageRecords = dataset.messages.map((message) => ({
    ...message,
    senderId: toObjectId(message.senderId),
    receiverId: toObjectId(message.receiverId),
  }));
  const challengeRecords = dataset.challenges.map((challenge) => ({
    ...challenge,
    publishedBy: toObjectId(challenge.publishedBy),
    submissions: challenge.submissions.map((submission) => ({
      ...submission,
      project: toObjectId(submission.project),
      submittedBy: toObjectId(submission.submittedBy),
    })),
  }));
  const opportunityRecords = dataset.opportunities.map((opportunity) => ({
    ...opportunity,
    organization: toObjectId(opportunity.organization),
    publisher: toObjectId(opportunity.publisher),
    applications: opportunity.applications.map((application) => ({
      ...application,
      applicant: toObjectId(application.applicant),
    })),
  }));
  const notificationRecords = dataset.notifications.map((notification) => ({
    ...notification,
    recipient: toObjectId(notification.recipient),
    relatedUser: toObjectId(notification.relatedUser),
    relatedPost: toObjectId(notification.relatedPost),
  }));
  const postRecords = dataset.posts.map((post) => ({
    ...post,
    author: toObjectId(post.author),
    likes: post.likes.map(toObjectId),
    comments: post.comments.map((comment) => ({ ...comment, user: toObjectId(comment.user) })),
  }));
  const knowledgeRecords = dataset.knowledgeDocuments.map((document) => ({
    ...document,
    organization: document.organization ? toObjectId(document.organization) : null,
  }));

  await upsertById(Organization, organizationRecords);
  await upsertUsers(userRecords);
  await upsertById(Project, projectRecords);
  await upsertById(ConnectionRequest, requestRecords);
  await upsertById(Message, messageRecords);
  await upsertById(Challenge, challengeRecords);
  await upsertById(Opportunity, opportunityRecords);
  await upsertById(Post, postRecords);
  await upsertById(Notification, notificationRecords);
  await upsertById(RagDocument, knowledgeRecords);
  await upsertQaFixtures(dataset.seedVersion, dataset.fixtureRecords);

  console.log(JSON.stringify({
    database: databaseName,
    seedVersion: dataset.seedVersion,
    note: 'Upsert-only seed completed; no existing or production records were deleted.',
    counts: summarizeSyntheticDataset(dataset),
  }, null, 2));
}

try {
  await seed();
} catch (error) {
  console.error(`Synthetic QA seed failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
