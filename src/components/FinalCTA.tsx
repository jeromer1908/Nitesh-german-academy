import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/anim';
import { whatsappLink, DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from '@/lib/whatsapp';

export default function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-ink-900 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-german-red/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-german-gold/8 blur-[120px]" />

      {/* Flag bar accent */}
      <div className="absolute top-0 left-0 right-0 h-1 flag-bar" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-8 bg-german-gold" />
            <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
              Get Started Today
            </span>
            <span className="h-px w-8 bg-german-gold" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-cream">
            Ready to Start Your <span className="text-gradient-gold">German Journey?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 text-base sm:text-lg text-cream/70 leading-relaxed max-w-2xl mx-auto">
            Whether you're starting from A1 or working towards B2, take the next step with structured online German language training focused on practical communication and real-world goals.
          </p>
        </Reveal>

        {/* WhatsApp CTA */}
        <Reveal delay={0.2}>
          <motion.a
            href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="btn-shine group inline-flex items-center justify-center gap-3 mt-10 rounded-2xl bg-gradient-to-r from-german-gold to-german-gold px-8 sm:px-10 py-5 text-base sm:text-lg font-extrabold text-ink-900 shadow-2xl shadow-german-gold/30"
          >
            <MessageCircle size={24} strokeWidth={2.5} />
            Enquire on WhatsApp
          </motion.a>
        </Reveal>

        {/* WhatsApp number */}
        {/* <Reveal delay={0.25}>
          <div className="mt-6 text-2xl font-bold text-cream">
            {WHATSAPP_NUMBER}
          </div>
        </Reveal> */}

        {/* Limited seats note */}
        <Reveal delay={0.3}>
          <p className="mt-4 text-sm text-cream/50">
            Limited seats available — message now to check the next batch.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
