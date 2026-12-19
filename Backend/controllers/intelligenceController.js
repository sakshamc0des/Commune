import User from '../models/user.model.js';
import Project from '../models/projectModel.js';

const skillCatalog = ['javascript','typescript','python','react','node','mongodb','sql','aws','docker','fastapi','machine learning','tensorflow','pandas','git','data structures','ui/ux'];

export const studentIntelligenceProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) return res.status(404).json({ message: 'Student not found' });
  const owned = new Set([...(user.skills || []), ...(user.skillProfiles || []).map(s => s.name)].map(s => String(s).toLowerCase()));
  const extracted = skillCatalog.filter(skill => owned.has(skill));
  const unverified = (user.skillProfiles || []).filter(skill => !skill.verified).map(skill => skill.name);
  res.json({
    profile: { fullName: user.fullName, headline: user.headline, skills: user.skills, skillProfiles: user.skillProfiles, githubUsername: user.githubUsername, consent: user.consent },
    evidenceBackedSkills: (user.skillProfiles || []).filter(s => s.verified).map(s => s.name),
    pendingVerification: unverified,
    detectedSkills: extracted,
    careerReadiness: Math.min(100, 25 + extracted.length * 5 + (user.experience?.length || 0) * 8),
    disclaimer: 'Skill extraction and readiness are baselines, not verified hiring claims.'
  });
};

export const updateSkillEvidence = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: 'Student not found' });
  const { name, proficiency = 30, evidence = [] } = req.body;
  if (!name) return res.status(400).json({ message: 'Skill name is required' });
  const normalized = name.trim();
  const existing = (user.skillProfiles || []).find(s => s.name.toLowerCase() === normalized.toLowerCase());
  if (existing) {
    existing.proficiency = proficiency;
    existing.evidence = [...new Set([...(existing.evidence || []), ...evidence])];
  } else {
    user.skillProfiles.push({ name: normalized, proficiency, evidence, verified: false });
  }
  await user.save();
  res.json({ skillProfiles: user.skillProfiles });
};

export const projectMentor = async (req, res) => {
  const { projectId, question } = req.body;
  const project = projectId ? await Project.findById(projectId) : null;
  const context = project ? `Project: ${project.name}. Description: ${project.description}. Technologies: ${(project.technologies || []).join(', ') || 'not specified'}.` : 'No project context was supplied.';
  const prompt = `You are an AI project mentor. Use this project context only: ${context}\nQuestion: ${question || 'Create a first-week execution plan'}\nReturn: structured milestones, likely blockers, next actions, and clearly label assumptions.`;
  const apiUrl = process.env.GEMINI_API_URL;
  const model = process.env.GEMINI_MODEL;
  const key = process.env.GEMINI_API_KEY;
  if (!apiUrl || !model || !key) return res.json({ answer: 'Gemini is not configured. ' + prompt, source: 'fallback' });
  try {
    const response = await fetch(`${apiUrl}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:.25,maxOutputTokens:900}}), signal: AbortSignal.timeout(25000) });
    if (!response.ok) throw new Error(`Gemini returned ${response.status}`);
    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    res.json({ answer: answer || 'No generated answer was returned.', project: project ? { id: project._id, name: project.name } : null, source: 'gemini' });
  } catch (error) { res.json({ answer: 'The mentor could not generate a response. Review the project brief and add milestones manually.', source: 'fallback', error: error.message }); }
};

export const githubProofSummary = async (req, res) => {
  const username = req.query.username || req.user.githubUsername;
  if (!username) return res.status(400).json({ message: 'GitHub username is required' });
  try {
    const reposResponse = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=20&sort=updated`, { headers: { 'Accept':'application/vnd.github+json', 'User-Agent':'Commune-Platform' } , signal: AbortSignal.timeout(15000) });
    if (!reposResponse.ok) throw new Error(`GitHub returned ${reposResponse.status}`);
    const repos = await reposResponse.json();
    const languages = [...new Set(repos.flatMap(repo => repo.language ? [repo.language] : []))];
    const evidence = repos.slice(0,10).map(repo => ({ name: repo.name, url: repo.html_url, description: repo.description, language: repo.language, stars: repo.stargazers_count, forks: repo.forks_count, updatedAt: repo.updated_at }));
    res.json({ username, repositories: evidence, technologies: languages, disclaimer: 'Public GitHub metadata is evidence to review, not a complete engineering-quality score.' });
  } catch (error) {
    const notFound = error.message === 'GitHub returned 404';
    res.status(notFound ? 404 : 502).json({
      message: notFound ? 'GitHub username was not found' : 'Could not retrieve public GitHub proof',
      details: error.message,
    });
  }
};

export const recruiterTalentSearch = async (req, res) => {
  if (!['recruiter','institution','admin'].includes(req.user.role)) return res.status(403).json({ message: 'Insufficient role' });
  const skill = String(req.query.skill || '').trim().toLowerCase();
  const filter = { 'consent.recruiterProfileSharing': true };
  if (skill) filter.$or = [{ skills: new RegExp(skill,'i') }, { 'skillProfiles.name': new RegExp(skill,'i') }];
  const users = await User.find(filter).select('fullName userName headline profilePicture skills skillProfiles githubUsername organization consent education experience').limit(50);
  res.json({ students: users, consentRequired: true });
};

export const institutionAnalytics = async (req, res) => {
  if (!['institution','admin'].includes(req.user.role)) return res.status(403).json({ message: 'Insufficient role' });
  const [studentCount, projectCount] = await Promise.all([User.countDocuments({ role:'student' }), Project.countDocuments({})]);
  const users = await User.find({ role:'student' }).select('skills skillProfiles');
  const skillCounts = {};
  users.forEach(user => [...(user.skills || []), ...(user.skillProfiles || []).map(s => s.name)].forEach(skill => { const key = String(skill).trim(); if (key) skillCounts[key] = (skillCounts[key] || 0) + 1; }));
  const skillTrends = Object.entries(skillCounts).map(([skill,count])=>({skill,count})).sort((a,b)=>b.count-a.count).slice(0,12);
  res.json({ studentCount, projectCount, skillTrends, privacy: 'Aggregated institution view' });
};
