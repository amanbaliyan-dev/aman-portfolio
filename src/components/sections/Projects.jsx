import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Target, Zap } from 'lucide-react';
import Section from '../ui/Section';
import { projects } from '../../data/projects';

export default function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Featured Work"
      title="Selected projects with real-world impact."
      intro="Each project shipped to production, owned end-to-end — from discovery to growth."
    >
      <div className="grid gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} reverse={i % 2 === 1} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, reverse, index }) {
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
        <div className="relative md:col-span-3 min-h-[260px] sm:min-h-[340px] md:min-h-[420px] overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
          <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay" />
          {/* Mock browser */}
          <div className="absolute inset-6 sm:inset-10 rounded-2xl bg-ink-900/85 backdrop-blur ring-1 ring-white/10 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-[10px] text-white/50">
                {project.id}.aman.dev
              </span>
            </div>
            <div className="grid h-full grid-cols-12 gap-2 p-3">
              <div className="col-span-3 space-y-2">
                {Array.from({ length: 6 }).map((_, k) => (
                  <div key={k} className="h-3 rounded bg-white/5" />
                ))}
              </div>
              <div className="col-span-9 space-y-2">
                <div className="h-6 w-2/3 rounded bg-white/10" />
                <div className="grid grid-cols-3 gap-2">
                  {Array.from({ length: 6 }).map((_, k) => (
                    <div key={k} className="h-16 rounded-lg bg-gradient-to-br from-white/10 to-white/5" />
                  ))}
                </div>
                <div className="h-24 rounded-lg bg-gradient-to-br from-white/10 to-white/0" />
              </div>
            </div>
          </div>
          <div className="absolute left-5 top-5 chip !bg-white/15 !text-white !border-white/20">
            {project.tag}
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-2 p-6 sm:p-8 lg:p-10 flex flex-col">
          <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            0{index + 1} / 0{4}
          </div>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{project.title}</h3>
          <p className="mt-3 text-zinc-600 dark:text-zinc-300">{project.summary}</p>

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
            <a href={project.link} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-300 hover:gap-2.5 transition-all">
              View case study <ArrowUpRight size={16} />
            </a>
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
