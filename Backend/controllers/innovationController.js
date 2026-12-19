import Challenge from '../models/challengeModel.js';
import Opportunity from '../models/opportunityModel.js';

export const listChallenges = async (req, res) => {
  const challenges = await Challenge.find(req.query.status ? { status: req.query.status } : {}).sort({ createdAt:-1 }).populate('organizer','name slug').populate('publishedBy','fullName userName');
  res.json(challenges);
};
export const createChallenge = async (req, res) => {
  const challenge = await Challenge.create({ ...req.body, publishedBy: req.user._id }); res.status(201).json(challenge);
};
export const submitChallenge = async (req, res) => {
  const challenge = await Challenge.findById(req.params.id); if (!challenge) return res.status(404).json({ message:'Challenge not found' });
  challenge.submissions.push({ ...req.body, submittedBy: req.user._id }); await challenge.save(); res.status(201).json(challenge);
};
export const listOpportunities = async (req, res) => {
  const opportunities = await Opportunity.find(req.query.status ? { status:req.query.status } : {}).sort({ deadline:1 }).populate('publisher','fullName userName').populate('organization','name slug'); res.json(opportunities);
};
export const createOpportunity = async (req, res) => {
  const opportunity = await Opportunity.create({ ...req.body, publisher:req.user._id }); res.status(201).json(opportunity);
};
export const applyOpportunity = async (req, res) => {
  const opportunity = await Opportunity.findById(req.params.id); if (!opportunity) return res.status(404).json({ message:'Opportunity not found' });
  if (opportunity.applications.some(a => a.applicant.equals(req.user._id))) return res.status(409).json({ message:'Already applied' });
  opportunity.applications.push({ applicant:req.user._id }); await opportunity.save(); res.status(201).json({ message:'Application submitted', status:'submitted' });
};
