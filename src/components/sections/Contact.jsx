import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, MessageCircle, Calendar, FileText, Briefcase, Github, Linkedin, Instagram, Send, ArrowUpRight } from 'lucide-react';
import Section from '../ui/Section';
import { SITE, waLink } from '../../lib/config';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', budget: 'Discovery', message: '' });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // Compose a WhatsApp-friendly message — the most reliable conversion path
    const msg = `Hi Aman!%0A%0AName: ${form.name}%0AEmail: ${form.email}%0ABudget: ${form.budget}%0A%0A${form.message}`;
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${msg}`, '_blank');
    setSent(true);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s build something amazing together."
      intro="Tell me about your project. I read every message and reply within 24 hours."
    >
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden p-6 sm:p-8 lg:col-span-3"
        >
          {/* Subtle glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />

          <form onSubmit={onSubmit} className="relative grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name" required>
                <input
                  required
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Jane Doe"
                  className="input"
                />
              </Field>
              <Field label="Email" required>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="jane@company.com"
                  className="input"
                />
              </Field>
            </div>

            <Field label="Project type">
              <select value={form.budget} onChange={update('budget')} className="input">
                <option>Discovery</option>
                <option>AI-Powered Web App</option>
                <option>Business Website</option>
                <option>E-commerce</option>
                <option>SEO & Lead Gen</option>
                <option>AI Chatbot / Automation</option>
                <option>Custom Solution</option>
              </select>
            </Field>

            <Field label="Tell me about your project" required>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update('message')}
                placeholder="Goals, timeline, current stack, anything that helps me prepare…"
                className="input resize-none"
              />
            </Field>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button type="submit" className="btn-primary">
                <Send size={16} /> {sent ? 'Opened WhatsApp ✓' : 'Send via WhatsApp'}
              </button>
              <a href={`mailto:${SITE.email}?subject=Project%20Inquiry`} className="btn-ghost">
                <Mail size={16} /> Email instead
              </a>
            </div>

            <p className="pt-2 text-xs text-zinc-500 dark:text-zinc-400">
              By submitting, your details open in WhatsApp — no data is stored on this site.
            </p>
          </form>
        </motion.div>

        {/* Quick actions + socials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 space-y-5"
        >
          <div className="glass-card p-6">
            <h3 className="font-display text-lg font-semibold">Fast tracks</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Pick the path that fits your need.
            </p>
            <div className="mt-4 grid gap-3">
              <Action href={SITE.calendlyUrl} icon={Calendar} title="Book a Call" sub="30-min discovery, free" />
              <Action href={waLink('Hi Aman, I’d like a project quote.')} icon={FileText} title="Request a Project Quote" sub="Scope + estimate in 48h" />
              <Action href={waLink('Hi Aman, I’d like to hire you.')} icon={Briefcase} title="Hire Me" sub="Freelance · Agency · FT" />
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-display text-lg font-semibold">Reach me directly</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Social href={waLink()}  icon={MessageCircle} label="WhatsApp" />
              <Social href={`mailto:${SITE.email}`} icon={Mail} label="Email" />
              <Social href={SITE.socials.linkedin}  icon={Linkedin} label="LinkedIn" />
              <Social href={SITE.socials.github}    icon={Github} label="GitHub" />
              <Social href={SITE.socials.instagram} icon={Instagram} label="Instagram" />
            </div>
            <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
              <span className="font-semibold">{SITE.availability}</span> — replies within 24 hours.
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.85rem;
          border: 1px solid rgba(15,23,42,.10);
          background: rgba(255,255,255,.7);
          padding: 0.75rem 0.9rem;
          font-size: 0.9rem;
          transition: border-color .2s, box-shadow .2s, transform .2s;
          outline: none;
        }
        .dark .input { border-color: rgba(255,255,255,.10); background: rgba(255,255,255,.04); color: #f4f4f5; }
        .input::placeholder { color: rgba(120,120,130,.7); }
        .input:focus {
          border-color: rgba(91,128,255,.55);
          box-shadow: 0 0 0 4px rgba(91,128,255,.15);
        }
      `}</style>
    </Section>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {label}{required && <span className="text-brand-500"> *</span>}
      </span>
      {children}
    </label>
  );
}

function Action({ href, icon: Icon, title, sub }) {
  return (
    <a
      href={href}
      target="_blank" rel="noreferrer"
      className="group flex items-center justify-between rounded-xl border border-zinc-200/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] px-4 py-3 hover:border-brand-500/40 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-white">
          <Icon size={16} />
        </span>
        <div className="leading-tight">
          <div className="text-sm font-semibold">{title}</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">{sub}</div>
        </div>
      </div>
      <ArrowUpRight size={16} className="text-zinc-400 group-hover:text-brand-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
    </a>
  );
}

function Social({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank" rel="noreferrer"
      className="flex items-center gap-2.5 rounded-xl border border-zinc-200/60 dark:border-white/10 px-3 py-2.5 text-sm hover:border-brand-500/40 hover:-translate-y-0.5 transition-all"
    >
      <Icon size={16} className="text-brand-500" /> {label}
    </a>
  );
}
