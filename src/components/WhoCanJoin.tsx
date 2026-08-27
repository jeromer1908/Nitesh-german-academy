import { Sprout, User, BriefcaseBusiness, FileCheck, Rocket } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';

const CARDS = [
  { icon: Sprout, title: 'Beginners', desc: 'Start from A1 with no previous German knowledge.' },
  { icon: User, title: 'Students', desc: 'Learn German for education and future opportunities.' },
  { icon: BriefcaseBusiness, title: 'Working Professionals', desc: 'Develop German skills for international career goals.' },
  { icon: FileCheck, title: 'Exam Aspirants', desc: 'Prepare systematically for German language examinations.' },
  { icon: Rocket, title: 'Career-Focused Learners', desc: 'Build language confidence for interviews, employment, and professional growth.' },
];

export default function WhoCanJoin() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-800 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                Who Can Join
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              German Classes for <span className="text-gradient-gold">Different Goals</span>
            </h2>
          </Reveal>
        </div>

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5" stagger={0.1}>
          {CARDS.map((card) => (
            <StaggerItem key={card.title} variants={fadeUp}>
              <div className="group h-full rounded-2xl bg-ink-700/50 border border-cream/8 p-6 hover:border-german-gold/30 hover:bg-ink-700/70 transition-all duration-400">
                <div className="w-10 h-10 rounded-lg bg-german-gold/10 border border-german-gold/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <card.icon size={18} className="text-german-gold" strokeWidth={2} />
                </div>
                <h3 className="text-base font-bold text-cream mb-2">{card.title}</h3>
                <p className="text-sm text-cream/55 leading-relaxed">{card.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
