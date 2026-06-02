import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Target, Zap, X, Globe, MessageCircle } from 'lucide-react';
import Section from '../ui/Section';
import { projects } from '../../data/projects';
import { SITE, waLink } from '../../lib/config';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <Section
      id="work"
      eyebrow="Featured Work"
      title="Selected projects with real-world impact."
      intro="Each project shipped to production, owned end-to-end — from discovery to growth."
    >
      <div className="grid gap-8">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            reverse={i % 2 === 1}
            index={i}
            onOpenDetails={() => setActiveProject(p)}
          />
        ))}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card ring-spot relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 grid h-10 w-10 place-items-center rounded-full border border-zinc-200/60 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:scale-105 hover:border-brand-500/40 hover:text-brand-500 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Tag & Title */}
              <div className="pr-12">
                <span className="eyebrow !text-[10px] mb-2">{activeProject.tag}</span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold mt-1 text-zinc-900 dark:text-white">
                  {activeProject.title}
                </h3>
              </div>

              {/* Grid Layout */}
              <div className="grid gap-6 mt-6 md:grid-cols-12">
                {/* Visual */}
                <div className="relative md:col-span-12 rounded-2xl overflow-hidden aspect-[16/9] border border-zinc-200/60 dark:border-white/10 shadow-md">
                  <div className={`absolute inset-0 bg-gradient-to-br ${activeProject.gradient} opacity-20`} />
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Main Content */}
                <div className="md:col-span-7 space-y-6">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
                      Project Overview
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-2">
                      <Zap size={14} className="text-amber-500" /> The Challenge
                    </h4>
                    <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {activeProject.challengeDetail}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-2">
                      <Check size={14} className="text-emerald-500" /> The Solution
                    </h4>
                    <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {activeProject.solutionDetail}
                    </p>
                  </div>
                </div>

                {/* Sidebar details */}
                <div className="md:col-span-5 space-y-6">
                  {/* Goal */}
                  <div className="rounded-2xl border border-zinc-200/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] p-4">
                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold flex items-center gap-2">
                      <Target size={14} className="text-brand-500" /> Project Goal
                    </h4>
                    <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                      {activeProject.goal}
                    </p>
                  </div>

                  {/* Impact */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
                      Business Impact
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {activeProject.impact.map((metric) => (
                        <li key={metric} className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300">
                          <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
                      Technologies Used
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {activeProject.stack.map((tech) => (
                        <span key={tech} className="chip !text-[11px] !py-0.5 !px-2.5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Call-to-actions */}
                  <div className="pt-4 border-t border-zinc-200/60 dark:border-white/10 flex flex-wrap gap-2.5">
                    {activeProject.liveLink ? (
                      <a
                        href={activeProject.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary flex-1 py-2 text-xs"
                      >
                        <Globe size={14} /> Visit Live Site
                      </a>
                    ) : (
                      <span className="flex-1 py-2 text-xs rounded-full border border-zinc-200/80 dark:border-white/10 bg-zinc-100/50 dark:bg-white/5 text-zinc-400 dark:text-zinc-500 font-semibold inline-flex items-center justify-center gap-2 select-none">
                        <Globe size={14} className="opacity-50" /> Upcoming Release
                      </span>
                    )}
                    <a
                      href={waLink(`Hi Aman, I saw your case study for ${activeProject.title} and want to discuss a similar project.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-whatsapp flex-1 py-2 text-xs"
                    >
                      <MessageCircle size={14} /> Let's Discuss
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function ProjectCard({ project, reverse, index, onOpenDetails }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card overflow-hidden"
    >
      <div className={`grid gap-0 md:grid-cols-5 ${reverse ? 'md:[&>div:first-child]:order-2' : ''}`}>
        {/* Visual */}
        <div className="relative md:col-span-3 min-h-[260px] sm:min-h-[340px] md:min-h-[420px] overflow-hidden group">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
          <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay" />
          
          {/* Main Image tag instead of skeleton browser */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute left-5 top-5 chip !bg-zinc-950/70 !text-white !border-white/10 backdrop-blur-md">
            {project.tag}
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-2 p-6 sm:p-8 lg:p-10 flex flex-col">
          <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            0{index + 1} / 0{4}
          </div>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{project.title}</h3>
          <p className="mt-3 text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-5 space-y-3">
            <Row icon={Target} label="Goal" value={project.goal} />
            <Row icon={Zap}    label="Challenge" value={project.challenge} />
          </div>

          <div className="mt-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Business Impact
            </div>
            <ul className="mt-2 space-y-1.5 text-sm">
              {project.impact.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <button
              onClick={onOpenDetails}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-300 hover:gap-2.5 transition-all cursor-pointer bg-transparent border-none p-0 focus:outline-none"
            >
              View case study <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-zinc-200/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] p-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-500 dark:text-brand-300">
        <Icon size={14} />
      </span>
      <div className="text-sm">
        <div className="font-semibold">{label}</div>
        <div className="text-zinc-600 dark:text-zinc-400">{value}</div>
      </div>
    </div>
  );
}
