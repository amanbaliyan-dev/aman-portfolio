import { Github, Linkedin, Instagram, Mail, MessageCircle, ArrowUp } from 'lucide-react';
import { SITE, waLink } from '../lib/config';

export default function Footer() {
  return (
    <footer className="relative border-t border-zinc-200/60 dark:border-white/10 py-12">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl text-white font-bold"
                    style={{ background: 'linear-gradient(135deg,#3a5cff,#7c3aed)' }}>
                A
              </span>
              <div className="leading-tight">
                <div className="font-display font-bold">{SITE.name}</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  AI · Full-Stack
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
              Building AI-powered digital experiences that drive growth — from {SITE.location}, for clients worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Explore</h4>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {[
                ['About', '#about'], ['Skills', '#skills'], ['Work', '#work'],
                ['Services', '#services'], ['Process', '#process'], ['Insights', '#blog'],
                ['Contact', '#contact'],
              ].map(([l, h]) => (
                <li key={h}><a href={h} className="hover:text-ink-900 dark:hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Connect</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={waLink()} target="_blank" rel="noreferrer" className="chip"><MessageCircle size={12}/> WhatsApp</a>
              <a href={`mailto:${SITE.email}`} className="chip"><Mail size={12}/> Email</a>
              <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" className="chip"><Linkedin size={12}/> LinkedIn</a>
              <a href={SITE.socials.github} target="_blank" rel="noreferrer" className="chip"><Github size={12}/> GitHub</a>
              <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="chip"><Instagram size={12}/> Instagram</a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/60 dark:border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} {SITE.fullName}. Crafted with React, Tailwind & Framer Motion.
          </div>
          <a href="#top" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-300 hover:gap-2 transition-all">
            Back to top <ArrowUp size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
