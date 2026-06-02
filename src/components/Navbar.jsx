import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, MessageCircle } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { SITE, waLink } from '../lib/config';

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#blog', label: 'Insights' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-transparent">
        <div
          className="h-full origin-left"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg,#3a5cff,#7c3aed,#22d3ee)',
          }}
        />
      </div>

      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-3 z-50 transition-all`}
      >
        <div className="container-x">
          <div className={`flex items-center justify-between gap-4 rounded-2xl border px-3 py-2.5 sm:px-4 transition-all duration-300 ${
            scrolled
              ? 'border-zinc-200/70 bg-white/80 dark:border-white/10 dark:bg-ink-900/70 backdrop-blur-xl shadow-card'
              : 'border-transparent bg-transparent'
          }`}>
            {/* Logo */}
            <a href="#top" className="group flex items-center gap-2">
              <img
                src="/images/aman_logo.png"
                alt="Aman Logo"
                className="h-9 w-9 rounded-xl object-cover border border-zinc-200/40 dark:border-white/10 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="hidden sm:block leading-tight">
                <div className="font-display font-bold">{SITE.name}</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  AI · Full-Stack
                </div>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="rounded-full px-3 py-2 text-sm text-zinc-600 dark:text-zinc-300 hover:text-ink-900 dark:hover:text-white hover:bg-zinc-100/80 dark:hover:bg-white/5 transition-colors"
                >
                  {n.label}
                </a>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:scale-105 transition-transform"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex btn-whatsapp px-4 py-2 text-xs"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
              <button
                className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-zinc-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="lg:hidden mt-2 rounded-2xl glass p-3"
              >
                <div className="grid gap-1">
                  {NAV.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-zinc-100/80 dark:hover:bg-white/5"
                    >
                      {n.label}
                    </a>
                  ))}
                  <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp mt-2">
                    <MessageCircle size={14} /> Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
