import { ArrowRight, Check } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';
import { COURSES, type Course } from '@/lib/content';
import { whatsappLink } from '@/lib/whatsapp';

const ACCENT_STYLES: Record<Course['accent'], { ring: string; text: string; bg: string; glow: string; border: string; chip: string }> = {
  gold: {
    ring: 'hover:border-german-gold/60',
    text: 'text-german-gold',
    bg: 'bg-german-gold/10',
    glow: 'hover:shadow-german-gold/20',
    border: 'border-german-gold/30',
    chip: 'bg-german-gold text-ink-900',
  },
  red: {
    ring: 'hover:border-german-red/60',
    text: 'text-german-red',
    bg: 'bg-german-red/10',
    glow: 'hover:shadow-german-red/20',
    border: 'border-german-red/30',
    chip: 'bg-german-red text-white',
  },
  neutral: {
    ring: 'hover:border-cream/40',
    text: 'text-cream',
    bg: 'bg-cream/5',
    glow: 'hover:shadow-cream/10',
    border: 'border-cream/15',
    chip: 'bg-cream/15 text-cream',
  },
  'gold-red': {
    ring: 'hover:border-german-gold/60',
    text: 'text-gradient-red-gold',
    bg: 'bg-gradient-to-br from-german-gold/10 to-german-red/10',
    glow: 'hover:shadow-german-gold/20',
    border: 'border-german-gold/30',
    chip: 'bg-gradient-to-r from-german-gold to-german-red text-ink-900',
  },
};

export default function Courses() {
  return (
    <section id="courses" className="relative py-24 sm:py-32 bg-ink-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px gold-line opacity-30" />
      <div aria-hidden="true" className="ambient-gold pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                A1 to B2
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              Online German Courses — <span className="text-gradient-gold">A1 to B2</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-cream/65 leading-relaxed">
              Start from the basics or continue your German journey with structured online courses designed for every learning level.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map((course) => {
            const s = ACCENT_STYLES[course.accent];
            return (
              <StaggerItem key={course.level} variants={fadeUp}>
                <div className={`card-lift group relative h-full overflow-hidden rounded-2xl border ${s.border} bg-gradient-to-b from-ink-700/70 to-ink-800/60 p-7 hover:-translate-y-2 hover:shadow-2xl ${s.ring} ${s.glow}`}>
                  {/* Oversized level watermark */}
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-2 select-none text-[8rem] font-extrabold leading-none text-cream/[0.03] transition-colors duration-500 group-hover:text-german-gold/[0.07]">
                    {course.level}
                  </span>

                  {/* Level badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-xs font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-md ${s.chip}`}>
                      {course.label}
                    </span>
                    <span className={`text-2xl font-extrabold ${s.text}`}>{course.level}</span>
                  </div>

                  <h3 className="text-xl font-bold text-cream mb-3">{course.title}</h3>
                  <p className="text-sm text-cream/60 leading-relaxed mb-6">{course.description}</p>

                  {/* Fee & Duration */}
                  <div className="mb-6 pb-6 border-b border-cream/10">
                    <span className="text-xs text-cream/50 uppercase tracking-wider">Course Fee</span>
                    <div className="flex flex-col mt-1">
                      <div className={`text-3xl font-extrabold ${s.text}`}>{course.fee}</div>
                      <div className="text-sm font-medium text-cream/70 mt-1 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-german-gold opacity-50"></span>
                        {course.duration}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href={whatsappLink(course.ctaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex items-center justify-center gap-2 w-full rounded-lg border border-cream/20 px-4 py-3 text-sm font-bold text-cream hover:border-german-gold hover:bg-german-gold hover:text-ink-900 transition-all duration-300"
                  >
                    {course.ctaLabel}
                    <ArrowRight size={15} strokeWidth={2.5} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Note */}
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-sm text-cream/50 text-center">
            <div className="flex items-center gap-2">
              <Check size={16} className="text-german-gold" />
              All courses include live online sessions, speaking practice, and exam-oriented preparation.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
