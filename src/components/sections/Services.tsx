'use client';

import { useRef, useState, useEffect } from 'react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import QuoteWizard from '@/components/ui/QuoteWizard';
import ConsultationWizard from '@/components/ui/ConsultationWizard';
import DataScienceWizard from '@/components/ui/DataScienceWizard';

interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  subFeatures?: string[];
  cta: {
    text: string;
    action: string;
  };
  accentColor: string;
  isQuotable?: boolean;
}

const services: Service[] = [
  {
    id: 'development',
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 16L6 24L14 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M34 16L42 24L34 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 8L20 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Development Services',
    description: 'End-to-end software development across all platforms. From modern web applications to native mobile and desktop solutions.',
    features: [
      'Websites & Web Apps',
      'Mobile Apps (iOS & Android)',
      'Desktop Applications',
      'Legacy System Modernization',
    ],
    subFeatures: [
      'Custom enterprise solutions',
      'E-commerce platforms',
      'Cross-platform development',
      'System integration & APIs',
    ],
    cta: {
      text: 'Request a Quote',
      action: 'quote',
    },
    accentColor: 'neural',
    isQuotable: true,
  },
  {
    id: 'consulting',
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2"/>
        <path d="M24 14V24L30 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="24" r="3" fill="currentColor"/>
      </svg>
    ),
    title: 'Consulting Services',
    description: 'Strategic guidance for technology adoption, business optimization, and digital evolution. Expert insights for exponential growth.',
    features: [
      'Technology Strategy',
      'Digital Transformation',
      'Process Optimization',
      'Innovation Workshops',
    ],
    cta: {
      text: 'Schedule Consultation',
      action: 'consultation',
    },
    accentColor: 'gold',
  },
  {
    id: 'data-science',
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 36L16 28L24 32L32 20L40 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="28" r="3" fill="currentColor"/>
        <circle cx="24" cy="32" r="3" fill="currentColor"/>
        <circle cx="32" cy="20" r="3" fill="currentColor"/>
        <circle cx="40" cy="12" r="3" fill="currentColor"/>
      </svg>
    ),
    title: 'Data Science Services',
    description: 'Transform raw data into actionable intelligence. Advanced analytics, predictive modeling, and AI-driven insights.',
    features: [
      'Predictive Analytics',
      'Machine Learning',
      'Data Visualization',
      'Business Intelligence',
    ],
    cta: {
      text: 'Explore Solutions',
      action: 'data-science',
    },
    accentColor: 'neural',
  },
];

export default function Services() {
  const [isQuoteWizardOpen, setIsQuoteWizardOpen] = useState(false);
  const [isConsultationWizardOpen, setIsConsultationWizardOpen] = useState(false);
  const [isDataScienceWizardOpen, setIsDataScienceWizardOpen] = useState(false);

  useEffect(() => {
    const onGlobalClickCapture = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      console.debug('[Services] global click capture', { tag: target?.tagName, id: target?.id, classes: target?.className, x: e.clientX, y: e.clientY });
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      console.debug('[Services] elementFromPoint', { tag: el?.tagName, id: el?.id, classes: el?.className, closestButton: el?.closest('button') });
    };
    document.addEventListener('click', onGlobalClickCapture, true);
    return () => document.removeEventListener('click', onGlobalClickCapture, true);
  }, []);

  const handleCTAClick = (action: string, isQuotable?: boolean) => {
    console.debug('[Services] CTA click', { action, isQuotable });
    try {
      if (action === 'quote' || isQuotable) {
        console.debug('[Services] opening Quote wizard');
        setIsQuoteWizardOpen(true);
      } else if (action === 'consultation') {
        console.debug('[Services] opening Consultation wizard');
        setIsConsultationWizardOpen(true);
      } else if (action === 'data-science') {
        console.debug('[Services] opening Data Science wizard');
        setIsDataScienceWizardOpen(true);
      } else {
        console.debug('[Services] scrolling to', action);
        const element = document.querySelector(action);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          console.warn('[Services] no element found for selector', action);
        }
      }
    } catch (err) {
      console.error('[Services] handleCTAClick error', err);
    }
  };

  return (
    <>
      <QuoteWizard isOpen={isQuoteWizardOpen} onClose={() => setIsQuoteWizardOpen(false)} />
      <ConsultationWizard isOpen={isConsultationWizardOpen} onClose={() => setIsConsultationWizardOpen(false)} />
      <DataScienceWizard isOpen={isDataScienceWizardOpen} onClose={() => setIsDataScienceWizardOpen(false)} />
    <section id="services" className="relative py-24 md:py-32" aria-labelledby="services-heading">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-neural/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 text-sm font-mono text-neural border border-neural/30 rounded-full mb-6">
            OUR SERVICES
          </span>
          <h2 id="services-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Transformative{' '}
            <span className="text-gradient-neural">Solutions</span>
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
            Three pillars of expertise driving your digital evolution
          </p>
        </ScrollReveal>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.id}
              delay={index * 0.15}
              direction="up"
            >
              <ServiceCard service={service} onCTAClick={handleCTAClick} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}

interface ServiceCardProps {
  service: Service;
  onCTAClick: (action: string, isQuotable?: boolean) => void;
}

// Minimal feature icons for development card
const DevFeatureIcons = [
  <svg key="web" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>,
  <svg key="mobile" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  <svg key="desktop" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>,
  <svg key="legacy" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 12a9 9 0 1 1-9-9" />
    <path d="M21 3v6h-6" />
  </svg>,
];

function ServiceCard({ service, onCTAClick }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isGold = service.accentColor === 'gold';
  const isDevelopment = service.id === 'development';

  return (
    <div
      ref={cardRef}
      onClickCapture={(e) => console.debug('[Services] card click capture', { id: service.id, target: (e.target as HTMLElement).tagName })}
      className={`glass glass-hover rounded-2xl p-8 h-full flex flex-col group ${isDevelopment ? 'ring-2 ring-neural/20' : ''}`}
    >
      {/* Featured Badge for Development */}
      {isDevelopment && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1 text-xs font-mono bg-neural text-abyss rounded-full">
            MOST POPULAR
          </span>
        </div>
      )}

      {/* Icon */}
      <div className={`mb-6 ${isGold ? 'text-gold' : 'text-neural'}`}>
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold mb-4 text-text-primary group-hover:text-gradient-neural transition-colors">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-text-secondary mb-6 leading-relaxed">
        {service.description}
      </p>

      {/* Main Features List - Platform Types */}
      <ul className="space-y-2 mb-4">
        {service.features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3 text-text-primary font-medium">
            {isDevelopment && DevFeatureIcons[index] && (
              <span className="text-neural">{DevFeatureIcons[index]}</span>
            )}
            {!isDevelopment && (
              <span className={`w-1.5 h-1.5 rounded-full ${isGold ? 'bg-gold' : 'bg-neural'}`} />
            )}
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Sub Features - Additional capabilities */}
      {service.subFeatures && (
        <ul className="space-y-2 mb-8 flex-grow border-t border-white/10 pt-4">
          {service.subFeatures.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-text-secondary">
              <span className={`w-1.5 h-1.5 rounded-full ${isGold ? 'bg-gold' : 'bg-neural'}`} />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Legacy Features styling */}
      {!service.subFeatures && (
        <div className="flex-grow" />
      )}

      {/* CTA Button */}
      <button
        onClick={(e) => {
          console.debug('[Services] CTA button clicked', { id: service.id, action: service.cta.action, isQuotable: service.isQuotable, target: (e.target as HTMLElement).tagName });
          onCTAClick(service.cta.action, service.isQuotable);
        }}
        className={`
          w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden
          ${service.isQuotable
            ? 'bg-neural text-abyss hover:shadow-lg hover:shadow-neural/30 hover:scale-[1.02]'
            : isGold
              ? 'bg-gold/10 text-gold border border-gold/30 hover:bg-gold hover:text-abyss'
              : 'bg-neural/10 text-neural border border-neural/30 hover:bg-neural hover:text-abyss'
          }
        `}
      >
        {service.isQuotable && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        )}
        <span className="relative">{service.cta.text}</span>
        <span className="ml-2 inline-block transition-transform group-hover:translate-x-1 relative">→</span>
      </button>
    </div>
  );
}
