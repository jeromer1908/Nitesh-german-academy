import { GraduationCap, Briefcase, MessagesSquare, Globe2 } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';

const CARDS = [
  { icon: GraduationCap, title: 'Study Abroad', desc: 'Build German skills for academic opportunities.' },
  { icon: Briefcase, title: 'Career Opportunities', desc: 'Improve communication for German-speaking workplaces.' },
  { icon: MessagesSquare, title: 'Interviews & Communication', desc: 'Develop confidence for professional conversations.' },
  { icon: Globe2, title: 'Personal Growth', desc: 'Learn an international language and expand your communication skills.' },
];

export default function WhyLearnGerman() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px gold-line opacity-30" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                Why Learn German
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              Why Learn <span className="text-gradient-gold">German?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-cream/65 leading-relaxed">
              German can open doors to opportunities in education, employment, international careers, and professional growth.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.15}>
          {CARDS.map((card) => (
            <StaggerItem key={card.title} variants={fadeUp}>
              <div className="group h-full rounded-2xl bg-gradient-to-b from-ink-700/60 to-ink-800/40 border border-cream/8 p-7 text-center hover:border-german-gold/40 transition-all duration-400 hover:-translate-y-2">
                <div className="mx-auto w-14 h-14 rounded-full bg-german-gold/10 border border-german-gold/20 flex items-center justify-center mb-5 group-hover:bg-german-gold/20 transition-colors">
                  <card.icon size={24} className="text-german-gold" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-cream mb-2">{card.title}</h3>
                <p className="text-sm text-cream/55 leading-relaxed">{card.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
