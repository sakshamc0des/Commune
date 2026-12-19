import { createHash } from 'node:crypto';

const firstNames = [
  'Aarav', 'Aditi', 'Advait', 'Anaya', 'Arjun', 'Diya', 'Ishaan', 'Kavya',
  'Kabir', 'Meera', 'Neil', 'Nisha', 'Rohan', 'Sana', 'Vihaan', 'Zoya',
  'Aarohi', 'Dev', 'Ira', 'Kian',
  'Anika', 'Dhruv', 'Ishita', 'Mihir', 'Navya', 'Reyansh', 'Samaira',
  'Shaurya', 'Tara', 'Vedant',
];
const lastNames = [
  'Sharma', 'Patel', 'Rao', 'Mehta', 'Nair', 'Kapoor', 'Iyer', 'Khan',
  'Das', 'Joshi', 'Malhotra', 'Sen', 'Reddy', 'Bose', 'Verma', 'Saxena',
  'Kulkarni', 'Gill', 'Menon', 'Chauhan',
  'Bhat', 'Chatterjee', 'Desai', 'Ghosh', 'Jain', 'Kaur', 'Mishra',
  'Pillai', 'Sethi', 'Thakur', 'Trivedi',
];
const cities = ['Bengaluru', 'Pune', 'Jaipur', 'Kochi', 'Delhi NCR', 'Chennai'];
const experienceOrganizations = [
  'Campus Innovation Lab',
  'Student Research Group',
  'Community Design Studio',
  'Open Source Collective',
  'University Computing Society',
];
const skillPool = [
  'JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL',
  'Machine Learning', 'UI Design', 'Figma', 'Java', 'C++', 'Data Analysis',
  'Express', 'TypeScript', 'Cloud Computing', 'Cybersecurity',
];
const interestPool = [
  'Accessible technology', 'Climate action', 'Open source', 'Education',
  'Public health', 'Creative coding', 'Robotics', 'Civic technology',
];
const rolePool = [
  'Frontend Developer', 'Backend Developer', 'Data Scientist',
  'Product Designer', 'Machine Learning Engineer', 'Project Lead',
];
const universities = [
  'Northstar Institute of Technology',
  'Riverbend University',
  'Cedar Valley College',
  'Coastal School of Engineering',
];
const departments = [
  ['Computer Science', 'Software Engineering', 'Artificial Intelligence'],
  ['Design', 'Information Systems', 'Data Science'],
  ['Electrical Engineering', 'Business Analytics', 'Mathematics'],
];
const technologies = [
  ['React', 'Node.js', 'MongoDB'],
  ['Python', 'FastAPI', 'PostgreSQL'],
  ['TypeScript', 'Express', 'Redis'],
  ['Python', 'scikit-learn', 'Docker'],
  ['Figma', 'React', 'Tailwind CSS'],
];
const projectTopics = [
  'Campus accessibility map',
  'Peer tutoring exchange',
  'Open climate data dashboard',
  'Student wellbeing check-in',
  'Research paper discovery',
  'Community food-share planner',
  'Accessible lecture notes',
  'Local transit reliability tracker',
  'Campus energy monitor',
  'Volunteer opportunity matcher',
  'Student portfolio builder',
  'Open-source contribution guide',
  'Study group scheduler',
  'Campus lost-and-found',
  'Low-bandwidth learning toolkit',
];
const challengeTopics = [
  'Build for accessible campus navigation',
  'Reduce food waste through better coordination',
  'Make public data easier to understand',
  'Create a low-bandwidth learning tool',
  'Improve student-community volunteering',
  'Prototype a safer late-night commute',
  'Make research collaboration more inclusive',
  'Design a campus climate action project',
];
const opportunityTopics = [
  'Junior Full-Stack Intern',
  'Data for Good Research Fellow',
  'Product Design Intern',
  'Open Source Engineering Intern',
  'Campus Innovation Associate',
];

const stableHex = (value) => createHash('sha256').update(value).digest('hex');
export const stableObjectId = (value) => stableHex(value).slice(0, 24);
const pick = (items, index) => items[index % items.length];
const offsetDate = (referenceDate, days) => new Date(referenceDate.getTime() - days * 86_400_000);

export function createSyntheticDataset({
  referenceDate = new Date('2026-12-19T00:00:00.000Z'),
} = {}) {
  if (!(referenceDate instanceof Date) || Number.isNaN(referenceDate.getTime())) {
    throw new TypeError('referenceDate must be a valid Date');
  }

  const organizationDefinitions = [
    ...universities.map((name, index) => ({
      id: stableObjectId(`commune-qa-v1-org-${index}`),
      name,
      type: 'college',
      slug: `commune-qa-campus-${index + 1}`,
    })),
    {
      id: stableObjectId('commune-qa-v1-org-employer'),
      name: 'Synthetic Civic Technology Lab',
      type: 'company',
      slug: 'commune-qa-civic-lab',
    },
  ];

  const students = Array.from({ length: 60 }, (_, index) => {
    const number = index + 1;
    const fullName = `${pick(firstNames, index)} ${pick(lastNames, index * 7 + 3)}`;
    const skills = Array.from({ length: 5 }, (_, skillIndex) =>
      pick(skillPool, index * 3 + skillIndex * 5),
    );
    const orgIndex = index % universities.length;
    const year = 1 + (index % 4);
    const fieldOfStudy = pick(departments[orgIndex % departments.length], index);
    const role = pick(rolePool, index);
    const featuredProject = pick(projectTopics, index);
    const interest = pick(interestPool, index + 1);
    return {
      id: stableObjectId(`commune-qa-v1-student-${number}`),
      fullName,
      firstName: fullName.split(' ')[0],
      lastName: fullName.split(' ').slice(1).join(' '),
      email: `student-${String(number).padStart(2, '0')}@commune.test`,
      userName: `qa-student-${String(number).padStart(2, '0')}`,
      role: 'student',
      studentId: `STU-${stableHex(`commune-qa-v1-student-id-${number}`).slice(0, 6).toUpperCase()}`,
      password: `Commune-QA-Only-${String(number).padStart(2, '0')}`,
      dob: new Date(Date.UTC(2001 + (index % 5), index % 12, 1 + (index % 26))),
      profilePicture: `/avatars/qa-student-${String(number).padStart(2, '0')}.svg`,
      headline: `${role} · Year ${year} ${fieldOfStudy} student`,
      location: `${pick(cities, index)}${index % 3 === 0 ? ' · Open to remote' : ''}`,
      about: `I’m a ${year}${year === 1 ? 'st' : year === 2 ? 'nd' : year === 3 ? 'rd' : 'th'}-year ${fieldOfStudy} student at ${universities[orgIndex]}. I enjoy working on ${interest.toLowerCase()} and recently explored ${featuredProject.toLowerCase()}. I’m currently building my skills in ${skills.slice(0, 3).join(', ')} and would love to collaborate with people who care about practical, thoughtful technology.`,
      skills,
      skillProfiles: skills.map((name, skillIndex) => ({
        name,
        proficiency: 35 + ((index * 7 + skillIndex * 13) % 66),
        evidence: [`qa-project-${String((index + skillIndex) % 15 + 1).padStart(2, '0')}`],
        verified: (index + skillIndex) % 4 === 0,
      })),
      interests: Array.from({ length: 2 }, (_, interestIndex) =>
        pick(interestPool, index + interestIndex * 3),
      ),
      careerPreferences: {
        targetRole: pick(rolePool, index + 2),
        availability: pick(['open', 'part-time', 'weekends'], index),
        collaborationStyle: pick(['team', 'async', 'pairing'], index + 1),
      },
      organizationId: organizationDefinitions[orgIndex].id,
      education: [{
        school: universities[orgIndex],
        fieldOfStudy,
        startYear: 2022 + (index % 3),
        endYear: 2026 + (index % 4),
      }],
      experience: [{
        title: pick(rolePool, index + 1),
        company: pick(experienceOrganizations, index),
        startDate: offsetDate(referenceDate, 180 + (index % 90)),
        endDate: offsetDate(referenceDate, 120 + (index % 90)),
        description: `Collaborated on ${featuredProject.toLowerCase()}, contributing ${skills.slice(0, 2).join(' and ')} work and sharing progress with a small student team.`,
      }],
      githubUsername: `commune-qa-student-${String(number).padStart(2, '0')}`,
      connections: [],
      createdAt: offsetDate(referenceDate, 180 - (index % 90)),
    };
  });

  const staff = ['recruiter', 'institution', 'admin'].map((role, index) => ({
    id: stableObjectId(`commune-qa-v1-staff-${role}`),
    fullName: `Synthetic QA ${role[0].toUpperCase()}${role.slice(1)}`,
    email: `${role}@commune.test`,
    userName: `qa-${role}`,
    password: `Commune-QA-Only-${role}`,
    dob: new Date(Date.UTC(1990 + index, 0, 15)),
    role,
    profilePicture: `/avatars/qa-${role}.svg`,
    headline: `Synthetic ${role} account for controlled role tests`,
    about: 'Synthetic QA account. Do not use outside an isolated test database.',
    skills: [],
    skillProfiles: [],
    interests: [],
    careerPreferences: { targetRole: '', availability: 'open', collaborationStyle: 'team' },
    connections: [],
    createdAt: offsetDate(referenceDate, 120 + index),
  }));
  const allUsers = [...students, ...staff];

  const connectionRequests = Array.from({ length: 40 }, (_, index) => ({
    id: stableObjectId(`commune-qa-v1-connection-request-${index + 1}`),
    sender: students[index % students.length].id,
    recipient: students[(index * 7 + 11) % students.length].id,
    status: index < 12 ? 'accepted' : 'pending',
    createdAt: offsetDate(referenceDate, 1 + (index % 89)),
  })).filter((request) => request.sender !== request.recipient);
  for (const request of connectionRequests.filter(({ status }) => status === 'accepted')) {
    students.find(({ id }) => id === request.sender).connections.push(request.recipient);
    students.find(({ id }) => id === request.recipient).connections.push(request.sender);
  }

  const projectTaskCounts = Array.from({ length: 15 }, (_, index) => index < 10 ? 7 : 6);
  const projectMilestoneCounts = Array.from({ length: 15 }, (_, index) => index < 5 ? 3 : 2);
  const projects = projectTopics.map((name, index) => {
    const owner = students[index].id;
    const memberIds = Array.from({ length: 5 }, (_, memberIndex) =>
      students[(index * 3 + memberIndex * 7) % students.length].id,
    );
    const members = [...new Set([owner, ...memberIds])].map((user, memberIndex) => ({
      user,
      role: memberIndex === 0 ? 'project lead' : pick(['developer', 'designer', 'researcher'], index + memberIndex),
      joinedAt: offsetDate(referenceDate, 150 - ((index + memberIndex) % 90)),
    }));
    return {
      id: stableObjectId(`commune-qa-v1-project-${index + 1}`),
      name,
      description: `${name}: synthetic team project for QA workflows and relationship checks.`,
      owner,
      organization: students[index].organizationId,
      requiredSkills: students[index].skills.slice(0, 3).map((skill, skillIndex) => ({
        name: skill,
        level: 45 + skillIndex * 15,
        required: true,
      })),
      technologies: pick(technologies, index),
      interests: students[index].interests,
      members,
      visibility: index % 3 === 0 ? 'organization' : 'public',
      tasks: Array.from({ length: projectTaskCounts[index] }, (_, taskIndex) => ({
        title: `${['Design', 'Implement', 'Review', 'Document'][taskIndex % 4]} ${name.toLowerCase()} ${taskIndex + 1}`,
        description: 'Synthetic task assigned to an existing project member.',
        status: pick(['todo', 'in_progress', 'review', 'done'], index + taskIndex),
        assignee: members[(taskIndex + 1) % members.length].user,
        dueDate: offsetDate(referenceDate, -((index + taskIndex) % 30)),
        priority: pick(['low', 'medium', 'high'], taskIndex + index),
      })),
      milestones: Array.from({ length: projectMilestoneCounts[index] }, (_, milestoneIndex) => ({
        title: `${['Discovery', 'Prototype', 'Pilot'][milestoneIndex]} milestone`,
        dueDate: offsetDate(referenceDate, -(15 + index + milestoneIndex * 14)),
        completed: (index + milestoneIndex) % 3 === 0,
      })),
      status: pick(['planning', 'active', 'completed'], index),
      createdAt: offsetDate(referenceDate, 160 - (index % 70)),
    };
  });

  const messages = Array.from({ length: 30 }, (_, conversationIndex) =>
    Array.from({ length: 5 }, (_, messageIndex) => {
      const firstParticipant = students[(conversationIndex * 2) % students.length];
      const secondParticipant = students[(conversationIndex * 2 + 1) % students.length];
      const sender = messageIndex % 2 === 0 ? firstParticipant : secondParticipant;
      const receiver = messageIndex % 2 === 0 ? secondParticipant : firstParticipant;
      return {
        id: stableObjectId(`commune-qa-v1-direct-message-${conversationIndex}-${messageIndex}`),
        senderId: sender.id,
        receiverId: receiver.id,
        text: [
          'I reviewed the prototype and left notes on the project board.',
          'Could we agree on the response schema before integrating the endpoint?',
          'The validation set needs a slice for missing values and class imbalance.',
          'I can take the accessibility review; please share the latest build.',
          'The tests are green locally. I will add the edge cases before merge.',
        ][messageIndex],
        createdAt: offsetDate(referenceDate, 80 - conversationIndex - messageIndex),
      };
    }),
  ).flat();

  const challenges = challengeTopics.map((title, index) => ({
    id: stableObjectId(`commune-qa-v1-challenge-${index + 1}`),
    title,
    description: `${title}. A synthetic challenge for role, submission, and project relation tests.`,
    publishedBy: staff[1].id,
    requiredSkills: students[index].skills.slice(0, 2),
    startDate: offsetDate(referenceDate, 100),
    endDate: offsetDate(referenceDate, -30),
    status: 'open',
    submissions: Array.from({ length: index === 0 ? 4 : 3 }, (_, submissionIndex) => {
      const student = students[(index * 6 + submissionIndex) % students.length];
      return {
        teamName: `QA Challenge Team ${index + 1}-${submissionIndex + 1}`,
        project: projects[(index + submissionIndex) % projects.length].id,
        submittedBy: student.id,
        status: submissionIndex % 3 === 0 ? 'reviewed' : 'submitted',
      };
    }),
    createdAt: offsetDate(referenceDate, 110 - index),
  }));

  const opportunities = Array.from({ length: 20 }, (_, index) => ({
    id: stableObjectId(`commune-qa-v1-opportunity-${index + 1}`),
    title: `${pick(opportunityTopics, index)} ${index + 1}`,
    description: 'Synthetic role for opportunity matching, eligibility, and application tests.',
    organization: organizationDefinitions[universities.length].id,
    publisher: staff[0].id,
    type: index % 2 === 0 ? 'internship' : 'job',
    requiredSkills: students[index].skills.slice(0, 3),
    location: pick(['Remote', 'Hybrid', 'On campus'], index),
    eligibility: { degree: ['undergraduate'], year: [1, 2, 3, 4] },
    deadline: offsetDate(referenceDate, -(10 + index)),
    status: 'open',
    applications: Array.from({ length: index < 10 ? 3 : 2 }, (_, applicationIndex) => ({
      applicant: students[(index * 4 + applicationIndex * 9) % students.length].id,
      status: pick(['submitted', 'shortlisted', 'rejected'], index + applicationIndex),
      appliedAt: offsetDate(referenceDate, 60 - index - applicationIndex),
    })),
    createdAt: offsetDate(referenceDate, 90 - index),
  }));

  const notifications = Array.from({ length: 150 }, (_, index) => ({
    id: stableObjectId(`commune-qa-v1-notification-${index + 1}`),
    recipient: students[(index * 5 + 2) % students.length].id,
    relatedUser: students[(index * 7 + 1) % students.length].id,
    relatedPost: stableObjectId(`commune-qa-v1-post-${(index % 15) + 1}`),
    type: pick(['like', 'comment', 'connectionAccepted'], index),
    read: index % 3 === 0,
    createdAt: offsetDate(referenceDate, index % 90),
  }));

  const posts = Array.from({ length: 15 }, (_, index) => ({
    id: stableObjectId(`commune-qa-v1-post-${index + 1}`),
    author: students[index].id,
    content: `Synthetic project update ${index + 1}: ${projectTopics[index]} team shared a progress note.`,
    likes: students.slice(index + 1, index + 4).map(({ id }) => id),
    comments: [{
      content: 'Thanks for sharing the update. The next steps are clear.',
      user: students[(index + 10) % students.length].id,
      createdAt: offsetDate(referenceDate, 4 + index),
    }],
    createdAt: offsetDate(referenceDate, 70 - index),
  }));

  const knowledgeDocuments = Array.from({ length: 100 }, (_, index) => ({
    id: stableObjectId(`commune-qa-v1-knowledge-${index + 1}`),
    title: `Synthetic campus knowledge note ${index + 1}`,
    text: `QA reference ${index + 1}: ${projectTopics[index % projectTopics.length]} teams should document goals, evidence, owners, milestones, accessibility constraints, and review decisions.`,
    sourceType: 'document',
    visibility: index % 5 === 0 ? 'organization' : 'public',
    organization: index % 5 === 0 ? students[index % students.length].organizationId : null,
    allowedUsers: [],
    createdAt: offsetDate(referenceDate, 150 - (index % 90)),
  }));

  const fixtureRecords = [
    ...students.map((student, index) => ({
      entityType: 'studentProfile',
      fixtureId: `qa-student-profile-${String(index + 1).padStart(2, '0')}`,
      payload: {
        studentId: student.studentId,
        userId: student.id,
        college: universities[index % universities.length],
        university: universities[index % universities.length],
        department: pick(departments[index % departments.length], index),
        branch: pick(departments[(index + 1) % departments.length], index + 2),
        academicYear: 1 + (index % 4),
        semester: 1 + ((index * 2) % 8),
        graduationYear: 2026 + (index % 4),
        cgpa: Number((6.2 + ((index * 17) % 38) / 10).toFixed(1)),
        preferredRoles: [pick(rolePool, index), pick(rolePool, index + 2)],
        learningGoals: [
          `Build stronger ${pick(skillPool, index)} projects`,
          `Practice collaborative ${pick(rolePool, index + 1)} workflows`,
        ],
        profileCompletion: 55 + ((index * 11) % 46),
        visibility: index % 4 === 0 ? 'private' : 'connections',
        privacyPreferences: { recruiterSharing: index % 3 === 0, showEmail: false },
        lastActiveAt: offsetDate(referenceDate, index % 30),
      },
    })),
    ...Array.from({ length: 60 }, (_, index) => ({
      entityType: 'resume',
      fixtureId: `qa-resume-${String(index + 1).padStart(2, '0')}`,
      payload: {
        ownerId: students[index].id,
        fileName: `synthetic-resume-${index + 1}.txt`,
        text: `${students[index].fullName} — ${students[index].skills.join(', ')}. Synthetic resume text for parser tests.`,
      },
    })),
    ...Array.from({ length: 60 }, (_, index) => ({
      entityType: 'githubProfile',
      fixtureId: `qa-github-profile-${String(index + 1).padStart(2, '0')}`,
      payload: { ownerId: students[index].id, username: students[index].githubUsername, externalRequestsAllowed: false },
    })),
    ...Array.from({ length: 100 }, (_, index) => ({
      entityType: 'repository',
      fixtureId: `qa-repository-${String(index + 1).padStart(3, '0')}`,
      payload: {
        ownerId: students[index % students.length].id,
        name: `synthetic-project-${index + 1}`,
        language: pick(['JavaScript', 'Python', 'TypeScript', 'Java'], index),
        url: `https://github.com/commune-qa-fixtures/synthetic-project-${index + 1}`,
        externalRequestsAllowed: false,
      },
    })),
    ...Array.from({ length: 12 }, (_, index) => ({
      entityType: 'projectConversation',
      fixtureId: `qa-project-conversation-${String(index + 1).padStart(2, '0')}`,
      payload: {
        projectId: projects[index].id,
        participants: projects[index].members.map(({ user }) => user),
        messageCount: 25,
        note: 'Fixture only: application currently has no project-group conversation model or route.',
      },
    })),
    ...Array.from({ length: 300 }, (_, index) => ({
      entityType: 'projectMessage',
      fixtureId: `qa-project-message-${String(index + 1).padStart(3, '0')}`,
      payload: {
        conversationId: `qa-project-conversation-${String(Math.floor(index / 25) + 1).padStart(2, '0')}`,
        authorId: projects[Math.floor(index / 25)].members[index % projects[Math.floor(index / 25)].members.length].user,
        text: [
          'The API contract now includes validation for empty skill arrays.',
          'I pushed a test case for invalid project membership.',
          'Let us review the migration before updating the integration branch.',
        ][index % 3],
      },
    })),
    ...Array.from({ length: 40 }, (_, index) => ({
      entityType: 'certification',
      fixtureId: `qa-certification-${String(index + 1).padStart(2, '0')}`,
      payload: {
        ownerId: students[index].id,
        name: `${pick(['Cloud', 'Data', 'Accessibility', 'Security'], index)} Foundations`,
        issuer: 'Synthetic QA Learning Lab',
      },
    })),
    ...Array.from({ length: 50 }, (_, index) => ({
      entityType: 'aiRecommendation',
      fixtureId: `qa-ai-recommendation-${String(index + 1).padStart(2, '0')}`,
      payload: {
        studentId: students[index].id,
        projectId: projects[index % projects.length].id,
        relevantSkills: students[index].skills.slice(0, 2),
        expectedBehavior: 'Return eligible candidates and explain the skill overlap without claiming a unique correct match.',
      },
    })),
    ...Array.from({ length: 100 }, (_, index) => ({
      entityType: 'aiEvaluationCase',
      fixtureId: `qa-ai-eval-${String(index + 1).padStart(3, '0')}`,
      payload: {
        module: pick(['student-profile', 'team-formation', 'project-mentor', 'knowledge-retrieval', 'career-match'], index),
        input: `Synthetic evaluation input ${index + 1}: ${projectTopics[index % projectTopics.length]}`,
        expectedBehavior: 'Evaluate groundedness, relevance, permissions, and abstention; do not hardcode a single correct user.',
        executionStatus: 'not-run',
      },
    })),
    ...Array.from({ length: 200 }, (_, index) => ({
      entityType: 'activity',
      fixtureId: `qa-activity-${String(index + 1).padStart(3, '0')}`,
      payload: {
        userId: students[index % students.length].id,
        projectId: projects[index % projects.length].id,
        activityType: pick(['profile-updated', 'project-joined', 'task-completed', 'post-created'], index),
        occurredAt: offsetDate(referenceDate, index % 180),
      },
    })),
  ];

  return {
    seedVersion: 'commune-qa-v1',
    referenceDate,
    organizations: organizationDefinitions,
    users: allUsers,
    students,
    projects,
    connectionRequests,
    messages,
    challenges,
    opportunities,
    notifications,
    posts,
    knowledgeDocuments,
    fixtureRecords,
  };
}

export function summarizeSyntheticDataset(dataset) {
  const count = (type) => dataset.fixtureRecords.filter((record) => record.entityType === type).length;
  return {
    students: dataset.students.length,
    staffAccounts: dataset.users.length - dataset.students.length,
    organizations: dataset.organizations.length,
    projects: dataset.projects.length,
    projectTeams: dataset.projects.filter((project) => project.members.length > 1).length,
    projectTasks: dataset.projects.reduce((total, project) => total + project.tasks.length, 0),
    projectMilestones: dataset.projects.reduce((total, project) => total + project.milestones.length, 0),
    directMessages: dataset.messages.length,
    directConversations: 30,
    connectionRequests: dataset.connectionRequests.length,
    posts: dataset.posts.length,
    notifications: dataset.notifications.length,
    challenges: dataset.challenges.length,
    challengeSubmissions: dataset.challenges.reduce((total, challenge) => total + challenge.submissions.length, 0),
    opportunities: dataset.opportunities.length,
    opportunityApplications: dataset.opportunities.reduce((total, opportunity) => total + opportunity.applications.length, 0),
    knowledgeDocuments: dataset.knowledgeDocuments.length,
    resumes: count('resume'),
    githubProfiles: count('githubProfile'),
    repositories: count('repository'),
    projectConversations: count('projectConversation'),
    projectMessages: count('projectMessage'),
    certifications: count('certification'),
    activityRecords: count('activity'),
    aiRecommendations: count('aiRecommendation'),
    aiEvaluationCases: count('aiEvaluationCase'),
  };
}
