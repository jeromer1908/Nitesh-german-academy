import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/anim';

const FAQS = [
  {
    q: 'Are the German classes completely online?',
    a: 'Yes. All German language classes are conducted 100% online. You can join from anywhere with an internet connection — no classroom commute required.',
  },
  {
    q: 'Can I learn German online from A1 level?',
    a: 'Absolutely. The A1 course is designed for complete beginners with no previous German knowledge. You will start with essential vocabulary, basic grammar, and simple conversations.',
  },
  {
    q: 'Do online classes include speaking practice?',
    a: 'Yes. Speaking practice is a core part of every level. You will build confidence through guided conversations and practical German exercises during live online sessions.',
  },
  {
    q: 'Which German levels are available?',
    a: 'Training is available from A1 (Beginner) through A2 (Elementary), B1 (Intermediate), and B2 (Upper Intermediate). Each level follows a structured learning path.',
  },
  {
    q: 'Do you provide German exam preparation?',
    a: 'Yes. Exam-oriented preparation is included, with a focus on Goethe and TELC-style tasks covering speaking, listening, reading, writing, grammar, and vocabulary.',
  },
  {
    q: 'How do I choose the right German course?',
    a: 'If you are new to German, start with A1. If you already have some knowledge, message on WhatsApp to discuss your current level and goals — the right course will be recommended for you.',
  },
  {
    q: 'How can I enquire about the next batch?',
    a: 'Simply message on WhatsApp at 9211038916. You will receive details about upcoming batches, course fees, and schedules directly.',
  },
];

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
