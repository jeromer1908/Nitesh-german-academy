import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import OnlineLearning from '@/components/OnlineLearning';
import Courses from '@/components/Courses';
import WhatYouLearn from '@/components/WhatYouLearn';
import TeachingApproach from '@/components/TeachingApproach';
import Testimonials from '@/components/Testimonials';
import WhyLearnGerman from '@/components/WhyLearnGerman';
import WhoCanJoin from '@/components/WhoCanJoin';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-ink-900 text-cream">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <OnlineLearning />
        <Courses />
        <WhatYouLearn />
        <TeachingApproach />
        <Testimonials />
        <WhyLearnGerman />
        <WhoCanJoin />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
