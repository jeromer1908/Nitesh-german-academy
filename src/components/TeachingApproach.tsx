import { Target, Users, HeartHandshake } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';

const FEATURES = [
  { icon: Target, title: 'Practical Learning', desc: 'Learn German you can use in everyday conversations.' },
  { icon: Users, title: 'Interactive Practice', desc: 'Build confidence through speaking and active participation.' },
  { icon: HeartHandshake, title: 'Personal Guidance', desc: 'Receive focused support and feedback throughout your learning journey.' },
];

export default function TeachingApproach() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-900 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-german-gold" />
                <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                  Teaching Approach
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
                German Learning That Goes <span className="text-gradient-gold">Beyond the Textbook</span>
              </h2>
            </Reveal>
            <div className="mt-6 space-y-4 text-cream/70 leading-relaxed">
              <Reveal delay={0.15}>
                <p>Learning a language becomes easier when you can actually use it.</p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  The training combines structured lessons, practical speaking practice, grammar guidance, vocabulary building, pronunciation exercises, and real-world examples to help learners become more comfortable using German.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right feature blocks */}
          <StaggerGroup className="space-y-5" stagger={0.15}>
            {FEATURES.map((f) => (
              <StaggerItem
                key={f.title}
                variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
              >
                <div className="group flex items-start gap-5 rounded-2xl bg-ink-800/60 border border-cream/8 p-6 hover:border-german-gold/30 hover:bg-ink-800 transition-all duration-400">
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-german-gold/20 to-german-red/20 border border-german-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <f.icon size={24} className="text-german-gold" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-cream mb-1">{f.title}</h3>
                    <p className="text-sm text-cream/60 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Animated flag-inspired gradient line */}
        <Reveal delay={0.3}>
          <div className="mt-20 h-1 rounded-full overflow-hidden">
            <div className="h-full flag-bar" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
