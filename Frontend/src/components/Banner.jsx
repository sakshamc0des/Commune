import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Sparkles, Users, BriefcaseBusiness, Boxes } from 'lucide-react';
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
        <div className="relative min-h-[270px] overflow-hidden rounded-[28px] bg-[#2457ff] p-6 text-white md:p-8">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[44px] border-white/10" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between"><span className="text-xs font-black uppercase tracking-[.18em]">Live collaboration</span><Users size={22}/></div>
            <div className="mt-20">
              <p className="display-serif max-w-md text-4xl leading-[.95] md:text-5xl">Your next project is already in motion.</p>
              <div className="mt-6 flex -space-x-2">{['https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80','https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80','https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&q=80'].map((src,i)=><img key={src} src={src} alt={`Community member ${i+1}`} className="h-10 w-10 rounded-full border-2 border-[#2457ff] object-cover" style={{zIndex:3-i}}/>)}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="drift flex min-h-[270px] flex-col justify-between rounded-[28px] bg-[#d4f64a] p-6"><Sparkles size={24}/><p className="display-serif text-3xl leading-none">Smart<br/>matches</p></div>
          <div className="flex min-h-[270px] flex-col justify-between rounded-[28px] border border-black/10 bg-[#ebe6da] p-6"><Boxes size={24}/><p className="text-sm font-bold leading-relaxed">Projects<br/>People<br/>Proof</p></div>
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
        <div><h2 className="display-serif text-5xl leading-[.94] md:text-7xl">A clearer way to find your people and make meaningful work.</h2><div className="mt-10 flex flex-wrap gap-3"><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Projects</span><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Communities</span><span className="rounded-full border border-black/10 px-4 py-2 text-sm">Career evidence</span></div></div>
      </div>
    </section>
  </main>;
}
