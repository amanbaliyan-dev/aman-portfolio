import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import Section from '../ui/Section';
import { posts } from '../../data/blog';

export default function Blog() {
  return (
    <Section
      id="blog"
      eyebrow="Insights"
      title="Notes on AI, React, and shipping that grows businesses."
      intro="Practical write-ups from the trenches — engineering, growth, and case studies."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group glass-card overflow-hidden hover:-translate-y-1 transition-transform"
          >
            <div className={`relative h-40 bg-gradient-to-br ${p.gradient}`}>
              <div className="absolute inset-0 bg-noise opacity-[0.18] mix-blend-overlay" />
              <span className="absolute left-4 top-4 chip !bg-white/20 !text-white !border-white/30">
                {p.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{p.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5"><Clock size={12} /> {p.readTime} · {p.date}</span>
                <a href="#" className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-300 group-hover:gap-2 transition-all">
                  Read <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
