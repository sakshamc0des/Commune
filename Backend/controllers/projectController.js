import Project from '../models/projectModel.js';
import User from '../models/user.model.js';
import { canAccessProject, isProjectMember } from '../lib/projectAccess.js';

const norm = (value) => String(value || '').toLowerCase().trim();

export const createProject = async (req, res) => {
  try {
    const project = await Project.create({ ...req.body, owner: req.user._id, members: [{ user: req.user._id, role: req.body.ownerRole || 'owner' }] });
    res.status(201).json(project);
  } catch (error) { res.status(400).json({ message: error.message }); }
};

export const listProjects = async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);
  const filter = req.query.mine === 'true'
    ? { $or: [{ owner: req.user._id }, { 'members.user': req.user._id }] }
    : {
      $or: [
        { visibility: 'public' },
        { owner: req.user._id },
        { 'members.user': req.user._id },
        ...(req.user.organization
          ? [{ visibility: 'organization', organization: req.user.organization }]
          : []),
      ],
    };
  const [items, total] = await Promise.all([Project.find(filter).populate('owner','fullName userName profilePicture').populate('members.user','fullName userName profilePicture').sort({ updatedAt: -1 }).skip((page-1)*limit).limit(limit), Project.countDocuments(filter)]);
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total/limit) } });
};

export const getProject = async (req, res) => {
  const project = await Project.findById(req.params.id).populate('owner members.user','fullName userName profilePicture skills');
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (!canAccessProject(req.user, project)) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

export const updateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (!project.owner.equals(req.user._id)) return res.status(403).json({ message: 'Only the project owner can modify it' });
  Object.assign(project, req.body); await project.save(); res.json(project);
};

export const addTask = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (!isProjectMember(req.user, project)) return res.status(403).json({ message: 'Project membership required to add tasks' });
  project.tasks.push(req.body); await project.save(); res.status(201).json(project.tasks[project.tasks.length-1]);
};

export const updateTask = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (!isProjectMember(req.user, project)) return res.status(403).json({ message: 'Project membership required to update tasks' });
  const task = project.tasks.id(req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  Object.assign(task, req.body); await project.save(); res.json(task);
};

export const recommendTeam = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (!canAccessProject(req.user, project)) return res.status(404).json({ message: 'Project not found' });
  const users = await User.find({ _id: { $nin: project.members.map(m => m.user) } }).select('fullName userName profilePicture skills skillProfiles interests careerPreferences');
  const required = project.requiredSkills.map(r => norm(r.name));
  const ranked = users.map(user => {
    const userSkills = [...(user.skills || []), ...(user.skillProfiles || []).map(s => s.name)].map(norm);
    const coverage = required.length ? required.filter(r => userSkills.includes(r)).length / required.length : 0;
    const interests = (user.interests || []).map(norm);
    const interestMatch = project.interests?.length ? project.interests.map(norm).filter(i => interests.includes(i)).length / project.interests.length : 0;
    const diversity = new Set(userSkills).size / 20;
    const score = Math.round((coverage * 0.55 + interestMatch * 0.25 + Math.min(diversity, 1) * 0.20) * 100);
    const matched = required.filter(r => userSkills.includes(r));
    const missing = required.filter(r => !userSkills.includes(r));
    return { user: { _id: user._id, fullName: user.fullName, userName: user.userName, profilePicture: user.profilePicture }, score, breakdown: { skillCoverage: Math.round(coverage*100), interestMatch: Math.round(interestMatch*100), diversity: Math.round(Math.min(diversity,1)*100) }, explanation: `Matches ${matched.length} required skills${matched.length ? ` (${matched.join(', ')})` : ''}; gaps: ${missing.length ? missing.join(', ') : 'none'}.` };
  }).sort((a,b) => b.score-a.score).slice(0, 10);
  res.json({ projectId: project._id, algorithm: 'weighted-explainable-scorer-v1', recommendations: ranked });
};
