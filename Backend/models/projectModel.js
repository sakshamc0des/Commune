import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true }, status: { type: String, enum: ['todo','in_progress','review','done'], default: 'todo' },
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, dueDate: Date, priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  description: { type: String, default: '' }
}, { timestamps: true });

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true }, description: { type: String, required: true }, owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', default: null },
  requiredSkills: [{ name: String, level: { type: Number, min: 0, max: 100, default: 30 }, required: { type: Boolean, default: true } }],
  technologies: [String], interests: [String], members: [{ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, role: String, joinedAt: { type: Date, default: Date.now } }],
  visibility: { type: String, enum: ['private','organization','public'], default: 'private' }, tasks: [taskSchema],
  milestones: [{ title: String, dueDate: Date, completed: { type: Boolean, default: false } }], resources: [{ title: String, url: String, addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }],
  githubUrl: { type: String, default: '' }, status: { type: String, enum: ['planning','active','completed','archived'], default: 'planning' }
}, { timestamps: true });

projectSchema.index({ owner: 1, status: 1 });
projectSchema.index({ name: 'text', description: 'text', technologies: 'text' });
export default mongoose.model('Project', projectSchema);
