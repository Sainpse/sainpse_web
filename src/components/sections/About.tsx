'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from '@/components/animations/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!statsRef.current) return;

    const stats = statsRef.current.querySelectorAll('.stat-number');
    
    stats.forEach((stat) => {
      const target = parseInt(stat.getAttribute('data-target') || '0', 10);
      
      gsap.fromTo(
        stat,
        { textContent: 0 },
        {
          textContent: target,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  return (
    <section id="about" className="relative py-24 md:py-32" aria-labelledby="about-heading">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-abyss-light to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Philosophy Text */}
          <ScrollReveal direction="left">
            <div>
              <span className="inline-block px-4 py-1.5 text-sm font-mono text-neural border border-neural/30 rounded-full mb-6">
                THE PHILOSOPHY
              </span>
              
              <h2 id="about-heading" className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Intelligence is not
                <span className="block text-gradient-neural">Individual.</span>
                <span className="block">It's <span className="text-gradient-gold">Emergent.</span></span>
              </h2>

              <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
                <p>
                  Sainpse Emergence operates at the intersection of human creativity and artificial intelligence. 
                  We believe the most profound solutions emerge when diverse minds—both biological and digital—converge.
                </p>
                <p>
                  Our approach transcends traditional consulting. We don't just implement technology; 
                  we cultivate <span className="text-neural font-medium">ecosystems of intelligence</span> where 
                  innovation becomes inevitable and transformation becomes natural.
                </p>
                <p>
                  Through our collective intelligence network, your organization gains access to emergent 
                  insights that no single entity could generate alone.
                </p>
              </div>

              {/* CTA */}
              <div className="mt-10">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Join the Collective
                  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Stats & Visual */}
          <ScrollReveal direction="right">
            <div className="glass rounded-3xl p-8 md:p-12">
              {/* Stats Grid */}
              <div ref={statsRef} className="grid grid-cols-2 gap-8 mb-10">
                <div className="text-center">
                  <div className="text-5xl md:text-6xl font-bold text-neural mb-2">
                    <span className="stat-number" data-target="2">0</span>+
                  </div>
                  <p className="text-text-muted text-sm">Projects Delivered</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl md:text-6xl font-bold text-gold mb-2">
                    <span className="stat-number" data-target="100">0</span>%
                  </div>
                  <p className="text-text-muted text-sm">Client Satisfaction</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl md:text-6xl font-bold text-neural mb-2">
                    <span className="stat-number" data-target="24">0</span>/7
                  </div>
                  <p className="text-text-muted text-sm">AI Support Active</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl md:text-6xl font-bold text-gold mb-2">
                    <span className="stat-number" data-target="10">0</span>x
                  </div>
                  <p className="text-text-muted text-sm">Efficiency Gains</p>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="border-l-2 border-neural pl-6 italic text-text-secondary">
                "The whole is greater than the sum of its parts."
                <footer className="mt-2 text-sm text-text-muted not-italic">
                  — Aristotle, resonating through neural networks
                </footer>
              </blockquote>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
