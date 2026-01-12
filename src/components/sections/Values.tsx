'use client';

import { useState } from 'react';
import ScrollReveal from '@/components/animations/ScrollReveal';

interface Value {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

const values: Value[] = [
  {
    id: 'collaboration',
    title: 'Collaboration',
    subtitle: 'Unity in Diversity',
    description: 'Collective effort unlocking emergent intelligence through harmony between individuals, businesses, and communities. Together, we achieve what none could alone.',
    icon: (
      <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
        <circle cx="20" cy="24" r="8" stroke="currentColor" strokeWidth="2"/>
        <circle cx="44" cy="24" r="8" stroke="currentColor" strokeWidth="2"/>
        <circle cx="32" cy="44" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M26 28L28 36M38 28L36 36M24 44H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'innovation',
    title: 'Innovation',
    subtitle: 'Beyond Boundaries',
    description: 'Groundbreaking ideas leveraging cutting-edge technologies to drive transformative progress. We push limits to redefine what\'s possible.',
    icon: (
      <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
        <path d="M32 8V16M32 48V56M8 32H16M48 32H56" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="2"/>
        <path d="M32 24V40M24 32H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'simplicity',
    title: 'Simplicity',
    subtitle: 'Clarity in Complexity',
    description: 'Making intelligence progress accessible to all. We distill complex systems into elegant, intuitive experiences that empower users.',
    icon: (
      <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
        <rect x="12" y="12" width="40" height="40" rx="4" stroke="currentColor" strokeWidth="2"/>
        <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    id: 'empowerment',
    title: 'Empowerment',
    subtitle: 'Unleash Potential',
    description: 'Enabling full potential realization through tools, knowledge, and impactful opportunities. Your success is our mission.',
    icon: (
      <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
        <path d="M32 8L40 24H24L32 8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M32 24V40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 40H40L44 56H20L24 40Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'emergence',
    title: 'Emergence',
    subtitle: 'Greater Than Sum',
    description: 'Intelligence arising from unified systems, networks, and relationships working together. Where connections create consciousness.',
    icon: (
      <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="4" fill="currentColor"/>
        <circle cx="32" cy="16" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="32" cy="48" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="16" cy="24" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="48" cy="24" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="16" cy="40" r="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="48" cy="40" r="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M32 19V28M32 36V45M19 26L28 30M36 34L45 38M19 38L28 34M36 30L45 26" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

export default function Values() {
  const [activeValue, setActiveValue] = useState<string>('emergence');

  const activeData = values.find((v) => v.id === activeValue) || values[4];

  return (
    <section id="values" className="relative py-24 md:py-32 overflow-hidden" aria-labelledby="values-heading">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-abyss via-abyss-light to-abyss" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neural/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 text-sm font-mono text-gold border border-gold/30 rounded-full mb-6">
            OUR VALUES
          </span>
          <h2 id="values-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The <span className="text-gradient-gold">Principles</span> That Drive Us
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
            Five interconnected pillars forming the foundation of our collective intelligence ecosystem
          </p>
        </ScrollReveal>

        {/* Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Value Selector */}
          <ScrollReveal direction="left">
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              {values.map((value) => (
                <button
                  key={value.id}
                  onClick={() => setActiveValue(value.id)}
                  className={`
                    px-5 py-3 rounded-xl font-medium transition-all duration-300
                    ${activeValue === value.id
                      ? 'bg-neural text-abyss shadow-neural'
                      : 'glass text-text-secondary hover:text-neural hover:border-neural/50'
                    }
                  `}
                >
                  {value.title}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Active Value Display */}
          <ScrollReveal direction="right">
            <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-neural/10 to-transparent" />
              
              <div className="relative">
                <div className="text-neural mb-6">{activeData.icon}</div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{activeData.title}</h3>
                <p className="text-neural font-mono text-sm mb-4">{activeData.subtitle}</p>
                <p className="text-text-secondary text-lg leading-relaxed">{activeData.description}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
