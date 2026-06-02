import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Award, Briefcase, Cpu, Globe2, Sparkles } from 'lucide-react';
import Section from '../ui/Section';

const stats = [
  { label: 'Years of Experience',       value: 5,  suffix: '+', icon: Award },
  { label: 'Industries Served',         value: 5,  suffix: '+', icon: Globe2 },
  { label: 'Enterprise Projects',       value: 12, suffix: '+', icon: Briefcase },
  { label: 'AI Integrations Shipped',   value: 20, suffix: '+', icon: Sparkles },
  { label: 'Modern Stack Mastery',      value: 100,suffix: '%', icon: Cpu },
];

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf, start;
    const duration = 1500;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(to * (0.2 + 0.8 * (1 - Math.pow(1 - p, 3)))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function WhyMe() {
  return (
    <Section
      id="why"
      eyebrow="Why work with me"
      title="The track record of a senior engineer. The mindset of a partner."
      intro="A focused operator who blends deep technical execution with business empathy."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="glass-card p-6 text-center"
          >
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-500 dark:text-brand-300">
              <s.icon size={20} />
            </div>
            <div className="mt-4 font-display text-4xl font-bold gradient-text">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card mt-10 grid gap-6 p-6 sm:p-8 md:grid-cols-3"
      >
        <Feature title="Senior-level ownership" desc="You get strategy, communication, and execution from one accountable partner." />
        <Feature title="AI-first engineering"   desc="LLMs, RAG, automations, and modern UX baked into the product — not bolted on." />
        <Feature title="Built for outcomes"     desc="Performance, SEO, conversion, and analytics are first-class deliverables." />
      </motion.div>
    </Section>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="rounded-2xl border border-zinc-200/60 dark:border-white/10 p-5">
      <div className="font-display font-semibold">{title}</div>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{desc}</p>
    </div>
  );
}
