import mongoose from 'mongoose';
const ragDocumentSchema = new mongoose.Schema({
  title: { type: String, required: true }, text: { type: String, required: true }, sourceType: { type: String, enum: ['post','project','resource','profile','opportunity','document'], required: true },
  sourceId: mongoose.Schema.Types.ObjectId, visibility: { type: String, enum: ['public','organization','private'], default: 'public' },
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', default: null }, allowedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  metadata: mongoose.Schema.Types.Mixed
}, { timestamps: true });
ragDocumentSchema.index({ title: 'text', text: 'text' });
export default mongoose.model('RagDocument', ragDocumentSchema);
