import { motion } from 'framer-motion';
import { Compass, Map, PenTool, Code2, Gauge, Rocket } from 'lucide-react';
import Section from '../ui/Section';
import { processSteps } from '../../data/process';

const ICONS = { Compass, Map, PenTool, Code2, Gauge, Rocket };

export default function Process() {
  return (
    <Section
      id="process"
      eyebrow="Process"
      title="A clear, collaborative path from idea to launch."
      intro="Six structured phases designed to de-risk execution and maximize impact."
    >
      <div className="relative">
        {/* Animated vertical line on mobile / horizontal on desktop */}
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-brand-500/50 via-accent-500/50 to-brand-500/50 md:block md:left-0 md:right-0 md:top-1/2 md:h-px md:w-full md:bg-gradient-to-r" />

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((s, i) => {
            const Icon = ICONS[s.icon] || Compass;
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                <div className="glass-card group relative h-full p-5 hover:-translate-y-1 transition-transform">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
                      <Icon size={18} />
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{s.step}</span>
                  </div>
                  <h3 className="mt-4 font-display font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
