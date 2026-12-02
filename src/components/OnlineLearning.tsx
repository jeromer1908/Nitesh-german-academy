import { Wifi, MessageSquareText, GraduationCap, MapPin } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';

const CARDS = [
  {
    icon: Wifi,
    title: 'Live Online Classes',
    desc: 'Learn directly with the trainer through interactive online lessons.',
  },
  {
    icon: MessageSquareText,
    title: 'Speaking Practice',
    desc: 'Build confidence through guided conversations and practical German exercises.',
  },
  {
    icon: GraduationCap,
    title: 'Structured Learning',
    desc: 'Follow a clear learning path from A1 to B2.',
  },
  {
    icon: MapPin,
    title: 'Learn From Anywhere',
    desc: 'Join your German classes from home, work, or anywhere with an internet connection.',
  },
];

export default function OnlineLearning() {
  return (
    <section id="learning" className="relative py-24 sm:py-32 bg-ink-800 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div aria-hidden="true" className="ambient-red pointer-events-none absolute -bottom-48 -left-24 h-[420px] w-[620px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                100% Online
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              Learn German From <span className="text-gradient-gold">Anywhere</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-cream/65 leading-relaxed">
              No classroom commute. No complicated learning process. Join live online German classes from wherever you are.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARDS.map((card) => (
            <StaggerItem key={card.title} variants={fadeUp}>
              <div className="card-lift group h-full rounded-2xl glass p-7 hover:-translate-y-1.5">
                <div className="w-12 h-12 rounded-xl bg-german-gold/10 border border-german-gold/20 flex items-center justify-center mb-5 group-hover:bg-german-gold/20 transition-colors">
                  <card.icon size={22} className="text-german-gold" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-cream mb-2">{card.title}</h3>
                <p className="text-sm text-cream/60 leading-relaxed">{card.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
