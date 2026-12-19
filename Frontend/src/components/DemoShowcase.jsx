import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, BriefcaseBusiness, Check, Circle, FolderKanban, Users } from 'lucide-react';

const scenes = [
  {
    label: '01 / Discover',
    headline: 'The right people are closer than you think.',
    description: 'Meet campus collaborators through shared skills, interests, and ideas.',
    kind: 'people',
  },
  {
    label: '02 / Build',
    headline: 'Turn “what if?” into a team project.',
    description: 'Bring the team together, make a plan, and keep the work moving.',
    kind: 'project',
  },
  {
    label: '03 / Opportunity',
    headline: 'Let your work open new doors.',
    description: 'Explore campus challenges and opportunities that fit what you are building.',
    kind: 'opportunity',
  },
];

export default function DemoShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [activeScene, setActiveScene] = useState(0);
  const scene = scenes[activeScene];

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveScene((current) => (current + 1) % scenes.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [activeScene, prefersReducedMotion]);

  return (
    <motion.section
      id="demo"
      aria-labelledby="demo-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.2, 0.75, 0.25, 1] }}
      className="mx-auto max-w-[1380px] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mb-8 grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#2457ff]">A quick look inside Commune</p>
          <h2 id="demo-heading" className="display-serif mt-3 max-w-lg text-4xl leading-[.98] md:text-6xl">See a campus idea find its people.</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-[#606258] md:justify-self-end md:text-base">
          Meet collaborators, bring a project to life, and find opportunities beyond your campus.
        </p>
      </div>

      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden rounded-[28px] bg-[#171915] p-3 text-white shadow-[0_24px_70px_rgba(23,25,21,.16)] sm:p-5 md:p-7"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-2 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d4f64a] text-[10px] font-black text-[#171915]">C°</span>
            <span className="text-xs font-black tracking-[.16em]">COMMUNE</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-white/65">
            <Circle size={7} className="animate-pulse fill-[#d4f64a] text-[#d4f64a]" /> Auto-playing preview
          </span>
        </div>

        <div className="grid gap-7 py-7 md:grid-cols-[.8fr_1.2fr] md:items-center md:gap-10 md:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.label}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: 14 }}
              transition={{ duration: 0.35 }}
              className="px-2 md:pl-5"
            >
              <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4f64a]">{scene.label}</p>
              <h3 className="display-serif mt-4 max-w-md text-3xl leading-[1.02] sm:text-4xl">{scene.headline}</h3>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">{scene.description}</p>
              <div className="mt-7 flex items-center gap-2 text-xs font-bold text-white/45">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-[#d4f64a]"><ArrowUpRight size={14}/></span>
                Campus ideas, moving forward
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="min-h-[255px] rounded-[20px] bg-[#f4f1ea] p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.kind}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                {scene.kind === 'people' && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[['MC','Maya Chen','Product design','bg-[#d4f64a]'],['AR','Arjun Rao','Frontend development','bg-[#c6d3ff]']].map(([initials,name,skill,color], index) => (
                      <motion.article
                        key={name}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="rounded-2xl border border-black/10 bg-white p-4 text-[#171915]"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`grid h-11 w-11 place-items-center rounded-full text-xs font-black ${color}`}>{initials}</span>
                          <div><p className="font-bold">{name}</p><p className="mt-0.5 text-xs text-[#606258]">{skill}</p></div>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3">
                          <span className="text-xs font-semibold text-[#606258]">Campus collaborator</span>
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#171915] text-white"><ArrowUpRight size={15}/></span>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                )}

                {scene.kind === 'project' && (
                  <div className="rounded-2xl border border-black/10 bg-white p-5 text-[#171915] sm:p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ff] px-3 py-1 text-[11px] font-bold text-[#2457ff]"><FolderKanban size={13}/> Campus project</span>
                    <h4 className="mt-4 text-xl font-black">Campus Food Loop</h4>
                    <p className="mt-1 text-sm text-[#606258]">Make sharing surplus food simple.</p>
                    <div className="mt-5 grid gap-2">
                      {['Shape the idea together','Map campus pick-up points','Invite the first volunteers'].map((task,index) => (
                        <motion.div
                          key={task}
                          initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.1 }}
                          className="flex items-center gap-3 rounded-xl bg-[#f4f1ea] px-3 py-2.5 text-sm font-medium"
                        >
                          <span className={`grid h-5 w-5 place-items-center rounded-full ${index === 0 ? 'bg-[#2457ff] text-white' : 'border border-black/15 text-transparent'}`}><Check size={12}/></span>
                          {task}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {scene.kind === 'opportunity' && (
                  <div className="overflow-hidden rounded-2xl border border-black/10 bg-white text-[#171915]">
                    <div className="bg-[#d4f64a] p-5 sm:p-6">
                      <div className="flex items-center justify-between"><span className="text-xs font-black uppercase tracking-[.14em]">Opportunity match</span><BriefcaseBusiness size={19}/></div>
                      <h4 className="display-serif mt-8 max-w-sm text-3xl leading-tight">Build something that matters this summer.</h4>
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap gap-2">{['Product design','Campus impact','Open call'].map(tag => <span key={tag} className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold">{tag}</span>)}</div>
                      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                        <span className="text-sm text-[#606258]">Your next step starts here</span>
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#171915] text-white"><ArrowUpRight size={16}/></span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 px-2 pt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[.12em] text-white/40">A short visual walkthrough</p>
          <div className="flex items-center gap-2" aria-label={`Scene ${activeScene + 1} of ${scenes.length}`}>
            {scenes.map((item,index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveScene(index)}
                aria-label={`Show ${item.label} scene`}
                aria-current={index === activeScene ? 'step' : undefined}
                className={`h-1.5 rounded-full transition-all ${index === activeScene ? 'w-8 bg-[#d4f64a]' : 'w-3 bg-white/25 hover:bg-white/50'}`}
              />
            ))}
            <span className="ml-1 text-[10px] font-bold tabular-nums text-white/50">0{activeScene + 1} / 0{scenes.length}</span>
          </div>
        </div>
        {!prefersReducedMotion && (
          <div className="mx-2 mt-3 h-0.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              key={activeScene}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 4.2, ease: 'linear' }}
              className="h-full bg-[#d4f64a]"
            />
          </div>
        )}
      </motion.div>
    </motion.section>
  );
}
