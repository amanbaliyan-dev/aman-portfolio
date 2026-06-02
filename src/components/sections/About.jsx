import { motion } from 'framer-motion';
import { Brain, Code2, Database, Workflow, Layers, ShieldCheck } from 'lucide-react';
import Section from '../ui/Section';

const pillars = [
  { icon: Brain,      title: 'Problem-first thinking',  desc: 'I start with business outcomes and design tech around them — not the other way around.' },
  { icon: Code2,      title: 'Full-stack execution',    desc: 'From pixel to API to deploy — I ship end-to-end without handoffs slowing you down.' },
  { icon: Layers,     title: 'Modern React ecosystem',  desc: 'React, Next.js, Tailwind, Framer Motion — engineered for speed, scale, and SEO.' },
  { icon: Database,   title: 'Backend & data',          desc: 'Node, Postgres, Mongo, Prisma — solid architecture and clean data models.' },
  { icon: Workflow,   title: 'AI & automation',         desc: 'OpenAI integrations, chatbots, voice-to-text, parsing, and workflow automation.' },
  { icon: ShieldCheck,title: 'Production-grade',        desc: 'Security, performance, accessibility, analytics — handled, not afterthought.' },
];

const industries = ['Telecommunications', 'Healthcare', 'E-commerce', 'Manufacturing', 'Enterprise SaaS'];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A problem solver who happens to code very well."
      intro="I'm Aman — a Full-Stack AI-Powered Developer with 5+ years of experience building digital products that move real business metrics. I partner with founders and teams to turn ideas into shipped, scalable software."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left: pillars */}
        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-card p-5 hover:-translate-y-1 transition-transform"
            >
              <div className="mb-3 inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-500 dark:text-brand-300">
                <p.icon size={18} />
              </div>
              <h3 className="font-display font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Right: experience + industries */}
        <div className="space-y-6">
          <div className="glass-card p-6 sm:p-8">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold gradient-text">5+</span>
              <div>
                <div className="font-semibold">Years building shipped software</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">Across startups, agencies, and enterprises.</div>
              </div>
            </div>
            <p className="mt-5 text-zinc-700 dark:text-zinc-300 leading-relaxed">
              My work blends modern frontend craft, solid backend systems, and pragmatic AI
              integrations. I care about the details that compound — accessibility, performance,
              clean APIs, and conversion. The result: products that feel premium and perform.
            </p>
          </div>

          <div className="glass-card p-6 sm:p-8">
            <h3 className="font-display font-semibold">Industries I’ve shipped for</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Real exposure to domain-specific compliance, scale, and UX patterns.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {industries.map((i) => (
                <span key={i} className="chip">{i}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
