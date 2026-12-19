import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Sparkles, Users, BriefcaseBusiness, Building2, FolderKanban, Network } from 'lucide-react';
import { useAuth } from '../context/AuthProvider';

export default function Banner() {
  const { authUser } = useAuth();
  return <main className="overflow-hidden bg-[#f4f1ea]">
    <section className="relative mx-auto min-h-[760px] max-w-[1380px] px-5 pb-16 pt-32 md:px-8 md:pt-36">
      <div className="pointer-events-none absolute right-[-110px] top-28 h-[420px] w-[420px] rounded-full border border-black/10 md:h-[560px] md:w-[560px]" />
      <div className="pointer-events-none absolute right-[-30px] top-48 h-[310px] w-[310px] rounded-full border border-black/10 md:h-[410px] md:w-[410px]" />

      <div className="relative grid items-end gap-12 lg:grid-cols-[1.18fr_.82fr]">
        <div className="reveal max-w-[820px]">
          <div className="mb-7 flex items-center gap-3 text-xs font-black uppercase tracking-[.19em] text-[#606258]">
            <span className="h-px w-9 bg-[#171915]" /> Built for ambitious campuses
          </div>
          <h1 className="display-serif text-[clamp(4.2rem,9vw,8.8rem)] leading-[.82] text-[#171915]">
            Work with<br/><span className="italic text-[#2457ff]">people.</span>
          </h1>
        </div>

        <div className="reveal-delay pb-2 lg:pb-6">
          <p className="max-w-[480px] text-xl leading-[1.55] text-[#55584f] md:text-2xl">
            Find collaborators, shape real projects, and turn campus ambition into evidence-backed work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={authUser ? '/intelligence' : '/signup'} className="group flex h-14 items-center gap-3 rounded-full bg-[#171915] px-6 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#2457ff]">
              {authUser ? 'Open workspace' : 'Create your profile'} <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#171915]"><ArrowUpRight size={16}/></span>
            </Link>
            <a href="#how-it-works" className="flex h-14 items-center gap-2 rounded-full border border-black/15 px-6 text-sm font-bold transition hover:bg-white">See how it works <ArrowRight size={16}/></a>
          </div>
        </div>
      </div>

      <div className="reveal-delay mt-16 grid gap-3 md:grid-cols-[1.15fr_.85fr]">
        <div className="relative min-h-[340px] overflow-hidden rounded-[28px] bg-[#2457ff] p-6 text-white md:p-8">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[44px] border-white/10" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-[.18em]">The campus, connected</span>
              <Network size={22} aria-hidden="true" />
            </div>
            <div className="mt-6 grid flex-1 items-center gap-4 md:grid-cols-[.9fr_1.1fr]">
              <div>
                <p className="display-serif max-w-sm text-4xl leading-[.95] md:text-[2.8rem]">Your next idea has a whole campus behind it.</p>
                <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">Meet people, find a team, and discover where to take your work next.</p>
              </div>
              <div className="relative mx-auto h-[220px] w-full max-w-[290px]" role="img" aria-label="A campus network connecting students, colleges, projects, and opportunities">
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 290 220" fill="none" aria-hidden="true">
                  <path d="M145 110 145 32M145 110 47 110M145 110 243 110M145 110 145 188" stroke="white" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="4 5" />
                  <circle cx="145" cy="110" r="77" stroke="white" strokeOpacity=".17" />
                </svg>
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#d4f64a] text-xs font-black text-[#171915] shadow-lg">C°</span>
                <div className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center gap-1.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/15 backdrop-blur"><Users size={18}/></span>
                  <span className="rounded-full bg-[#1744d7] px-2.5 py-1 text-[10px] font-bold">People</span>
                </div>
                <div className="absolute left-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/15 backdrop-blur"><Building2 size={18}/></span>
                  <span className="rounded-full bg-[#1744d7] px-2.5 py-1 text-[10px] font-bold">Campus</span>
                </div>
                <div className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/15 backdrop-blur"><BriefcaseBusiness size={18}/></span>
                  <span className="rounded-full bg-[#1744d7] px-2.5 py-1 text-[10px] font-bold">Open doors</span>
                </div>
                <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/15 backdrop-blur"><FolderKanban size={18}/></span>
                  <span className="rounded-full bg-[#1744d7] px-2.5 py-1 text-[10px] font-bold">Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="drift flex min-h-[270px] flex-col justify-between rounded-[28px] bg-[#d4f64a] p-6"><Sparkles size={24}/><div><p className="display-serif text-3xl leading-none">Find your<br/>people.</p><p className="mt-4 text-xs font-semibold leading-5 text-[#414735]">Skills and shared interests bring the right team together.</p></div></div>
          <div className="flex min-h-[270px] flex-col justify-between rounded-[28px] border border-black/10 bg-[#ebe6da] p-6"><BriefcaseBusiness size={24}/><div><p className="display-serif text-3xl leading-none">More doors<br/>open here.</p><p className="mt-4 text-xs font-semibold leading-5 text-[#606258]">Campus events, challenges, internships, and opportunities.</p></div></div>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="border-y border-black/10 bg-[#171915] text-[#f4f1ea]">
      <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-20 md:px-8 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="text-xs font-black uppercase tracking-[.18em] text-[#d4f64a]">01 — The circle</p><h2 className="display-serif mt-5 text-5xl leading-[.92] md:text-7xl">Make campus<br/>feel smaller.</h2></div>
        <div className="grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 md:grid-cols-3">
          {[['01','Discover','Find people with the skills, interests, and availability your idea needs.'],['02','Build','Turn a brief into a shared workspace, clear roles, and useful milestones.'],['03','Prove','Carry every project, contribution, and skill into a stronger profile.']].map(([n,title,copy])=> <article key={n} className="bg-[#171915] p-7 min-h-[260px]"><span className="text-xs text-white/45">{n}</span><h3 className="mt-16 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-white/60">{copy}</p></article>)}
        </div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-[1380px] px-5 py-24 md:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <p className="text-xs font-black uppercase tracking-[.18em] text-[#606258]">For students who do the work</p>
        <div><h2 className="display-serif text-5xl leading-[.94] md:text-7xl">A clearer way to find your people and make meaningful work.</h2><div className="mt-10 flex flex-wrap gap-3"><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Campus network</span><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Projects & teams</span><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Opportunities</span><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Career evidence</span></div></div>
      </div>
    </section>
  </main>;
}
