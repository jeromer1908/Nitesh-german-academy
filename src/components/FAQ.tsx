import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/anim';
import { FAQS } from '@/lib/content';


export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-ink-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px gold-line opacity-30" />

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                FAQ
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
          </Reveal>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <div
                  className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-german-gold/40 bg-ink-800/80'
                      : 'border-cream/10 bg-ink-800/40 hover:border-cream/20'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                  >
                    <span className={`text-base font-bold transition-colors ${isOpen ? 'text-german-gold' : 'text-cream'}`}>
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        isOpen ? 'bg-german-gold text-ink-900' : 'bg-cream/10 text-cream/60'
                      }`}
                    >
                      <Plus size={18} strokeWidth={2.5} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                      >
                        <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-cream/65 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
