import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Sparkles, Users, BriefcaseBusiness, Building2, FolderKanban } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../context/AuthProvider';
import DemoShowcase from './DemoShowcase.jsx';

export default function Banner() {
  const { authUser } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  return <main className="overflow-hidden bg-[#f4f1ea]">
    <section className="relative mx-auto min-h-[760px] max-w-[1380px] px-5 pb-16 pt-32 md:px-8 md:pt-36">
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute right-[-110px] top-28 h-[420px] w-[420px] rounded-full border border-black/10 md:h-[560px] md:w-[560px]"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute right-[-30px] top-48 h-[310px] w-[310px] rounded-full border border-black/10 md:h-[410px] md:w-[410px]"
      />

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

      <div className="reveal-delay mt-16 grid gap-3 md:grid-cols-3">
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: -1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="relative flex min-h-[330px] flex-col overflow-hidden rounded-[28px] bg-[#2457ff] p-6 text-white md:p-7"
        >
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[28px] border-white/10" />
          <div className="relative flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-[.16em] text-white/75">Campus idea 01</span>
            <Building2 size={20} aria-hidden="true" />
          </div>
          <div className="relative mt-auto">
            <span className="mb-4 inline-flex rounded-full border border-white/30 px-3 py-1 text-[11px] font-bold">Campus life</span>
            <h2 className="display-serif max-w-xs text-4xl leading-[.98]">A campus within reach.</h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/75">Make it easier for every student to find their way, their people, and their place.</p>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-white/85"><Users size={15}/> Community-built idea</div>
          </div>
        </motion.article>

        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex min-h-[330px] flex-col justify-between rounded-[28px] bg-[#d4f64a] p-6 text-[#171915] md:p-7"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-[.16em] text-[#414735]">Campus idea 02</span>
            <Sparkles size={20} aria-hidden="true" />
          </div>
          <div>
            <span className="mb-4 inline-flex rounded-full border border-black/15 px-3 py-1 text-[11px] font-bold">People & projects</span>
            <h2 className="display-serif max-w-xs text-4xl leading-[.98]">Good ideas find their team.</h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-[#414735]">Bring different skills together and turn a first thought into something real.</p>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#414735]"><FolderKanban size={15}/> Find your collaborators</div>
          </div>
        </motion.article>

        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: -1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex min-h-[330px] flex-col justify-between rounded-[28px] border border-black/10 bg-[#ebe6da] p-6 text-[#171915] md:p-7"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-[.16em] text-[#606258]">Campus idea 03</span>
            <BriefcaseBusiness size={20} aria-hidden="true" />
          </div>
          <div>
            <span className="mb-4 inline-flex rounded-full border border-black/15 px-3 py-1 text-[11px] font-bold">Opportunities</span>
            <h2 className="display-serif max-w-xs text-4xl leading-[.98]">Let your next step find you.</h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-[#606258]">Discover challenges, campus events, internships, and open doors beyond campus.</p>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#606258]"><ArrowUpRight size={15}/> From campus to what’s next</div>
          </div>
        </motion.article>
      </div>
    </section>

    <DemoShowcase />

    <section id="how-it-works" className="border-y border-black/10 bg-[#171915] text-[#f4f1ea]">
      <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-20 md:px-8 lg:grid-cols-[.7fr_1.3fr]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#d4f64a]">01 — The circle</p>
          <h2 className="display-serif mt-5 text-5xl leading-[.92] md:text-7xl">Make campus<br/>feel smaller.</h2>
        </motion.div>
        <div className="grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 md:grid-cols-3">
          {[['01','Discover','Find people with the skills, interests, and availability your idea needs.'],['02','Build','Turn a brief into a shared workspace, clear roles, and useful milestones.'],['03','Prove','Carry every project, contribution, and skill into a stronger profile.']].map(([n,title,copy], index)=> (
            <motion.article
              key={n}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
              className="bg-[#171915] p-7 min-h-[260px]"
            >
              <span className="text-xs text-white/45">{n}</span><h3 className="mt-16 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-white/60">{copy}</p>
            </motion.article>
          ))}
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
