import mongoose from 'mongoose';
const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true }, description: { type: String, required: true }, organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', default: null },
  publisher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, type: { type: String, enum: ['job','internship','challenge','mentor'], default: 'internship' },
  requiredSkills: [String], location: { type: String, default: 'Remote' }, eligibility: { degree: [String], year: [Number] },
  applications: [{ applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, status: { type: String, enum: ['submitted','shortlisted','rejected','withdrawn'], default: 'submitted' }, appliedAt: { type: Date, default: Date.now } }],
  deadline: Date, status: { type: String, enum: ['draft','open','closed'], default: 'open' }
}, { timestamps: true });
opportunitySchema.index({ title: 'text', description: 'text', requiredSkills: 'text' });
export default mongoose.model('Opportunity', opportunitySchema);
