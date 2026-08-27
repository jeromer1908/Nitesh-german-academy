import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Quote, X } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, fadeUp } from '@/components/anim';
import t1Video from '@/assets/testimonial1.mp4';
import t2Video from '@/assets/testimonial2.mp4';
import t3Video from '@/assets/testimonial3.mp4';

type Testimonial = {
  name: string;
  level: string;
  role: string;
  quote: string;
  videoUrl: string;
  poster: string;
  posterAlt: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Shanwa Salam',
    level: 'Completed A2',
    role: 'Student',
    quote:
      'Nitesh sir made German so approachable. I started with zero knowledge and within months I could hold basic conversations. The online classes were interactive and never felt distant.',
    videoUrl: t1Video,
    poster:
      'https://images.pexels.com/photos/3807770/pexels-photo-3807770.jpeg?auto=compress&cs=tinysrgb&w=800',
    posterAlt:
      'Portrait of a happy woman with glasses, German language student testimonial',
  },
  {
    name: 'Devanjali Singh',
    level: 'Completed B1',
    role: 'Exam Aspirant',
    quote:
      'The structured approach from A1 to B1 gave me real confidence. The speaking practice sessions were the most helpful — I can now communicate comfortably in German at my workplace.',
    videoUrl: t2Video,
    poster:
      'https://images.pexels.com/photos/9301461/pexels-photo-9301461.jpeg?auto=compress&cs=tinysrgb&w=800',
    posterAlt:
      'Portrait of a cheerful young man, German language student testimonial',
  },
  {
    name: 'Sanket Kumar Pandey',
    level: 'Completed A1',
    role: 'Exam Aspirant',
    quote:
      'I was nervous about learning a new language online, but the classes were so well organised. Grammar was explained simply, and the pronunciation practice made a huge difference.',
    videoUrl: t3Video,
    poster:
      'https://images.pexels.com/photos/11563145/pexels-photo-11563145.jpeg?auto=compress&cs=tinysrgb&w=800',
    posterAlt:
      'Portrait of a smiling professional woman, German language student testimonial',
  },
];

function VideoCard({
  testimonial,
  onPlay,
  index,
}: {
  testimonial: Testimonial;
  onPlay: () => void;
  index: number;
}) {
  return (
    <StaggerItem variants={fadeUp}>
      <div className="group relative rounded-2xl overflow-hidden bg-ink-700/50 border border-cream/8 hover:border-german-gold/30 transition-all duration-400 hover:-translate-y-1.5">
        {/* Video poster */}
        <div className="relative aspect-[9/16] overflow-hidden cursor-pointer" onClick={onPlay}>
          <video
            src={testimonial.videoUrl}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            preload="metadata"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 rounded-full bg-german-gold/90 flex items-center justify-center shadow-2xl shadow-german-gold/30 group-hover:bg-german-gold transition-colors"
            >
              <Play
                size={26}
                className="text-ink-900 ml-1"
                strokeWidth={2.5}
                fill="currentColor"
              />
            </motion.div>
          </div>


        </div>
      </div>
    </StaggerItem>
  );
}

export default function Testimonials() {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const closeModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setActiveVideo(null);
  };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-ink-800 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-german-gold/6 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-german-gold" />
              <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                Student Stories
              </span>
              <span className="h-px w-8 bg-german-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-cream">
              Hear From <span className="text-gradient-gold">Our Students</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-cream/65 leading-relaxed">
              Real experiences from learners who built their German skills through structured online training.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.15}>
          {TESTIMONIALS.map((testimonial, i) => (
            <VideoCard
              key={testimonial.name}
              testimonial={testimonial}
              index={i}
              onPlay={() => setActiveVideo(testimonial)}
            />
          ))}
        </StaggerGroup>
      </div>

      {/* Video modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            onClick={closeModal}
          >
            <div className="absolute inset-0 bg-ink-900/95 backdrop-blur-md" />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[400px] mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                aria-label="Close video"
                className="absolute -top-12 right-0 w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:border-german-gold/60 hover:text-german-gold transition-all"
              >
                <X size={20} />
              </button>

              <div className="rounded-2xl overflow-hidden border border-german-gold/20 bg-ink-900 shadow-2xl">
                <video
                  ref={videoRef}
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full aspect-[9/16] object-cover"
                />
                <div className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-german-gold/30 to-german-red/30 border border-german-gold/20 flex items-center justify-center text-base font-bold text-german-gold">
                    {activeVideo.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-base font-bold text-cream">{activeVideo.name}</div>
                    <div className="text-sm text-cream/50">
                      {activeVideo.role} · {activeVideo.level}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
