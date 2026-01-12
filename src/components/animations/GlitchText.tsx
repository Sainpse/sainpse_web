'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  delay?: number;
  glitchOnHover?: boolean;
}

export default function GlitchText({
  text,
  className = '',
  as: Component = 'span',
  delay = 0,
  glitchOnHover = false,
}: GlitchTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const glitchRef1 = useRef<HTMLSpanElement>(null);
  const glitchRef2 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const glitch1 = glitchRef1.current;
    const glitch2 = glitchRef2.current;

    if (!container || !glitch1 || !glitch2) return;

    // Initial reveal animation
    const tl = gsap.timeline({ delay });

    tl.fromTo(
      container,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    // Glitch animation function
    const runGlitch = () => {
      const glitchTl = gsap.timeline();

      glitchTl
        .to(glitch1, {
          x: -3,
          opacity: 0.8,
          duration: 0.05,
          ease: 'power2.inOut',
        })
        .to(glitch2, {
          x: 3,
          opacity: 0.8,
          duration: 0.05,
          ease: 'power2.inOut',
        }, '<')
        .to(glitch1, {
          x: 2,
          opacity: 0.6,
          duration: 0.05,
          ease: 'power2.inOut',
        })
        .to(glitch2, {
          x: -2,
          opacity: 0.6,
          duration: 0.05,
          ease: 'power2.inOut',
        }, '<')
        .to(glitch1, {
          x: 0,
          opacity: 0,
          duration: 0.05,
          ease: 'power2.inOut',
        })
        .to(glitch2, {
          x: 0,
          opacity: 0,
          duration: 0.05,
          ease: 'power2.inOut',
        }, '<');
    };

    // Run initial glitch after reveal
    tl.call(runGlitch, [], '+=0.3');

    // Random glitch intervals
    let intervalId: NodeJS.Timeout;
    if (!glitchOnHover) {
      intervalId = setInterval(() => {
        if (Math.random() > 0.7) {
          runGlitch();
        }
      }, 3000);
    }

    // Hover glitch
    if (glitchOnHover) {
      container.addEventListener('mouseenter', runGlitch);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (glitchOnHover && container) {
        container.removeEventListener('mouseenter', runGlitch);
      }
    };
  }, [text, delay, glitchOnHover]);

  return (
    <Component
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={`relative inline-block ${className}`}
      style={{ opacity: 0 }}
    >
      {/* Main text */}
      <span className="relative z-10">{text}</span>
      
      {/* Glitch layer 1 - Cyan */}
      <span
        ref={glitchRef1}
        className="absolute inset-0 text-neural opacity-0"
        style={{ clipPath: 'inset(0 0 50% 0)' }}
        aria-hidden="true"
      >
        {text}
      </span>
      
      {/* Glitch layer 2 - Gold */}
      <span
        ref={glitchRef2}
        className="absolute inset-0 text-gold opacity-0"
        style={{ clipPath: 'inset(50% 0 0 0)' }}
        aria-hidden="true"
      >
        {text}
      </span>
    </Component>
  );
}

