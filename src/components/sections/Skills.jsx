import { motion } from 'framer-motion';
import { Layout, Server, Sparkles, TrendingUp } from 'lucide-react';
import Section from '../ui/Section';
import { skillCategories } from '../../data/skills';

const ICONS = { Layout, Server, Sparkles, TrendingUp };

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Stack"
      title="The toolkit behind premium digital products."
      intro="A focused, modern stack chosen for speed, scale, and shipping AI-native experiences."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skillCategories.map((cat, i) => {
          const Icon = ICONS[cat.icon] || Sparkles;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden glass-card p-6"
            >
              <div className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${cat.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.12]`} />
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${cat.accent} text-white shadow-glow`}>
                  <Icon size={18} />
                </span>
                <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <li key={s} className="skill-pill">
                    <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${cat.accent}`} />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
