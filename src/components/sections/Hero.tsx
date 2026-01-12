'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import NeuralNetwork from '@/components/animations/NeuralNetwork';
import GlitchText from '@/components/animations/GlitchText';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Tagline animation
    if (taglineRef.current) {
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '+=0.5'
      );
    }

    // CTA buttons animation
    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.15, 
          ease: 'power3.out' 
        },
        '-=0.5'
      );
    }

    // Scroll indicator animation
    if (scrollIndicatorRef.current) {
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.2'
      );

      gsap.to(scrollIndicatorRef.current.querySelector('.scroll-dot'), {
        y: 8,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }
  }, []);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Neural Network Background */}
      <div className="absolute inset-0 z-0">
        <NeuralNetwork />
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/50 via-transparent to-abyss" />
        <div className="absolute inset-0 bg-gradient-to-r from-abyss/30 via-transparent to-abyss/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Logo/Brand Mark */}
        <div className="mb-8">
          <span className="inline-block px-4 py-2 text-sm font-mono text-neural border border-neural/30 rounded-full bg-neural-subtle backdrop-blur-sm">
            {'<'} COLLECTIVE INTELLIGENCE NETWORK {'>'}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          <GlitchText
            text="SAINPSE"
            className="block text-text-primary"
            as="span"
            delay={0.3}
          />
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 font-light leading-relaxed"
          style={{ opacity: 0 }}
        >
          Where <span className="text-neural font-medium">human intelligence</span> meets{' '}
          <span className="text-gold font-medium">artificial intelligence</span>.
          <br className="hidden md:block" />
          Transforming businesses through the power of collective intelligence.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToServices}
            className="btn-primary text-lg px-8 py-4 min-w-[220px]"
          >
            Explore Our Services
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary text-lg px-8 py-4 min-w-[220px]"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToServices}
        style={{ opacity: 0 }}
        role="button"
        aria-label="Scroll to services"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && scrollToServices()}
      >
        <span className="text-xs text-text-muted font-mono uppercase tracking-widest">
          Explore
        </span>
        <div className="w-6 h-10 border-2 border-neural/50 rounded-full flex justify-center pt-2">
          <div className="scroll-dot w-1.5 h-1.5 bg-neural rounded-full" />
        </div>
      </div>
    </section>
  );
}

