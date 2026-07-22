import React, { useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { motion, useScroll, useSpring } from 'motion/react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ClientLogos from './components/ClientLogos';
import WorkSection from './components/WorkSection';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import { EstimatorProvider } from './context/EstimatorContext';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  // Scroll Progress Indicator Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <HelmetProvider>
      <EstimatorProvider>
        <div className="min-h-screen bg-[#F7EADE] text-[#182326] font-sans-body relative selection:bg-[#2A6E60] selection:text-[#F7EADE]">
        <Helmet>
          {/* Primary Meta Tags */}
          <title>ATELIER — Independent Digital Craft & 3D WebGL Studio</title>
          <meta
            name="title"
            content="ATELIER — Independent Digital Craft & 3D WebGL Studio"
          />
          <meta
            name="description"
            content="Atelier is an independent creative studio bridging Scandinavian structural order with Japanese digital precision. We design brand identities, 3D WebGL experiences, and spatial digital platforms."
          />
          <meta
            name="keywords"
            content="digital craft studio, 3D WebGL, brand identity, Scandinavian design, Japanese precision, web development, UI UX design, Stockholm studio, Tokyo studio"
          />
          <meta name="theme-color" content="#101417" />
          <link rel="canonical" href="https://atelier-studio.design" />
          <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />

          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://atelier-studio.design" />
          <meta
            property="og:title"
            content="ATELIER — Digital Craft Studio | Stockholm & Tokyo"
          />
          <meta
            property="og:description"
            content="Bridging Scandinavian architectural minimalism with Japanese digital precision. Designing brand identities, 3D WebGL experiences, and spatial platforms."
          />
          <meta
            property="og:image"
            content="https://atelier-studio.design/og-image.png"
          />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content="ATELIER Digital Craft Studio 3D Spatial Design Preview"
          />
          <meta property="og:site_name" content="ATELIER Digital Craft Studio" />

          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@atelier_craft" />
          <meta
            name="twitter:title"
            content="ATELIER — Independent Digital Craft & 3D WebGL Studio"
          />
          <meta
            name="twitter:description"
            content="Bridging Scandinavian architectural minimalism with Japanese digital precision. Designing brand identities, 3D WebGL experiences, and spatial platforms."
          />
          <meta
            name="twitter:image"
            content="https://atelier-studio.design/og-image.png"
          />

          {/* JSON-LD Schema Markup */}
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'ATELIER Creative Studio',
              alternateName: 'Atelier Digital Craft Studio',
              url: 'https://atelier-studio.design',
              logo: 'https://atelier-studio.design/og-image.png',
              image:
                'https://atelier-studio.design/og-image.png',
              description:
                'Atelier is an independent creative studio bridging Scandinavian structural order with Japanese digital precision. We design brand identities, 3D WebGL experiences, and spatial digital platforms.',
              address: [
                {
                  '@type': 'PostalAddress',
                  addressLocality: 'Stockholm',
                  addressCountry: 'Sweden',
                },
                {
                  '@type': 'PostalAddress',
                  addressLocality: 'Tokyo',
                  addressCountry: 'Japan',
                },
              ],
              sameAs: [
                'https://instagram.com/atelier_craft',
                'https://twitter.com/atelier_craft',
                'https://linkedin.com/company/atelier-craft',
                'https://behance.net/atelier_craft',
              ],
              priceRange: '$$$$',
              knowsAbout: [
                'Brand Identity Design',
                '3D WebGL Development',
                'Spatial Computing & Renders',
                'Creative Direction',
                'UI/UX Engineering',
              ],
            })}
          </script>
        </Helmet>

        {/* Initial Brand & Shader Preloader Screen */}
        <Preloader />

        {/* Fixed Top Scroll Progress Indicator */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#FFB6A6] origin-left z-[100] pointer-events-none shadow-[0_0_8px_#FFB6A6]"
          style={{ scaleX }}
        />

        {/* Paper Grain Tactile Texture Overlay */}
        <div className="grain-overlay" />

        {/* Custom Cursor Dot with Expanding Ring */}
        <CustomCursor />

        {/* Floating Header Navbar */}
        <Navbar />

        {/* Main Page Layout */}
        <main>
          {/* Hero Section with 3D Canvas & Animated Headline */}
          <ErrorBoundary>
            <HeroSection
              onExploreWork={() => {
                const el = document.getElementById('work');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </ErrorBoundary>

          {/* Subtle Client Logos Ticker */}
          <ClientLogos />

          {/* Featured Portfolio Work with 3D Tilt Cards */}
          <WorkSection />

          {/* Studio Capabilities Accordion */}
          <ServicesSection />

          {/* Step-by-Step Interactive Process Timeline */}
          <ProcessSection />

          {/* Client Endorsements Carousel */}
          <TestimonialsSection />

          {/* About Studio Ethos & Locations */}
          <AboutSection />

          {/* Commission CTA Banner & Estimator Modal */}
          <CtaSection />
        </main>

        {/* Studio Footer */}
        <Footer />
      </div>
    </EstimatorProvider>
  </HelmetProvider>
  );
}
