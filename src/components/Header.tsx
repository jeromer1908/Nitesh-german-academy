import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import logoImg from '@/assets/Logo.png';
import { NAV_ITEMS } from '@/lib/nav';
import { whatsappLink, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ink-900/90 backdrop-blur-xl border-b border-german-gold/15 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center py-0.5">
            <img
              src={logoImg}
              alt="Nitesh Saxena - German Language Trainer"
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-12 sm:h-16 lg:h-20' : 'h-14 sm:h-20 lg:h-24'
              }`}
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeId === item.href.slice(1) ? 'true' : undefined}
                className={`relative text-sm font-medium hover:text-german-gold transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-german-gold after:transition-all after:duration-300 hover:after:w-full ${
                  activeId === item.href.slice(1) ? 'text-german-gold after:w-full' : 'text-cream/75 after:w-0'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA + burger */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine hidden sm:inline-flex items-center gap-2 rounded-lg bg-german-red px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-german-red/20 hover:bg-german-red/90 hover:shadow-german-red/40 transition-all duration-300 hover:scale-[1.03]"
            >
              <MessageCircle size={16} strokeWidth={2.5} />
              Start Learning
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-german-gold/20 text-cream hover:border-german-gold/50 transition-colors"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink-900/95 backdrop-blur-xl"
              onClick={closeMenu}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-ink-800 border-l border-german-gold/15 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-cream/10">
                <img
                  src={logoImg}
                  alt="Nitesh Saxena - German Language Trainer"
                  className="h-12 sm:h-16 w-auto object-contain"
                />
                <button
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-german-gold/20 text-cream"
                >
                  <X size={22} />
                </button>
              </div>
              <div className="flex flex-col p-6 gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className="py-3.5 text-lg font-semibold text-cream/80 hover:text-german-gold border-b border-cream/5 transition-colors"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto p-6">
                <a
                  href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-lg bg-german-red px-5 py-3.5 font-bold text-white shadow-lg shadow-german-red/30"
                >
                  <MessageCircle size={18} strokeWidth={2.5} />
                  Start Learning
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
