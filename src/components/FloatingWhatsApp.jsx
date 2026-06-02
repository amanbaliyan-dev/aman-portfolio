import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { waLink } from '../lib/config';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 18 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full text-white shadow-[0_10px_40px_-10px_rgba(34,197,94,.7)]"
      style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)' }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40" />
      <MessageCircle size={22} className="relative" />
    </motion.a>
  );
}
