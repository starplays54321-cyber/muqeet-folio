import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { MarqueeBanner } from './components/MarqueeBanner';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Testimonials } from './components/Testimonials';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';

function isValidPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

export function App() {
  const [notFound, setNotFound] = useState(
    () => !isValidPath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setNotFound(!isValidPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (notFound) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="grain-overlay" aria-hidden="true" />
        <NotFound onGoHome={handleGoHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-charcoal text-offwhite">
        {/* Subtle Editorial Grain */}
        <div className="grain-overlay" aria-hidden="true" />

        <Navbar />

        <main>
          <Hero />
          <MarqueeBanner />
          <About />
          <Services />
          <Skills />
          <Projects />
          <WhyWorkWithMe />
          <Journey />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
