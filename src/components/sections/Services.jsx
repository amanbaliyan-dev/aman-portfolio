import { motion } from 'framer-motion';
import { Sparkles, Globe, ShoppingBag, TrendingUp, Bot, Wrench, ArrowUpRight } from 'lucide-react';
import Section from '../ui/Section';
import { services } from '../../data/services';
import { SITE, waLink } from '../../lib/config';

const ICONS = { Sparkles, Globe, ShoppingBag, TrendingUp, Bot, Wrench };

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Engagements built like an agency. Owned like a founder."
      intro="Pick a focused service or let’s scope something custom — every engagement ships with strategy, design, and engineering rigor."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = ICONS[s.icon] || Sparkles;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative glass-card overflow-hidden p-6 hover:-translate-y-1 transition-transform"
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/0 via-accent-500/0 to-brand-500/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:from-brand-500/30 group-hover:to-accent-500/30 group-hover:opacity-100" />

              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
                  <Icon size={18} />
                </span>
                <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>

              <ul className="mt-4 space-y-1.5 text-sm">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-200/60 dark:border-white/10 pt-4">
                <a
                  href={waLink(`Hi Aman, I'm interested in your "${s.title}" service.`)}
                  target="_blank" rel="noreferrer"
                  className="text-sm font-semibold text-brand-600 dark:text-brand-300 inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Discuss this <ArrowUpRight size={14} />
                </a>
                <a href={SITE.calendlyUrl} target="_blank" rel="noreferrer" className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-ink-900 dark:hover:text-white">
                  Book call →
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
