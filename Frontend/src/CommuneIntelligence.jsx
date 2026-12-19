import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, CircleDot, Plus } from 'lucide-react';
import { axiosInstance } from './axios';
import { useAuth } from './context/AuthProvider';

const emptyProject = { name: '', description: '', requiredSkills: '', technologies: '', visibility: 'private' };

export default function CommuneIntelligence({ tab, setTab }) {
  const [projects, setProjects] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [projectError, setProjectError] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mentorProjectId, setMentorProjectId] = useState('');
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    Promise.allSettled([
      axiosInstance.get('/projects'),
      axiosInstance.get('/innovation/challenges'),
      axiosInstance.get('/innovation/opportunities'),
    ]).then(([projectResult, challengeResult, opportunityResult]) => {
      if (projectResult.status === 'fulfilled') setProjects(projectResult.value.data.items || []);
      if (challengeResult.status === 'fulfilled') setChallenges(challengeResult.value.data || []);
      if (opportunityResult.status === 'fulfilled') setOpportunities(opportunityResult.value.data || []);
      if ([projectResult, challengeResult, opportunityResult].every((result) => result.status === 'rejected')) {
        setLoadError('Workspace data could not be loaded. Check your connection and refresh.');
      }
    });
  }, []);

  useEffect(() => {
    setSelectedProject(null);
  }, [tab]);

  const createProject = async (event) => {
    event.preventDefault();
    setLoading(true);
    setProjectError('');
    try {
      const body = {
        ...projectForm,
        requiredSkills: projectForm.requiredSkills.split(',').map((name) => ({
          name: name.trim(),
          required: true,
        })).filter((skill) => skill.name),
        technologies: projectForm.technologies.split(',').map((item) => item.trim()).filter(Boolean),
      };
      const { data } = await axiosInstance.post('/projects', body);
      setProjects((current) => [data, ...current]);
      setProjectForm(emptyProject);
      setSelectedProject(data);
    } catch (error) {
      setProjectError(error.response?.data?.message || 'Could not create project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const ask = async (event) => {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    setLoading(true);
    setAnswer(null);
    try {
      const { data } = await axiosInstance.post('/rag/ask', { query: text });
      setAnswer(data);
    } catch (error) {
      setAnswer({
        answer: error.response?.data?.message || 'Could not get an answer. Please try again.',
        citations: [],
        confidence: 'low',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateChallenge = (updated) => {
    setChallenges((items) => items.map((item) => item._id === updated._id ? updated : item));
  };
  const updateOpportunity = (updated) => {
    setOpportunities((items) => items.map((item) => item._id === updated._id ? updated : item));
  };

  return (
    <main className="min-h-screen bg-[#f4f1ea] pt-3 lg:pt-20">
      <div className="mx-auto max-w-[1380px] px-3 pb-8 md:px-6">
        <div className="min-h-[calc(100vh-112px)] overflow-hidden rounded-[26px] border border-black/10 bg-[#faf9f5]">
          <section className="min-w-0">
            <header className="flex h-[68px] items-center border-b border-black/10 px-4 md:px-7">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#777a70]">Student workspace</p>
                <h1 className="mt-0.5 text-lg font-black">{tab}</h1>
              </div>
            </header>
            <div className="p-4 md:p-7">
              {loadError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{loadError}</p>}
              {selectedProject ? (
                <ProjectDetails
                  project={selectedProject}
                  onBack={() => setSelectedProject(null)}
                  onMentor={() => {
                    setMentorProjectId(selectedProject._id);
                    setSelectedProject(null);
                    setTab('Mentor');
                  }}
                />
              ) : (
                <>
                  {tab === 'Dashboard' && (
                    <Dashboard
                      projects={projects}
                      challenges={challenges}
                      opportunities={opportunities}
                      setTab={setTab}
                      openProject={setSelectedProject}
                    />
                  )}
                  {tab === 'Projects' && (
                    <Projects
                      projects={projects}
                      form={projectForm}
                      setForm={setProjectForm}
                      create={createProject}
                      loading={loading}
                      error={projectError}
                      openProject={setSelectedProject}
                    />
                  )}
                  {tab === 'Mentor' && <ProjectMentor projects={projects} initialProjectId={mentorProjectId} />}
                  {tab === 'Ask Commune' && (
                    <Ask query={query} setQuery={setQuery} answer={answer} ask={ask} loading={loading} />
                  )}
                  {tab === 'Career' && <Career />}
                  {tab === 'Innovation' && (
                    <Innovation
                      challenges={challenges}
                      opportunities={opportunities}
                      onChallengeUpdate={updateChallenge}
                      onOpportunityUpdate={updateOpportunity}
                    />
                  )}
                  {tab === 'Profile' && <StudentProfile />}
                  {tab === 'Proof' && <ProofOfWork />}
                  {tab === 'Portals' && <Portals />}
                </>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Dashboard({ projects, challenges, opportunities, setTab, openProject }) {
  const activeProjects = projects.filter((project) => project.status === 'active').length;
  const today = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning.' : greetingHour < 18 ? 'Good afternoon.' : 'Good evening.';

  return (
    <div className="reveal">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-[#777a70]">{today}</p>
          <h2 className="display-serif mt-2 text-4xl md:text-5xl">{greeting}</h2>
        </div>
        <button
          type="button"
          onClick={() => setTab('Projects')}
          className="flex h-11 items-center gap-2 rounded-full bg-[#2457ff] px-4 text-sm font-bold text-white"
        >
          <Plus size={16} />New project
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Metric label="Active projects" value={activeProjects} detail="Across your workspace" />
        <Metric label="Open challenges" value={challenges.filter((item) => item.status === 'open').length} detail="Ready to explore" />
        <Metric label="Opportunities" value={opportunities.filter((item) => item.status === 'open').length} detail="Published listings" />
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.35fr_.65fr]">
        <section className="rounded-2xl border border-black/10 bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-black">Current projects</h3>
            <button type="button" onClick={() => setTab('Projects')} className="text-xs font-bold underline underline-offset-4">
              View all
            </button>
          </div>
          {projects.length ? (
            <div className="mt-4 grid gap-2">
              {projects.slice(0, 4).map((project, index) => (
                <button
                  type="button"
                  key={project._id}
                  onClick={() => openProject(project)}
                  className="flex items-center gap-3 rounded-xl border border-black/[.07] p-3 text-left transition hover:border-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#efede5] text-xs font-black">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block truncate text-sm">{project.name}</strong>
                    <small className="text-[#777a70]">{project.status || 'planning'} · {(project.members || []).length} members</small>
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
          ) : <Empty title="No projects yet" copy="Create a project to start building a team." />}
        </section>
        <section className="rounded-2xl border border-black/10 bg-[#171915] p-5 text-white">
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4f64a]">Next move</p>
          <h3 className="display-serif mt-8 text-4xl leading-[.95]">Complete your skill profile.</h3>
          <p className="mt-4 text-sm leading-6 text-white/55">Give the team engine a clearer picture of what you can contribute.</p>
          <button
            type="button"
            onClick={() => setTab('Profile')}
            className="mt-7 flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-[#171915]"
          >
            Review profile <ArrowUpRight size={15} />
          </button>
        </section>
      </div>
    </div>
  );
}

function Projects({ projects, form, setForm, create, loading, error, openProject }) {
  return (
    <div className="reveal grid gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
      <form onSubmit={create} className="h-fit rounded-2xl border border-black/10 bg-white p-5">
        <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#777a70]">New workspace</p>
        <h2 className="mt-2 text-xl font-black">Create project</h2>
        <Field label="Project name">
          <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Community signal detector" className="field" />
        </Field>
        <Field label="Description">
          <textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What are you building and why?" className="field min-h-28 py-3" />
        </Field>
        <Field label="Required skills">
          <input value={form.requiredSkills} onChange={(event) => setForm({ ...form, requiredSkills: event.target.value })} placeholder="Python, React, SQL" className="field" />
        </Field>
        <Field label="Technologies">
          <input value={form.technologies} onChange={(event) => setForm({ ...form, technologies: event.target.value })} placeholder="FastAPI, MongoDB" className="field" />
        </Field>
        {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2457ff] text-sm font-bold text-white disabled:opacity-60">
          {loading ? 'Creating…' : 'Create project'} <ArrowUpRight size={16} />
        </button>
      </form>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-black">Your projects</h2>
          <span className="text-xs text-[#777a70]">{projects.length} total</span>
        </div>
        {projects.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {projects.map((project) => (
              <button
                type="button"
                key={project._id}
                onClick={() => openProject(project)}
                aria-label={`Open ${project.name}`}
                className="group w-full rounded-2xl border border-black/10 bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,25,21,.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]"
              >
                <span className="flex items-start justify-between">
                  <span className="rounded-full bg-[#efede5] px-3 py-1 text-[10px] font-black uppercase">{project.status || 'planning'}</span>
                  <ArrowUpRight className="text-[#777a70] transition group-hover:text-[#2457ff]" size={18} />
                </span>
                <strong className="mt-8 block text-lg">{project.name}</strong>
                <span className="mt-2 block line-clamp-2 text-sm leading-6 text-[#777a70]">{project.description}</span>
                <span className="mt-5 flex flex-wrap gap-1.5">
                  {(project.technologies || []).slice(0, 4).map((technology) => (
                    <span key={technology} className="rounded-full border border-black/10 px-2 py-1 text-[10px] font-bold">{technology}</span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        ) : <Empty title="No project workspaces" copy="Start with an idea, no matter how small." />}
      </section>
    </div>
  );
}

function ProjectDetails({ project, onBack, onMentor }) {
  const members = project.members || [];
  const tasks = project.tasks || [];
  const skills = (project.requiredSkills || []).map((skill) => skill.name).filter(Boolean);

  return (
    <section className="reveal mx-auto max-w-4xl rounded-2xl border border-black/10 bg-white p-5 md:p-8">
      <button type="button" onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-[#606258] hover:text-[#171915]">
        <ArrowLeft size={16} />Back to projects
      </button>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#777a70]">{project.status || 'planning'} project</p>
          <h2 className="display-serif mt-2 text-4xl">{project.name}</h2>
        </div>
        <button type="button" onClick={onMentor} className="flex h-11 items-center gap-2 rounded-full bg-[#2457ff] px-4 text-sm font-bold text-white">
          Ask project mentor <ArrowUpRight size={15} />
        </button>
      </div>
      <p className="mt-5 whitespace-pre-wrap leading-7 text-[#606258]">{project.description}</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="font-black">Team ({members.length})</h3>
          <div className="mt-3 grid gap-2">
            {members.length ? members.map((member, index) => {
              const user = member.user && typeof member.user === 'object' ? member.user : null;
              return (
                <div key={user?._id || index} className="flex items-center justify-between rounded-xl bg-[#f4f1ea] p-3 text-sm">
                  <span className="font-bold">{user?.fullName || 'Project member'}</span>
                  <span className="text-xs text-[#777a70]">{member.role || 'member'}</span>
                </div>
              );
            }) : <p className="mt-2 text-sm text-[#777a70]">No team members listed yet.</p>}
          </div>
        </div>
        <div>
          <h3 className="font-black">Technologies & skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies?.map((technology) => (
              <span key={`technology-${technology}`} className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-bold">{technology}</span>
            ))}
            {skills.map((skill) => (
              <span key={`skill-${skill}`} className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-bold">{skill}</span>
            ))}
          </div>
          <h3 className="mt-6 font-black">Tasks ({tasks.length})</h3>
          <div className="mt-3 grid gap-2">
            {tasks.length ? tasks.slice(0, 8).map((task, index) => (
              <div key={task._id || index} className="rounded-xl border border-black/[.07] p-3">
                <p className="text-sm font-bold">{task.title}</p>
                <p className="mt-1 text-xs capitalize text-[#777a70]">{String(task.status || 'todo').replace('_', ' ')}</p>
              </div>
            )) : <p className="text-sm text-[#777a70]">No tasks added yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectMentor({ projects, initialProjectId }) {
  const [projectId, setProjectId] = useState(initialProjectId || projects[0]?._id || '');
  const [question, setQuestion] = useState('Create a first-week execution plan');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialProjectId) setProjectId(initialProjectId);
    else if (projects[0] && !projectId) setProjectId(projects[0]._id);
  }, [initialProjectId, projects, projectId]);

  const ask = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await axiosInstance.post('/intelligence/project-mentor', { projectId, question });
      setAnswer(data);
    } catch (error) {
      setAnswer({ answer: error.response?.data?.message || 'Could not run the project mentor. Please try again.', error: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reveal grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
      <form onSubmit={ask} className="h-fit rounded-2xl border border-black/10 bg-white p-5">
        <p className="text-xs font-black uppercase tracking-[.16em] text-[#777a70]">AI Project Intelligence</p>
        <h2 className="mt-2 text-xl font-black">Project mentor</h2>
        <Field label="Project">
          <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="field">
            <option value="">Use a general plan</option>
            {projects.map((project) => <option key={project._id} value={project._id}>{project.name}</option>)}
          </select>
        </Field>
        <Field label="Question">
          <textarea value={question} onChange={(event) => setQuestion(event.target.value)} className="field min-h-32 py-3" />
        </Field>
        <button disabled={loading} className="mt-5 h-12 w-full rounded-full bg-[#2457ff] text-sm font-bold text-white disabled:opacity-60">
          {loading ? 'Preparing guidance…' : 'Get mentor guidance'}
        </button>
      </form>
      <section className="rounded-2xl border border-black/10 bg-[#171915] p-6 text-white" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#d4f64a]">Mentor response</p>
        {answer
          ? <p role={answer.error ? 'alert' : undefined} className="mt-6 whitespace-pre-wrap leading-7 text-white/85">{answer.answer}</p>
          : <p className="mt-8 text-sm leading-7 text-white/55">Ask for milestones, architecture, risks, test cases, or the next best action.</p>}
      </section>
    </div>
  );
}

function StudentProfile() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosInstance.get('/intelligence/profile')
      .then(({ data: profile }) => setData(profile))
      .catch(() => setError('Your student profile could not be loaded. Please try again.'));
  }, []);

  return (
    <div className="reveal grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
      <section className="rounded-2xl border border-black/10 bg-[#171915] p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#d4f64a]">AI student intelligence</p>
        <h2 className="display-serif mt-8 text-5xl">{data?.profile?.fullName || 'Student profile'}</h2>
        <p className="mt-4 text-sm text-white/55">Evidence-aware skill and career-readiness view.</p>
        <div className="mt-8">
          <p className="text-xs text-white/55">Career readiness</p>
          <p className="mt-2 text-5xl font-black">{data?.careerReadiness ?? '—'}{data ? '%' : ''}</p>
        </div>
      </section>
      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <h3 className="text-xl font-black">Skill graph</h3>
        {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {(data?.profile?.skills || []).map((skill) => <span key={skill} className="rounded-full border border-black/10 px-3 py-2 text-xs font-bold">{skill}</span>)}
        </div>
        <h3 className="mt-8 text-xl font-black">Evidence status</h3>
        <div className="mt-3 grid gap-2">
          {(data?.evidenceBackedSkills?.length ? data.evidenceBackedSkills : data?.pendingVerification || []).map((skill) => (
            <div key={skill} className="flex items-center gap-2 rounded-xl bg-[#f4f1ea] p-3 text-sm"><Check size={15} />{skill}</div>
          ))}
          {data && !data.evidenceBackedSkills?.length && !data.pendingVerification?.length && (
            <p className="text-sm text-[#777a70]">Add a project or repository to start collecting evidence.</p>
          )}
        </div>
        <p className="mt-5 text-xs leading-5 text-[#777a70]">{data?.disclaimer || 'Skills remain unverified until supported by evidence.'}</p>
      </section>
    </div>
  );
}

function ProofOfWork() {
  const [data, setData] = useState(null);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async (event) => {
    event.preventDefault();
    const normalized = username.trim().replace(/^@/, '');
    if (!normalized) {
      setData(null);
      setError('Enter your GitHub username to continue.');
      return;
    }
    setLoading(true);
    setError('');
    setData(null);
    try {
      const response = await axiosInstance.get('/intelligence/github', { params: { username: normalized } });
      setData(response.data);
    } catch (requestError) {
      setError(requestError.response?.status === 404
        ? 'No public GitHub account was found with that username. Check the spelling and try again.'
        : requestError.response?.data?.message || 'Could not retrieve public GitHub proof. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reveal grid gap-4 lg:grid-cols-[.35fr_1fr]">
      <form onSubmit={load} className="h-fit rounded-2xl border border-black/10 bg-white p-5">
        <p className="text-xs font-black uppercase tracking-[.16em] text-[#777a70]">Developer proof</p>
        <h2 className="mt-2 text-xl font-black">GitHub evidence</h2>
        <Field label="Username">
          <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="github-username" autoComplete="username" className="field" />
        </Field>
        {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="mt-5 h-11 w-full rounded-full bg-[#171915] text-sm font-bold text-white disabled:opacity-60">
          {loading ? 'Checking GitHub…' : 'Analyze public work'}
        </button>
      </form>
      <section aria-live="polite" className="rounded-2xl border border-black/10 bg-white p-5">
        {loading ? <p className="text-sm text-[#777a70]">Loading public GitHub repositories…</p> : data ? (
          <>
            <p className="text-sm text-[#777a70]">Public work by <strong className="text-[#171915]">@{data.username}</strong></p>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.technologies.map((technology) => <span key={technology} className="rounded-full bg-[#efede5] px-3 py-1 text-xs font-bold">{technology}</span>)}
            </div>
            {data.repositories.length ? (
              <div className="mt-4 grid gap-2">
                {data.repositories.map((repository) => (
                  <a key={repository.url} href={repository.url} target="_blank" rel="noreferrer" className="rounded-xl border border-black/[.07] p-4 transition hover:border-black/20">
                    <div className="flex justify-between"><strong>{repository.name}</strong><span className="text-xs text-[#777a70]">{repository.language || 'Repository'}</span></div>
                    <p className="mt-1 text-sm text-[#777a70]">{repository.description || 'No description supplied'}</p>
                  </a>
                ))}
              </div>
            ) : <Empty title="No public repositories found" copy="This GitHub account has no public repositories to summarize." />}
            <p className="mt-4 text-xs leading-5 text-[#777a70]">{data.disclaimer}</p>
          </>
        ) : <Empty title="GitHub evidence appears here" copy="Enter a public GitHub username and choose Analyze public work. Nothing is sent to GitHub until you submit." />}
      </section>
    </div>
  );
}

function Portals() {
  const [portal, setPortal] = useState('talent');
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [talentError, setTalentError] = useState(null);
  const [analyticsError, setAnalyticsError] = useState(null);

  useEffect(() => {
    Promise.allSettled([
      axiosInstance.get('/intelligence/recruiter/talent'),
      axiosInstance.get('/intelligence/institution/analytics'),
    ]).then(([talent, institution]) => {
      if (talent.status === 'fulfilled') setUsers(talent.value.data.students || []);
      else {
        const status = talent.reason?.response?.status;
        setTalentError({
          title: status === 403 ? 'Recruiter access required' : 'Recruiter data unavailable',
          copy: status === 403 ? 'This panel is only available to recruiter accounts.' : `Could not load recruiter data${status ? ` (HTTP ${status})` : ''}.`,
        });
      }
      if (institution.status === 'fulfilled') setAnalytics(institution.value.data);
      else {
        const status = institution.reason?.response?.status;
        setAnalyticsError({
          title: status === 403 ? 'Institution access required' : 'Institution data unavailable',
          copy: status === 403 ? 'Analytics are available to institution and admin accounts.' : `Could not load institution data${status ? ` (HTTP ${status})` : ''}.`,
        });
      }
    });
  }, []);

  return (
    <div className="reveal">
      <div className="mb-4 flex gap-2">
        <button type="button" aria-pressed={portal === 'talent'} onClick={() => setPortal('talent')} className={`rounded-full px-4 py-2 text-xs font-bold ${portal === 'talent' ? 'bg-[#171915] text-white' : 'border border-black/10 bg-white'}`}>Recruiter talent</button>
        <button type="button" aria-pressed={portal === 'institution'} onClick={() => setPortal('institution')} className={`rounded-full px-4 py-2 text-xs font-bold ${portal === 'institution' ? 'bg-[#171915] text-white' : 'border border-black/10 bg-white'}`}>Institution intelligence</button>
      </div>
      {portal === 'talent' ? (
        <section className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-xl font-black">Consent-visible talent</h2>
          {talentError ? <Empty title={talentError.title} copy={talentError.copy} /> : users.length ? (
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {users.map((user) => (
                <article key={user._id} className="rounded-xl border border-black/[.07] p-4">
                  <strong>{user.fullName}</strong>
                  <p className="mt-1 text-sm text-[#777a70]">{user.headline}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(user.skills || []).slice(0, 5).map((skill) => <span key={skill} className="rounded-full bg-[#efede5] px-2 py-1 text-[10px] font-bold">{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          ) : <Empty title="No consent-visible profiles" copy="Recruiter results appear only when a student enables profile sharing." />}
        </section>
      ) : (
        <section className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-xl font-black">Institution analytics</h2>
          {analyticsError ? <Empty title={analyticsError.title} copy={analyticsError.copy} /> : analytics ? (
            <>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Metric label="Students" value={analytics.studentCount} detail="Student accounts" />
                <Metric label="Projects" value={analytics.projectCount} detail="Registered projects" />
              </div>
              <div className="mt-4 grid gap-2">
                {analytics.skillTrends.map((trend) => (
                  <div key={trend.skill} className="flex items-center justify-between rounded-xl bg-[#f4f1ea] p-3 text-sm">
                    <strong>{trend.skill}</strong><span>{trend.count}</span>
                  </div>
                ))}
              </div>
            </>
          ) : <Empty title="Loading institution analytics" copy="Institution analytics are loading." />}
        </section>
      )}
    </div>
  );
}

function Innovation({ challenges, opportunities, onChallengeUpdate, onOpportunityUpdate }) {
  return (
    <div className="reveal grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <div className="flex items-center justify-between"><h2 className="text-xl font-black">Challenges</h2><span className="text-xs text-[#777a70]">{challenges.length}</span></div>
        <div className="mt-4 grid gap-2">
          {challenges.map((challenge) => <ChallengeCard key={challenge._id} challenge={challenge} onUpdate={onChallengeUpdate} />)}
          {!challenges.length && <Empty title="No challenges published" copy="More listings will appear as organizations publish them." />}
        </div>
      </section>
      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <div className="flex items-center justify-between"><h2 className="text-xl font-black">Opportunities</h2><span className="text-xs text-[#777a70]">{opportunities.length}</span></div>
        <div className="mt-4 grid gap-2">
          {opportunities.map((opportunity) => <OpportunityCard key={opportunity._id} opportunity={opportunity} onUpdate={onOpportunityUpdate} />)}
          {!opportunities.length && <Empty title="No opportunities published" copy="More listings will appear as organizations publish them." />}
        </div>
      </section>
    </div>
  );
}

function ChallengeCard({ challenge, onUpdate }) {
  const { authUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const submitted = (challenge.submissions || []).some((submission) => (
    String(submission.submittedBy?._id || submission.submittedBy) === String(authUser?._id)
      && submission.status !== 'disqualified'
  ));

  const join = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await axiosInstance.post(`/innovation/challenges/${challenge._id}/submissions`, {
        teamName: `${authUser?.fullName || 'Student'}'s team`,
      });
      onUpdate(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not join this challenge. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <article className="rounded-xl border border-black/[.07] p-4">
      <div className="flex items-start justify-between gap-3"><h3 className="font-bold">{challenge.title}</h3><span className="text-xs capitalize text-[#777a70]">{challenge.status}</span></div>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#777a70]">{challenge.description}</p>
      {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
      <button type="button" disabled={loading || submitted || challenge.status !== 'open'} onClick={join} className="mt-3 rounded-full bg-[#171915] px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
        {loading ? 'Joining…' : submitted ? 'Participation recorded' : 'Join challenge'}
      </button>
    </article>
  );
}

function OpportunityCard({ opportunity, onUpdate }) {
  const { authUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const applied = (opportunity.applications || []).some((application) => (
    String(application.applicant?._id || application.applicant) === String(authUser?._id)
      && application.status !== 'withdrawn'
  ));

  const apply = async () => {
    setLoading(true);
    setError('');
    try {
      await axiosInstance.post(`/innovation/opportunities/${opportunity._id}/apply`);
      onUpdate({
        ...opportunity,
        applications: [...(opportunity.applications || []), { applicant: authUser?._id, status: 'submitted' }],
      });
    } catch (requestError) {
      if (requestError.response?.status === 409) {
        onUpdate({
          ...opportunity,
          applications: [...(opportunity.applications || []), { applicant: authUser?._id, status: 'submitted' }],
        });
      } else {
        setError(requestError.response?.data?.message || 'Could not apply. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <article className="rounded-xl border border-black/[.07] p-4">
      <div className="flex items-start justify-between gap-3"><h3 className="font-bold">{opportunity.title}</h3><span className="text-xs capitalize text-[#777a70]">{opportunity.type}</span></div>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#777a70]">{opportunity.description}</p>
      <p className="mt-2 text-xs text-[#777a70]">{opportunity.location || 'Location not specified'}</p>
      {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
      <button type="button" disabled={loading || applied || opportunity.status !== 'open'} onClick={apply} className="mt-3 rounded-full bg-[#2457ff] px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
        {loading ? 'Applying…' : applied ? 'Application submitted' : 'Apply now'}
      </button>
    </article>
  );
}

function Career() {
  const [role, setRole] = useState('Machine Learning Engineer');
  const [skills, setSkills] = useState('Python, SQL, Docker');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const run = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await axiosInstance.post('/career/gap', {
        targetRole: role,
        requiredSkills: skills.split(',').map((skill) => skill.trim()).filter(Boolean),
      });
      setResult(data);
    } catch (error) {
      setResult({ gaps: [], matchedSkills: [], assessment: error.response?.data?.message || 'Could not run the analysis. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reveal grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#777a70]">Career lens</p>
        <h2 className="mt-2 text-xl font-black">Gap analysis</h2>
        <form onSubmit={run}>
          <Field label="Target role"><input required value={role} onChange={(event) => setRole(event.target.value)} className="field" /></Field>
          <Field label="Required skills"><input required value={skills} onChange={(event) => setSkills(event.target.value)} className="field" /></Field>
          <button disabled={loading} className="mt-5 h-12 w-full rounded-full bg-[#2457ff] text-sm font-bold text-white disabled:opacity-60">{loading ? 'Analyzing…' : 'Analyze gap'}</button>
        </form>
      </section>
      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#777a70]">Assessment</p>
        {result ? (
          <>
            <p className="mt-4 text-sm font-bold">Matched: {result.matchedSkills?.join(', ') || 'None yet'}</p>
            <div className="mt-4 grid gap-2">
              {result.gaps?.map((gap) => (
                <article key={gap.skill} className="rounded-xl border border-black/[.07] p-4">
                  <div className="flex items-center justify-between"><h3 className="font-bold">{gap.skill}</h3><span className="text-[10px] font-black uppercase text-[#2457ff]">{gap.priority}</span></div>
                  <p className="mt-2 text-sm leading-6 text-[#777a70]">{gap.roadmap}</p>
                </article>
              ))}
              {!result.gaps?.length && <Empty title="No identified gaps" copy={result.assessment || 'Your listed skills match the baseline.'} />}
            </div>
          </>
        ) : <div className="mt-10 text-center text-[#777a70]"><p className="text-sm">Run an analysis to see a prioritized learning path.</p></div>}
      </section>
    </div>
  );
}

function Ask({ query, setQuery, answer, ask, loading }) {
  return (
    <div className="reveal mx-auto max-w-4xl">
      <div className="rounded-2xl border border-black/10 bg-[#171915] p-5 text-white md:p-8">
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-[#d4f64a]">Ask Commune</p>
        <h2 className="display-serif mt-3 text-4xl md:text-5xl">What do you need to know?</h2>
        <form onSubmit={ask} className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 md:flex-row">
          <input required value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask about projects, skills, or opportunities" className="h-12 min-w-0 flex-1 px-3 text-sm text-[#171915] outline-none" />
          <button disabled={loading || !query.trim()} className="h-12 shrink-0 rounded-xl bg-[#2457ff] px-5 text-sm font-bold disabled:opacity-60">{loading ? 'Searching…' : 'Ask Commune'}</button>
        </form>
      </div>
      {answer && (
        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-5 md:p-7">
          <div className="flex items-center justify-between"><p className="text-xs font-black uppercase tracking-[.16em] text-[#777a70]">Response</p><span className="rounded-full bg-[#efede5] px-3 py-1 text-[10px] font-bold">{answer.confidence} confidence</span></div>
          <p className="mt-5 whitespace-pre-wrap leading-7">{answer.answer}</p>
          {answer.citations?.length > 0 && (
            <div className="mt-6 grid gap-2">
              {answer.citations.map((citation) => (
                <article key={citation.sourceId} className="rounded-xl border border-black/[.07] p-4">
                  <p className="text-sm font-bold">{citation.title}</p>
                  <p className="mt-1 text-xs leading-5 text-[#777a70]">{citation.excerpt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return <label className="mt-4 grid gap-2 text-xs font-bold">{label}{React.cloneElement(children)}</label>;
}

function Metric({ label, value, detail }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5">
      <p className="text-xs font-bold text-[#777a70]">{label}</p>
      <p className="mt-4 text-4xl font-black">{value}</p>
      <p className="mt-1 text-xs text-[#777a70]">{detail}</p>
    </div>
  );
}

function Empty({ title, copy }) {
  return (
    <div className="mt-4 rounded-xl border border-dashed border-black/15 py-10 text-center">
      <CircleDot className="mx-auto text-[#777a70]" size={20} />
      <p className="mt-3 text-sm font-bold">{title}</p>
      <p className="mt-1 text-xs text-[#777a70]">{copy}</p>
    </div>
  );
}
