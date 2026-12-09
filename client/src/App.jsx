import React, { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { LandscapeCover } from './components/common/LandscapeCover.jsx';
import { MasterPreloader, Preloader } from './components/common/Preloader.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ApartmentsPage } from './pages/ApartmentsPage.jsx';
import { ApartmentDetailPage } from './pages/ApartmentDetailPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { ComingSoonPage } from './pages/ComingSoonPage.jsx';
import {
  initGlobalLenis,
  runPreloader,
  mountPageAnimations,
  scrollToTop,
} from './animations/eraEngine.js';

export default function App() {
  const location = useLocation();
  const [preloaderReady, setPreloaderReady] = useState(false);
  const firstRouteRef = useRef(true);

  useEffect(() => {
    initGlobalLenis();
    const ac = new AbortController();

    const onResize = () => {
      document.documentElement.style.setProperty('--_100svh', `${window.innerHeight}px`);
    };
    window.addEventListener('resize', onResize, { signal: ac.signal });

    runPreloader(() => {
      setPreloaderReady(true);
    });

    return () => ac.abort();
  }, []);

  useEffect(() => {
    if (!preloaderReady) return;

    let cleanup = null;
    const isInitial = firstRouteRef.current;
    firstRouteRef.current = false;

    const mount = () => {
      const container = document.querySelector('.transition-container');
      if (!isInitial && container) {
        gsap.set(container, { opacity: 0 });
      }
      cleanup = mountPageAnimations();
      if (!isInitial && container) {
        gsap.to(container, { opacity: 1, duration: 0.6, ease: 'InOut' });
      }
    };

    if (!isInitial) {
      scrollToTop();
    }

    const rafId = requestAnimationFrame(mount);
    return () => {
      cancelAnimationFrame(rafId);
      if (cleanup) cleanup();
    };
  }, [location.pathname, preloaderReady]);

  return (
    <div className="transition-wrapper" data-barba="wrapper">
      <LandscapeCover />
      <MasterPreloader />
      <Preloader />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/apartments" element={<ApartmentsPage />} />
        <Route path="/apartments/:id" element={<ApartmentDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
      </Routes>
    </div>
  );
}
