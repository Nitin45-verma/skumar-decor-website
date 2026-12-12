import React, { useEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { useMediaQuery } from './hooks/useIsMobile';

// Desktop-only interactive cursor dynamic import (single WebGL layer to prevent dual-GPU contention)
const SplashCursor = lazy(() => import('./components/SplashCursor'));

// Below-the-fold components code-split for minimal initial bundle size
const ScrollProgress = lazy(() => import('./components/ScrollProgress'));
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const DigitalWeddingCard = lazy(() => import('./components/DigitalWeddingCard'));
const Gallery = lazy(() => import('./components/Gallery'));
const VideoHighlights = lazy(() => import('./components/VideoHighlights'));
const WhyUs = lazy(() => import('./components/WhyUs'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingButtons = lazy(() => import('./components/FloatingButtons'));

function App() {
  const isPointerFine = useMediaQuery('(pointer: fine)', false);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const enableInteractiveEffects = isPointerFine && !prefersReducedMotion;

  useEffect(() => {
    if (!enableInteractiveEffects) return;

    // Disable CSS scroll-smooth while Lenis controls scroll to avoid competing scroll animations
    const htmlEl = document.documentElement;
    const prevScrollBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      htmlEl.style.scrollBehavior = prevScrollBehavior;
    };
  }, [enableInteractiveEffects]);

  return (
    <div className="min-h-screen bg-purple-950 text-slate-100 font-sans selection:bg-amber-400 selection:text-purple-950 relative overflow-x-hidden w-full max-w-full">
      {/* Desktop Only Interactive Fluid Cursor (Single WebGL Context) */}
      {enableInteractiveEffects && (
        <Suspense fallback={null}>
          <SplashCursor
            SIM_RESOLUTION={64}
            DYE_RESOLUTION={512}
            DENSITY_DISSIPATION={3.5}
            VELOCITY_DISSIPATION={2}
            PRESSURE={0.1}
            CURL={3}
            SPLAT_RADIUS={0.2}
            SPLAT_FORCE={6000}
            RAINBOW_MODE={true}
            COLOR="#f5c451"
          />
        </Suspense>
      )}

      <Suspense fallback={null}>
        <ScrollProgress />
      </Suspense>

      {/* Sticky Header Navbar & Hero */}
      <Navbar />

      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-[300px] bg-purple-950" />}>
          <About />
          <Services />
          <DigitalWeddingCard />
          <Gallery />
          <VideoHighlights />
          <WhyUs />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <FloatingButtons />
      </Suspense>
    </div>
  );
}

export default App;
