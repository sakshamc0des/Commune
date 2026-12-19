import mongoose from 'mongoose';

const qaFixtureSchema = new mongoose.Schema({
  seedVersion: { type: String, required: true },
  entityType: { type: String, required: true },
  fixtureId: { type: String, required: true },
  payload: { type: mongoose.Schema.Types.Mixed, required: true },
}, {
  collection: 'commune_qa_fixtures',
  timestamps: true,
});

qaFixtureSchema.index(
  { seedVersion: 1, entityType: 1, fixtureId: 1 },
  { unique: true },
);

export default mongoose.model('QaFixture', qaFixtureSchema);
