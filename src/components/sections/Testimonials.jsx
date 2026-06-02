import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import Section from '../ui/Section';

// Placeholder testimonials — replace with real ones when ready.
const items = [
  {
    name: 'Your Client Name',
    role: 'Founder, Startup',
    company: 'TBD',
    quote: 'Aman shipped a production-ready MVP in weeks, not months. His AI integrations transformed how our users interact with our product.',
  },
  {
    name: 'Your Client Name',
    role: 'Head of Product',
    company: 'TBD',
    quote: 'A rare blend of senior engineering and business sense. He thinks in outcomes, not just tickets.',
  },
  {
    name: 'Your Client Name',
    role: 'CEO',
    company: 'TBD',
    quote: 'Our conversion lifted significantly within the first month. The new site simply performs.',
  },
];

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What clients & collaborators say."
      intro="Real words from real engagements — coming soon. Want to be the first?"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((t, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card relative p-7"
          >
            <Quote className="absolute right-5 top-5 h-8 w-8 text-brand-500/20" />
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} size={14} className="fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 text-zinc-700 dark:text-zinc-200 leading-relaxed">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">
                {t.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.role} · {t.company}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <div className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
        Worked together?{' '}
        <a href="#contact" className="font-semibold text-brand-600 dark:text-brand-300 hover:underline">
          Share a testimonial →
        </a>
      </div>
    </Section>
  );
}
