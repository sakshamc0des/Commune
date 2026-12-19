import User from '../models/user.model.js';
import Opportunity from '../models/opportunityModel.js';

const tokenize = (text='') => [...new Set(String(text).toLowerCase().match(/[a-z0-9+#.]+/g) || [])];

export const careerGap = async (req, res) => {
  const { targetRole, requiredSkills = [] } = req.body;
  const user = await User.findById(req.user._id).select('skills skillProfiles');
  const owned = new Set([...(user.skills || []), ...(user.skillProfiles || []).map(s => s.name)].map(s => s.toLowerCase()));
  const gaps = requiredSkills.filter(skill => !owned.has(skill.toLowerCase())).map((skill, index) => ({ skill, priority: index < 3 ? 'high' : 'medium', roadmap: `Study the fundamentals of ${skill}, complete one evidence-backed project, and record its repository or deliverable.` }));
  res.json({ targetRole, gaps, matchedSkills: requiredSkills.filter(skill => owned.has(skill.toLowerCase())), assessment: 'Baseline gap analysis; not a verified hiring prediction.' });
};

export const matchOpportunities = async (req, res) => {
  const user = await User.findById(req.user._id).select('skills skillProfiles education');
  const owned = [...(user.skills || []), ...(user.skillProfiles || []).map(s => s.name)].map(s => s.toLowerCase());
  const opportunities = await Opportunity.find({ status: 'open' }).limit(50);
  const matches = opportunities.map(job => {
    const required = job.requiredSkills.map(s => s.toLowerCase());
    const matched = required.filter(skill => owned.includes(skill));
    const missing = required.filter(skill => !owned.includes(skill));
    const score = required.length ? Math.round((matched.length / required.length) * 100) : 50;
    return { opportunity: job, score, matchedSkills: matched, missingSkills: missing, explanation: `Matched ${matched.length} of ${required.length} listed skills.` };
  }).sort((a,b) => b.score-a.score);
  res.json({ matches, disclaimer: 'Explainable lexical matching; review listing eligibility independently.' });
};

export const parseResumeText = (req, res) => {
  const text = String(req.body.text || '');
  const skillsCatalog = ['javascript','typescript','python','react','node','mongodb','sql','aws','docker','fastapi','machine learning','tensorflow','pandas','git'];
  const tokens = tokenize(text);
  const extracted = skillsCatalog.filter(skill => tokens.includes(skill) || text.toLowerCase().includes(skill));
  res.json({ extractedSkills: extracted, quality: { hasProjectKeywords: /project/i.test(text), hasExperienceKeywords: /experience|worked|intern/i.test(text), hasEducationKeywords: /education|b\.tech|bachelor/i.test(text) }, warning: 'Rule-based extraction; this is not a verified skill assessment.' });
};
