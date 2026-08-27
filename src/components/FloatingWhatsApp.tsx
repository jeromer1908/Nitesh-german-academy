import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { whatsappLink, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-50 flex items-end gap-3"
          onMouseEnter={() => setTooltip(true)}
          onMouseLeave={() => setTooltip(false)}
        >
          {/* Tooltip / label */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="hidden sm:block mb-1 rounded-xl bg-ink-800 border border-german-gold/30 px-4 py-2.5 shadow-xl"
              >
                <div className="text-sm font-bold text-cream">Chat on WhatsApp</div>
                <div className="text-xs text-cream/50">Quick replies · Mon–Sat</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-german-gold to-german-gold shadow-2xl shadow-german-gold/40 hover:scale-110 transition-transform duration-300"
          >
            {/* Pulsing ring */}
            <span className="absolute inset-0 rounded-full bg-german-gold/40 animate-ping" style={{ animationDuration: '2.5s' }} />
            <MessageCircle size={26} className="relative text-ink-900" strokeWidth={2.5} fill="currentColor" />
          </a>

          {/* Close (dismiss) — mobile only */}
          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss"
            className="sm:hidden absolute -top-1 -left-1 w-5 h-5 rounded-full bg-ink-700 border border-cream/20 flex items-center justify-center text-cream/60"
          >
            <X size={12} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
