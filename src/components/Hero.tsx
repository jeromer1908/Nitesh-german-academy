import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, ArrowRight, X } from 'lucide-react';
import { HERO_SLIDES, HERO_IMAGES, HERO_IMAGE_ALTS } from '@/lib/content';
import { whatsappLink } from '@/lib/whatsapp';

const SLIDE_DURATION = 5500;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', course: 'A1', message: '' });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Nitesh!%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email || 'N/A'}%0A*Phone:* ${formData.phone}%0A*Course Interested:* ${formData.course}%0A*Message:* ${formData.message || 'N/A'}`;
    window.open(`https://wa.me/919211038916?text=${text}`, '_blank');
    setIsFormOpen(false);
    setFormData({ name: '', email: '', phone: '', course: 'A1', message: '' });
  };

  const next = useCallback(() => {
    setActive((p) => (p + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActive((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const goTo = useCallback((i: number) => {
    setActive(i);
  }, []);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(next, SLIDE_DURATION);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, paused, next]);

  // GSAP: Ken Burns zoom on active image, crossfade between slides
  useEffect(() => {
    imgRefs.current.forEach((img, i) => {
      if (!img) return;
      if (i === active) {
        gsap.killTweensOf(img);
        gsap.fromTo(
          img,
          { scale: 1.05, opacity: 0 },
          { scale: 1.18, opacity: 1, duration: SLIDE_DURATION / 1000 + 1, ease: 'power1.inOut' }
        );
      }
    });

    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      gsap.killTweensOf(slide);
      if (i === active) {
        gsap.fromTo(
          slide,
          { opacity: 0 },
          { opacity: 1, duration: 1.2, ease: 'power2.out' }
        );
      } else {
        gsap.to(slide, { opacity: 0, duration: 1.2, ease: 'power2.in' });
      }
    });
  }, [active]);

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      const offset = y * 0.4;
      imgRefs.current.forEach((img) => {
        if (img) img.style.transform = `translateY(${offset}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const slide = HERO_SLIDES[active];
  const isWhatsAppCta = slide.secondaryHref.startsWith('https://wa.me');

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-ink-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {HERO_IMAGES.map((src, i) => (
        <div
          key={i}
          ref={(el) => { slideRefs.current[i] = el; }}
          className="absolute inset-0"
          style={{ opacity: i === 0 ? 1 : 0, zIndex: i === active ? 10 : 1 }}
          aria-hidden={i !== active}
        >
          <img
            ref={(el) => { imgRefs.current[i] = el; }}
            src={src}
            alt={HERO_IMAGE_ALTS[i]}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
            style={{ scale: 1 }}
            loading={i === 0 ? 'eager' : 'lazy'}
            {...(i === 0 ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
            decoding={i === 0 ? 'sync' : 'async'}
            width={1920}
            height={1280}
          />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/60 to-ink-900/95 z-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/40 to-transparent z-20" />
      <div className="absolute inset-0 bg-grid opacity-40 z-20" />

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink-900 to-transparent z-30 pointer-events-none" />

      {/* German flag accent bar (top) */}
      <div className="absolute top-0 left-0 right-0 h-1 flag-bar z-30" />

      {/* Gold decorative lines */}
      <div className="absolute left-8 top-1/4 w-px h-24 bg-gradient-to-b from-german-gold/60 to-transparent z-30 hidden md:block" />
      <div className="absolute right-8 bottom-1/3 w-px h-24 bg-gradient-to-t from-german-red/60 to-transparent z-30 hidden md:block" />
      <div className="absolute left-12 bottom-1/4 w-2 h-2 rounded-full bg-german-gold z-30 hidden md:block animate-float" />
      <div className="absolute right-16 top-1/3 w-2 h-2 rounded-full bg-german-red z-30 hidden md:block" />

      {/* Content */}
      <div className="relative z-40 h-full flex items-center">
        <div className="mx-auto max-w-7xl w-full px-5 sm:px-8">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 mb-6">
                  <span className="h-px w-8 bg-german-gold" />
                  <span className="text-xs font-bold tracking-[0.25em] text-german-gold uppercase">
                    {slide.badge}
                  </span>
                </div>

                {/* Exactly one heading is mounted at a time, so the page always has a single H1 */}
                {active === 0 ? (
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.08] text-cream">
                    Learn German <span className="text-gradient-gold">Online</span> With Confidence
                  </h1>
                ) : (
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.08] text-cream">
                    {slide.h1.includes('First') ? (
                      <>
                        From Your First <span className="text-gradient-gold">German Word</span> to Confident Conversation
                      </>
                    ) : (
                      <>
                        Learn German for <span className="text-gradient-gold">Study, Work</span> & Career
                      </>
                    )}
                  </h1>
                )}

                <p className="mt-6 text-base sm:text-lg text-cream/75 max-w-2xl leading-relaxed">
                  {slide.text}
                </p>

                {/* CTAs */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="btn-shine group inline-flex items-center justify-center gap-2 rounded-xl bg-german-gold px-7 py-4 text-sm font-bold text-ink-900 shadow-xl shadow-german-gold/20 hover:shadow-german-gold/40 transition-all duration-300 hover:scale-[1.03]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight size={18} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <a
                    href={slide.secondaryHref}
                    target={isWhatsAppCta ? '_blank' : undefined}
                    rel={isWhatsAppCta ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-cream/25 bg-ink-900/40 backdrop-blur-sm px-7 py-4 text-sm font-bold text-cream hover:border-german-gold/60 hover:bg-ink-900/60 transition-all duration-300"
                  >
                    {slide.secondaryLabel}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 left-0 right-0 z-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          {/* Slide counter */}
          <div className="flex items-center gap-2 text-cream/70">
            <span className="text-2xl font-extrabold text-german-gold tabular-nums">
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className="text-sm font-medium">/ {String(HERO_SLIDES.length).padStart(2, '0')}</span>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === active
                    ? 'w-10 bg-german-gold'
                    : 'w-4 bg-cream/30 hover:bg-cream/50'
                }`}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:border-german-gold/60 hover:text-german-gold transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:border-german-gold/60 hover:text-german-gold transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 hidden lg:block">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-cream/40"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-german-gold/50 to-transparent" />
        </motion.div>
      </div>
      {/* Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-ink-900/90 backdrop-blur-md"
            onClick={() => setIsFormOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-ink-800 rounded-2xl border border-cream/10 p-6 sm:p-8 shadow-2xl"
            >
              <button
                onClick={() => setIsFormOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-cream/5 text-cream/70 hover:text-cream hover:bg-cream/10 transition-colors"
              >
                <X size={20} />
              </button>
              
              <h3 className="text-2xl font-bold text-cream mb-2">Book Your Free Demo</h3>
              <p className="text-sm text-cream/60 mb-6">Leave your details and we will get back to you shortly.</p>
              
              <form onSubmit={handleWhatsAppSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-cream/70">Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      className="w-full bg-ink-900 border border-cream/10 rounded-lg px-4 py-2.5 text-sm text-cream focus:border-german-gold/50 focus:outline-none transition-colors" 
                      placeholder="Your Name" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-cream/70">Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                      className="w-full bg-ink-900 border border-cream/10 rounded-lg px-4 py-2.5 text-sm text-cream focus:border-german-gold/50 focus:outline-none transition-colors" 
                      placeholder="your@email.com" 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-cream/70">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                      className="w-full bg-ink-900 border border-cream/10 rounded-lg px-4 py-2.5 text-sm text-cream focus:border-german-gold/50 focus:outline-none transition-colors" 
                      placeholder="+91 00000 00000" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-cream/70">Course</label>
                    <select
                      value={formData.course}
                      onChange={e => setFormData(p => ({ ...p, course: e.target.value }))}
                      className="w-full bg-ink-900 border border-cream/10 rounded-lg px-4 py-2.5 text-sm text-cream focus:border-german-gold/50 focus:outline-none transition-colors appearance-none"
                    >
                      <option value="A1">A1 Beginner</option>
                      <option value="A2">A2 Elementary</option>
                      <option value="B1">B1 Intermediate</option>
                      <option value="B2">B2 Upper Intermediate</option>
                      <option value="Not Sure">Not Sure</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-cream/70">Message</label>
                  <textarea 
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    className="w-full bg-ink-900 border border-cream/10 rounded-lg px-4 py-2.5 text-sm text-cream focus:border-german-gold/50 focus:outline-none transition-colors resize-none h-24" 
                    placeholder="Tell us about your learning goals..." 
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-german-gold hover:bg-german-gold/90 text-ink-900 font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors mt-2 shadow-lg shadow-german-gold/20"
                >
                  Send to WhatsApp
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
