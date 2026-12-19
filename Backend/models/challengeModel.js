import mongoose from 'mongoose';
const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true }, description: { type: String, required: true }, organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization' },
  publishedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, requiredSkills: [String], startDate: Date, endDate: Date,
  submissions: [{ teamName: String, project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' }, submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, score: Number, status: { type: String, enum: ['submitted','reviewed','disqualified'], default: 'submitted' } }],
  status: { type: String, enum: ['draft','open','closed'], default: 'open' }
}, { timestamps: true });
export default mongoose.model('Challenge', challengeSchema);
