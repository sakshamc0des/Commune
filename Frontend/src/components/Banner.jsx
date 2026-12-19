import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, BookOpen, Sparkles, Users, BriefcaseBusiness, Building2, FolderKanban, GraduationCap, MessageCircle, Rocket } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../context/AuthProvider';
import DemoShowcase from './DemoShowcase.jsx';

const campusSteps = [
  {
    number: '01',
    title: 'Find your people',
    description: 'Meet students across skills, interests, and campuses. A great team can start with one good conversation.',
    detail: 'People · Skills · Communities',
    icon: Users,
    color: 'bg-[#d4f64a]',
  },
  {
    number: '02',
    title: 'Make it together',
    description: 'Bring a campus idea into a shared project, find teammates, and turn the next step into real progress.',
    detail: 'Ideas · Teams · Projects',
    icon: FolderKanban,
    color: 'bg-[#c6d3ff]',
  },
  {
    number: '03',
    title: 'See what opens up',
    description: 'Share what you have made and discover challenges, events, and opportunities connected to your interests.',
    detail: 'Work · Opportunities · What’s next',
    icon: Rocket,
    color: 'bg-[#f3c9b3]',
  },
];

export default function Banner() {
  const { authUser } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = campusSteps[activeStep];
  const StepIcon = currentStep.icon;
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
      <div className="mx-auto max-w-[1380px] px-5 py-20 md:px-8 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#d4f64a]">01 — The campus loop</p>
            <h2 className="display-serif mt-4 max-w-2xl text-5xl leading-[.92] md:text-7xl">One hello can<br/>change the whole idea.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/55">Pick a step. See how a campus connection can turn into something bigger.</p>
        </div>

        <div className="grid gap-3 lg:grid-cols-[.78fr_1.22fr]">
          <div className="grid gap-2" role="tablist" aria-label="How Commune works">
            {campusSteps.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <button
                  key={step.number}
                  id={`campus-step-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="campus-step-panel"
                  onClick={() => setActiveStep(index)}
                  className={`group flex min-h-[92px] items-center gap-4 rounded-2xl border px-4 text-left transition-all duration-300 sm:px-5 ${
                    isActive
                      ? 'border-[#d4f64a]/50 bg-white/[.09]'
                      : 'border-white/10 bg-white/[.025] hover:border-white/25 hover:bg-white/[.06]'
                  }`}
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[#171915] transition-transform duration-300 ${step.color} ${isActive ? 'rotate-[-6deg] scale-105' : 'group-hover:rotate-6'}`}>
                    <step.icon size={21} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[10px] font-black uppercase tracking-[.16em] ${isActive ? 'text-[#d4f64a]' : 'text-white/40'}`}>Step {step.number}</span>
                    <span className="mt-1 block text-base font-bold text-white sm:text-lg">{step.title}</span>
                  </span>
                  <ArrowRight size={17} className={`shrink-0 transition-all duration-300 ${isActive ? 'translate-x-0 text-[#d4f64a]' : '-translate-x-1 text-white/25 group-hover:translate-x-0 group-hover:text-white/70'}`} />
                </button>
              );
            })}
          </div>

          <div
            id="campus-step-panel"
            role="tabpanel"
            aria-labelledby={`campus-step-tab-${activeStep}`}
            className="relative flex min-h-[330px] overflow-hidden rounded-[26px] border border-white/10 bg-[#22241f] p-6 sm:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/[.07]" />
            <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/[.07]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex w-full flex-col justify-between gap-9"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[.17em] text-[#d4f64a]">Your campus story</p>
                    <h3 className="display-serif mt-4 max-w-lg text-4xl leading-[.98] sm:text-5xl">{currentStep.title}.</h3>
                    <p className="mt-4 max-w-lg text-sm leading-6 text-white/60">{currentStep.description}</p>
                  </div>
                  <motion.span
                    key={currentStep.number}
                    initial={prefersReducedMotion ? false : { rotate: -18, scale: 0.7 }}
                    animate={{ rotate: 0, scale: 1 }}
                    className={`hidden h-16 w-16 shrink-0 place-items-center rounded-[22px] text-[#171915] sm:grid ${currentStep.color}`}
                  >
                    <StepIcon size={27} />
                  </motion.span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs font-semibold text-white/45">{currentStep.detail}</span>
                  <div className="flex items-center gap-2" aria-label={`Step ${activeStep + 1} of ${campusSteps.length}`}>
                    {campusSteps.map((step, index) => (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveStep(index)}
                        aria-label={`Show step ${index + 1}: ${step.title}`}
                        aria-current={index === activeStep ? 'step' : undefined}
                        className={`h-1.5 rounded-full transition-all duration-300 ${index === activeStep ? 'w-8 bg-[#d4f64a]' : 'w-3 bg-white/20 hover:bg-white/45'}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-[1380px] px-5 py-20 md:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#2457ff]">02 — More than a feed</p>
          <h2 className="display-serif mt-5 text-5xl leading-[.94] md:text-7xl">Campus is better when it connects.</h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-[#606258]">
            Commune brings student communities, college projects, and real opportunities into one place—so a conversation can become a collaboration.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {['People who get it','Ideas worth building','Open doors'].map((item) => (
              <span key={item} className="rounded-full border border-black/10 bg-white/50 px-4 py-2 text-xs font-bold">{item}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative min-h-[370px] overflow-hidden rounded-[30px] bg-[#2457ff] p-5 text-white sm:min-h-[430px] sm:p-8"
          role="img"
          aria-label="Illustration of Commune connecting college communities, student projects, and opportunities"
        >
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 sm:h-[340px] sm:w-[340px]"
          />
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/25 sm:h-[250px] sm:w-[250px]"
          />
          <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[10px] font-black uppercase tracking-[.16em] text-white/70 sm:inset-x-8 sm:top-8">
            <span>One campus, many possibilities</span>
            <Sparkles size={16} className="text-[#d4f64a]" />
          </div>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-1/2 z-10 grid h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#d4f64a] text-sm font-black text-[#171915] shadow-[0_12px_36px_rgba(0,0,0,.2)]"
          >
            C°
          </motion.div>

          {[
            { label: 'College clubs', icon: GraduationCap, position: 'left-4 top-[27%] sm:left-8', color: 'bg-white text-[#171915]' },
            { label: 'Project teams', icon: FolderKanban, position: 'right-4 top-[34%] sm:right-8', color: 'bg-[#d4f64a] text-[#171915]' },
            { label: 'Student voices', icon: MessageCircle, position: 'bottom-[22%] left-[12%] sm:left-[17%]', color: 'bg-[#f3c9b3] text-[#171915]' },
            { label: 'Opportunities', icon: BriefcaseBusiness, position: 'bottom-[19%] right-[8%] sm:right-[14%]', color: 'bg-white text-[#171915]' },
            { label: 'Campus life', icon: BookOpen, position: 'left-1/2 top-[19%] -translate-x-1/2', color: 'bg-[#c6d3ff] text-[#171915]' },
          ].map((node, index) => {
            const NodeIcon = node.icon;
            return (
              <motion.div
                key={node.label}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={prefersReducedMotion ? undefined : { y: [0, index % 2 ? 5 : -5, 0] }}
                transition={{ duration: 3 + index * 0.45, delay: index * 0.08, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
                className={`absolute ${node.position} z-10 flex items-center gap-2 rounded-full px-3 py-2 text-[10px] font-bold shadow-lg sm:px-4 sm:text-xs ${node.color}`}
              >
                <NodeIcon size={14} />
                {node.label}
              </motion.div>
            );
          })}
          <div className="absolute inset-x-5 bottom-5 text-center text-[10px] font-semibold text-white/55 sm:bottom-7 sm:text-xs">
            Find a connection. Follow where it leads.
          </div>
        </motion.div>
      </div>
    </section>
  </main>;
}
