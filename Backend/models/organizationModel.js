import mongoose from 'mongoose';
const organizationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, type: { type: String, enum: ['college','company','community'], required: true },
  slug: { type: String, required: true, unique: true }, domains: [String], members: [{ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, role: { type: String, enum: ['admin','member','mentor'], default: 'member' } }]
}, { timestamps: true });
export default mongoose.model('Organization', organizationSchema);
