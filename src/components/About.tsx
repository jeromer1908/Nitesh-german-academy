import { motion } from 'framer-motion';
import { Reveal } from '@/components/anim';
import { ABOUT_IMAGE, ABOUT_IMAGE_ALT } from '@/lib/content';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-ink-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px gold-line opacity-30" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <Reveal variants={{ hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}>
            <div className="relative">
              {/* Gold frame */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-german-gold/50 rounded-tl-xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-german-red/50 rounded-br-xl" />

              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={ABOUT_IMAGE}
                  alt={ABOUT_IMAGE_ALT}
                  className="w-full h-[460px] sm:h-[560px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 left-6 sm:left-10 glass rounded-xl px-5 py-4"
              >
                <div className="text-3xl font-extrabold text-german-gold">A1—B2</div>
                <div className="text-xs font-medium text-cream/60 uppercase tracking-wider">All Levels</div>
              </motion.div>
            </div>
          </Reveal>

          {/* Content */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-german-gold" />
                <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                  Meet The Founder
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
                Learn German the <span className="text-gradient-gold">Practical Way</span>
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4 text-cream/70 leading-relaxed">
              <Reveal delay={0.15}>
                <p>
                  I'm <span className="text-cream font-semibold">Nitesh Saxena</span>, a dedicated German trainer focused on making German learning simple, practical, and career-oriented.

                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  As a German Language Trainer, I help students improve their speaking, grammar, listening, and exam preparation skills from A1 to B2 level with structured guidance and real-world practice.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p>
                 I help learners master the German language for study, work, interviews, and career growth opportunities abroad.
My mission is to make German easier, faster, and more engaging for every students</p>
              </Reveal>
            </div>

            {/* Highlighted statement */}
            <Reveal delay={0.3}>
              <div className="mt-8 relative pl-6 border-l-2 border-german-gold">
                <p className="text-lg font-bold text-cream italic">
                  Learn German. Speak with confidence. Prepare for your next opportunity.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
