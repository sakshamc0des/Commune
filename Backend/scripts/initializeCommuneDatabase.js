import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import Organization from '../models/organizationModel.js';
import RagDocument from '../models/ragDocumentModel.js';

const organizationSlug = 'commune-campus';

try {
  await connectDatabase();

  await Organization.findOneAndUpdate(
    { slug: organizationSlug },
    { $setOnInsert: { name: 'Commune Campus', type: 'college', slug: organizationSlug } },
    { upsert: true, new: true }
  );

  await RagDocument.updateOne(
    { sourceType: 'resource', title: 'Getting started with Commune' },
    {
      $setOnInsert: {
        text: 'Create a profile, document skills with evidence, join a project, and use clear milestones to collaborate with your campus community.',
        sourceType: 'resource',
        visibility: 'public',
        metadata: { initializedBy: 'commune-database-initializer', initializedAt: new Date() },
      },
    },
    { upsert: true }
  );

  console.log(`Commune database initialized: ${mongoose.connection.name}`);
} finally {
  await mongoose.disconnect();
}
