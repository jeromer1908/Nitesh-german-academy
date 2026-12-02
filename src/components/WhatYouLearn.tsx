import { MessageCircle, BookText, Ear, Mic2, PenLine, ClipboardCheck } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';

const SKILLS = [
  { icon: MessageCircle, title: 'Speaking & Conversation', desc: 'Practice German through useful conversations and real-life situations.' },
  { icon: BookText, title: 'Grammar Made Simple', desc: 'Understand German grammar step by step.' },
  { icon: Ear, title: 'Listening Skills', desc: 'Improve your ability to understand spoken German.' },
  { icon: Mic2, title: 'Pronunciation & Vocabulary', desc: 'Develop clearer pronunciation and useful vocabulary.' },
  { icon: PenLine, title: 'Reading & Writing', desc: 'Improve your ability to understand and express yourself in written German.' },
  { icon: ClipboardCheck, title: 'Exam-Focused Preparation', desc: 'Practise important skills through structured exam-oriented learning.' },
];

export default function WhatYouLearn() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-800 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div aria-hidden="true" className="ambient-gold pointer-events-none absolute -top-40 -right-24 h-[420px] w-[620px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                What You Will Learn
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              Build Complete <span className="text-gradient-gold">German Language Skills</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-cream/65 leading-relaxed">
              Go beyond memorising vocabulary. Build the practical skills you need to understand and communicate in German.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill) => (
            <StaggerItem key={skill.title} variants={fadeUp}>
              <div className="card-lift group h-full rounded-2xl bg-ink-700/50 border border-cream/10 p-7 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-lg bg-german-gold/10 border border-german-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <skill.icon size={20} className="text-german-gold" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-cream mb-1.5">{skill.title}</h3>
                    <p className="text-sm text-cream/55 leading-relaxed">{skill.desc}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
