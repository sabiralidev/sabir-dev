import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { ProgressBar } from './components/Common/ProgressBar';
import { SectionNavigator } from './components/Common/SectionNavigator';
import { Navbar } from './components/Common/Navbar';
import { HeroSection } from './components/HeroSection/HeroSection';
import { AboutSection } from './components/AboutSection/AboutSection';
import { SkillsSection } from './components/SkillsSection/SkillsSection';
import { ApproachSection } from './components/ApproachSection/ApproachSection';
import { ProjectsSection } from './components/ProjectsSection/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection/ExperienceSection';
import { ContactSection } from './components/ContactSection/ContactSection';
import { Footer } from './components/Footer/Footer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { SEO } from './components/Common/SEO';
import { PROFILE, VERIFIED_SAME_AS } from './config/profile';

gsap.registerPlugin(ScrollTrigger);

const Canvas = lazy(() => import('./components/Common/MonochromeCanvas').then(
  ({ MonochromeCanvas }) => ({ default: MonochromeCanvas })
));

function IdleBackground() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const start = () => setReady(true);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(start, 500);
    return () => window.clearTimeout(timer);
  }, []);
  return ready ? <Suspense fallback={null}><Canvas /></Suspense> : null;
}

const PortfolioPage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let isActive = true;
    let lenis: Lenis | null = null;
    const handleLenisScroll = () => ScrollTrigger.update();
    const updateLenis = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', handleLenisScroll);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    }

    const scrollToCurrentHash = () => {
      const encodedId = window.location.hash.slice(1);
      if (!encodedId) return;

      let id: string;
      try {
        id = decodeURIComponent(encodedId);
      } catch {
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;

      if (lenis) {
        lenis.scrollTo(target, { immediate: true, offset: -96 });
      } else {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };

    const timer1 = window.setTimeout(() => {
      ScrollTrigger.refresh();
      scrollToCurrentHash();
    }, 150);
    const timer2 = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    const handleWindowLoad = () => {
      ScrollTrigger.refresh();
    };
    const handlePopState = () => scrollToCurrentHash();
    const handleFontsLoaded = () => {
      if (isActive) ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleWindowLoad);
    window.addEventListener('popstate', handlePopState);
    document.fonts?.ready.then(handleFontsLoaded);

    return () => {
      isActive = false;
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
      window.removeEventListener('load', handleWindowLoad);
      window.removeEventListener('popstate', handlePopState);
      if (lenis) {
        lenis.off('scroll', handleLenisScroll);
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  const handleAnchorClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target === '_blank') return;

    let id: string;
    try {
      id = decodeURIComponent(link.hash.slice(1));
    } catch {
      return;
    }

    const section = document.getElementById(id);
    if (!section) return;

    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, '', link.hash);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(section, { offset: -96 });
    } else {
      section.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="relative min-h-screen overflow-clip bg-[#050505] text-white">
      <SEO
        title="Sabir Ali | Full-Stack Engineer | SabirAliDev"
        description="Sabir Ali is a Full-Stack Engineer building scalable web applications, modern MERN systems, and AI-integrated solutions."
        canonical="https://sabiralidev.com/"
        type="profile"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            '@id': `${PROFILE.website}/#person`,
            name: PROFILE.name,
            alternateName: PROFILE.alternateName,
            jobTitle: PROFILE.jobTitle,
            url: `${PROFILE.website}/`,
            image: PROFILE.image,
            description: 'Sabir Ali is a Full-Stack Engineer working with MERN technologies, Next.js, backend APIs, databases and AI integrations.',
            address: {
              '@type': 'PostalAddress',
              addressCountry: 'PK',
            },
            sameAs: [...VERIFIED_SAME_AS],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            '@id': 'https://sabiralidev.com/#profile',
            url: 'https://sabiralidev.com/',
            name: 'Sabir Ali | Full-Stack Engineer',
            description: 'Professional portfolio of Sabir Ali, a Full-Stack Engineer.',
            mainEntity: { '@id': 'https://sabiralidev.com/#person' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': 'https://sabiralidev.com/#website',
            url: 'https://sabiralidev.com/',
            name: 'SabirAliDev',
            inLanguage: 'en',
            publisher: { '@id': 'https://sabiralidev.com/#person' },
          },
        ]}
      />
      <div onClick={handleAnchorClick}>
        {!prefersReducedMotion && <IdleBackground />}

        <ProgressBar />
        <SectionNavigator />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ApproachSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default PortfolioPage;
