import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle, Sparkles, Star } from 'lucide-react';
import AnimatedBackground from '../ui/AnimatedBackground';
import MagneticButton from '../ui/MagneticButton';
import { SITE, waLink } from '../../lib/config';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] pt-32 pb-20 sm:pt-36">
      <AnimatedBackground />

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex justify-center">
            <span className="eyebrow">
              <Sparkles size={12} /> AI-Powered Development · Delhi, India
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-balance text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            Building{' '}
            <span className="gradient-text">AI-Powered Digital Experiences</span>{' '}
            <span className="block sm:inline">That Drive Growth.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-balance text-base sm:text-lg text-zinc-600 dark:text-zinc-300"
          >
            I help startups, businesses, and brands build scalable web applications,
            AI-powered solutions, and conversion-focused digital experiences.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton href={SITE.calendlyUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <Calendar size={16} /> Book a Discovery Call
            </MagneticButton>
            <MagneticButton href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp">
              <MessageCircle size={16} /> Chat on WhatsApp
            </MagneticButton>
            <MagneticButton href="#work" className="btn-ghost">
              View My Work <ArrowRight size={16} />
            </MagneticButton>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-500 dark:text-zinc-400"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70"/>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"/>
              </span>
              {SITE.availability}
            </div>
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400"/>
              ))}
              <span className="ml-1">Trusted across 5+ industries</span>
            </div>
            <div className="hidden md:block">{SITE.yearsExperience} years · Enterprise & startup</div>
          </motion.div>
        </div>

        {/* Floating "AI workspace" card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="glass-card ring-spot overflow-hidden rounded-3xl">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-zinc-200/60 dark:border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">aman.dev — AI workspace</div>
              <div className="text-xs text-zinc-400">⌘K</div>
            </div>

            <div className="grid gap-4 p-5 md:grid-cols-3">
              {/* Chat */}
              <div className="md:col-span-2 rounded-2xl border border-zinc-200/60 dark:border-white/10 p-4">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">AI Assistant</div>
                <div className="mt-2 space-y-3 text-sm">
                  <Bubble side="user">Can you build me an AI resume analyzer with ATS scoring?</Bubble>
                  <Bubble side="ai" typing>
                    Absolutely. Let’s scope features, model choice, and a 4-week MVP plan…
                  </Bubble>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
                <Stat label="Years" value="5+" />
                <Stat label="Projects" value="40+" />
                <Stat label="Industries" value="5+" />
                <Stat label="Avg. CWV" value="95+" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Bubble({ side, children, typing }) {
  const isUser = side === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
          isUser
            ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white'
            : 'bg-zinc-100/80 dark:bg-white/5 text-zinc-800 dark:text-zinc-100'
        }`}
      >
        {children}
        {typing && (
          <span className="ml-1 inline-flex gap-1 align-middle">
            <Dot delay={0} /><Dot delay={0.15} /><Dot delay={0.3} />
          </span>
        )}
      </div>
    </div>
  );
}

function Dot({ delay = 0 }) {
  return (
    <motion.span
      className="h-1.5 w-1.5 rounded-full bg-current opacity-60"
      animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
      transition={{ duration: 1, repeat: Infinity, delay }}
    />
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-zinc-200/60 dark:border-white/10 px-4 py-3">
      <div className="text-2xl font-display font-bold gradient-text">{value}</div>
      <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</div>
    </div>
  );
}
