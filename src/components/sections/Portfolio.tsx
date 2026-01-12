'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import ScrollReveal from '@/components/animations/ScrollReveal';

// Types
interface Project {
  id: string;
  name: string;
  client: string;
  category: 'development' | 'consulting' | 'data-science';
  subcategory: string;
  description: string;
  longDescription: string;
  challenge: string;
  solution: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  featured: boolean;
  year: string;
  duration: string;
  stats?: { label: string; value: string; icon: 'speed' | 'growth' | 'engagement' | 'conversion' }[];
  testimonial?: { quote: string; author: string; role: string };
  highlights?: string[];
}

// Project Data - Easily expandable
const projects: Project[] = [
  {
    id: 'pazogen',
    name: 'Pazogen',
    client: 'Pazogen (Pty) Ltd',
    category: 'development',
    subcategory: 'UI Modernization',
    description: 'Complete UI/UX overhaul transforming a legacy interface into a modern, intuitive platform.',
    longDescription: 'We partnered with Pazogen to completely reimagine their digital presence. The project involved modernizing their outdated interface with contemporary design patterns, improving user experience through intuitive navigation, and implementing responsive layouts that work seamlessly across all devices.',
    challenge: 'Pazogen\'s existing website was built on outdated technology, resulting in slow load times, poor mobile experience, and a dated visual design that didn\'t reflect their innovative approach to business.',
    solution: 'We delivered a complete digital transformation: a modern, responsive website built with Next.js and Tailwind CSS, featuring smooth animations, optimized performance, and a fresh visual identity that positions Pazogen as an industry leader.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Responsive Design', 'SEO Optimization'],
    image: '/projects/pazogen-preview.jpg',
    liveUrl: 'https://www.pazogen.co.za/',
    featured: true,
    year: '2024',
    duration: '6 weeks',
    stats: [
      { label: 'Load Time Improvement', value: '65%', icon: 'speed' },
      { label: 'Mobile Traffic Increase', value: '120%', icon: 'growth' },
      { label: 'User Engagement', value: '+85%', icon: 'engagement' },
    ],
    highlights: [
      'Modern, responsive design across all devices',
      'Optimized Core Web Vitals scores',
      'Intuitive navigation and user flow',
      'SEO-friendly architecture',
      'Smooth micro-animations and interactions',
    ],
  },
];

// Category configuration
const categories = [
  { id: 'all', label: 'All Projects', icon: null },
  { id: 'development', label: 'Development', icon: 'code' },
  { id: 'consulting', label: 'Consulting', icon: 'strategy' },
  { id: 'data-science', label: 'Data Science', icon: 'chart' },
];

// Icons
const Icons = {
  code: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  strategy: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chart: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 20h16M4 20V10m0 10l4-6m12 6V4m0 16l-4-8m-8 0V8m0 6l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  speed: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  growth: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 17l6-6 4 4 8-8M14 7h7v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  engagement: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  conversion: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  check: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  external: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  globe: (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
};

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    if (modalRef.current && modalContentRef.current) {
      gsap.to(modalContentRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
      gsap.to(modalRef.current, {
        opacity: 0,
        duration: 0.2,
        delay: 0.1,
        onComplete: () => {
          setIsModalOpen(false);
          setSelectedProject(null);
          document.body.style.overflow = '';
        },
      });
    }
  };

  useEffect(() => {
    if (isModalOpen && modalRef.current && modalContentRef.current) {
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        modalContentRef.current,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, delay: 0.1, ease: 'back.out(1.7)' }
      );
    }
  }, [isModalOpen]);

  return (
    <>
      <section id="portfolio" className="relative py-20 md:py-28 overflow-hidden" aria-labelledby="portfolio-heading">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-abyss via-abyss-light/30 to-abyss" />
          <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-neural/5 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl -translate-y-1/2" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 text-sm font-mono text-neural border border-neural/30 rounded-full mb-6">
              OUR WORK
            </span>
            <h2 id="portfolio-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Featured <span className="text-gradient-neural">Projects</span>
            </h2>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
              Transformative solutions that drive real results for our clients
            </p>
          </ScrollReveal>

          {/* Category Filter */}
          <ScrollReveal delay={0.1} className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-neural text-abyss shadow-lg shadow-neural/30'
                    : 'glass text-text-secondary hover:text-white hover:border-white/30'
                }`}
              >
                {cat.icon && Icons[cat.icon as keyof typeof Icons]}
                {cat.label}
              </button>
            ))}
          </ScrollReveal>

          {/* Projects Grid - Centered for small number of projects */}
          {filteredProjects.length > 0 ? (
            <div className={`grid gap-6 lg:gap-8 ${
              filteredProjects.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : filteredProjects.length === 2
                  ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}>
              {filteredProjects.map((project, index) => (
                <ScrollReveal key={project.id} delay={index * 0.1} direction="up">
                  <ProjectCard project={project} onClick={() => openProjectModal(project)} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-16">
              <p className="text-text-secondary text-lg">No projects in this category yet.</p>
              <p className="text-text-muted mt-2">Check back soon for updates!</p>
            </div>
          )}

          {/* CTA */}
          <ScrollReveal delay={0.3} className="text-center mt-12">
            <p className="text-text-secondary mb-6">Ready to see your project featured here?</p>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary inline-flex items-center gap-2"
            >
              Start Your Project
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* Project Modal */}
      {isModalOpen && selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={closeProjectModal}
          modalRef={modalRef}
          contentRef={modalContentRef}
        />
      )}
    </>
  );
}

// Project Card Component
interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

function ProjectCard({ project, onClick }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    gsap.to(cardRef.current, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000,
    });

    gsap.to(overlayRef.current, {
      background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 245, 255, 0.15), transparent 40%)`,
      duration: 0.3,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
  }, []);

  const handleMouseEnter = useCallback(() => {
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.3 });
    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="group relative glass rounded-2xl overflow-hidden cursor-pointer transition-shadow duration-500 hover:shadow-2xl hover:shadow-neural/20"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Hover Overlay */}
      <div ref={overlayRef} className="absolute inset-0 opacity-0 pointer-events-none z-10" />

      {/* Animated Border */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-neural/30 transition-colors duration-500 z-20 pointer-events-none" />

      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-30">
          <span className="px-3 py-1 text-xs font-mono bg-gradient-to-r from-gold to-gold/80 text-abyss rounded-full flex items-center gap-1.5 shadow-lg shadow-gold/20">
            <span className="w-1.5 h-1.5 bg-abyss rounded-full animate-pulse" />
            FEATURED
          </span>
        </div>
      )}

      {/* Year Badge */}
      <div className="absolute top-4 left-4 z-30">
        <span className="px-2.5 py-1 text-xs font-mono text-text-muted bg-abyss/80 backdrop-blur-sm rounded border border-white/10">
          {project.year}
        </span>
      </div>

      {/* Image Container */}
      <div ref={imageRef} className="relative h-52 md:h-60 overflow-hidden bg-abyss-light">
        <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/50 to-transparent z-10" />

        {/* Preview with animated elements */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-neural/10 via-abyss to-gold/10">
          {/* Animated Grid Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />
          </div>

          {/* Globe Icon with pulse */}
          <div className="relative">
            <div className="absolute inset-0 bg-neural/20 rounded-full blur-xl animate-pulse" />
            <span className="relative text-neural/50">{Icons.globe}</span>
          </div>

          {/* URL Badge */}
          <span className="mt-4 text-xs font-mono text-neural/70 px-4 py-1.5 rounded-full bg-abyss/70 border border-neural/20 backdrop-blur-sm">
            {project.liveUrl.replace('https://www.', '').replace('/', '')}
          </span>
        </div>

        {/* Scan Line Animation */}
        <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-neural to-transparent animate-scan" />
        </div>

        {/* Stats Preview on Hover */}
        {project.stats && (
          <div ref={statsRef} className="absolute bottom-4 left-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.stats.slice(0, 3).map((stat) => (
              <div key={stat.label} className="flex-1 px-2 py-1.5 bg-abyss/80 backdrop-blur-sm rounded-lg border border-white/10 text-center">
                <p className="text-neural text-sm font-bold">{stat.value}</p>
                <p className="text-text-muted text-[10px] truncate">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category & Duration Row */}
        <div className="flex items-center justify-between mb-3">
          <span className="px-2.5 py-1 text-xs font-mono text-neural bg-neural/10 rounded-full border border-neural/20">
            {project.subcategory}
          </span>
          <span className="text-xs text-text-muted font-mono">{project.duration}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-gradient-neural transition-colors">
          {project.name}
        </h3>

        {/* Client */}
        <p className="text-sm text-text-muted mb-3">{project.client}</p>

        {/* Description */}
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="px-2 py-0.5 text-xs text-text-muted border border-white/10 rounded-full bg-white/5">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 text-xs text-neural">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* View Project Link */}
        <div className="flex items-center justify-between">
          <div className="flex items-center text-neural text-sm font-medium group-hover:gap-3 gap-2 transition-all">
            <span>View Case Study</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>

          {/* Quick External Link */}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-lg bg-white/5 text-text-muted hover:text-neural hover:bg-neural/10 transition-colors"
            title="Visit live site"
          >
            {Icons.external}
          </a>
        </div>
      </div>
    </div>
  );
}

// Project Modal Component
interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  modalRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

function ProjectModal({ project, onClose, modalRef, contentRef }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'results'>('overview');

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-abyss/95 backdrop-blur-xl" />

      {/* Modal Content */}
      <div
        ref={contentRef}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass rounded-3xl border border-white/10"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-abyss/80 backdrop-blur-sm border border-white/10 hover:border-neural/50 hover:text-neural transition-all"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Hero Section */}
        <div className="relative h-56 md:h-72 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-neural/20 via-abyss to-gold/10">
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: 'linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }} />

            {/* Animated Circles */}
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-neural/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gold/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-neural/30 rounded-full blur-2xl scale-150" />
              <span className="relative text-neural/60">{Icons.globe}</span>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-mono text-neural px-5 py-2 rounded-full bg-abyss/70 border border-neural/30 backdrop-blur-sm hover:bg-neural/20 hover:border-neural/50 transition-all flex items-center gap-2"
            >
              {project.liveUrl.replace('https://www.', '').replace('/', '')}
              <span className="text-neural/70">{Icons.external}</span>
            </a>
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-transparent" />

          {/* Badges */}
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1.5 text-sm font-mono bg-neural/20 text-neural border border-neural/30 rounded-full backdrop-blur-sm">
                {project.subcategory}
              </span>
              <span className="px-3 py-1.5 text-sm font-mono bg-white/5 text-text-muted border border-white/10 rounded-full backdrop-blur-sm">
                {project.year}
              </span>
            </div>
            <span className="px-3 py-1.5 text-sm font-mono bg-white/5 text-text-muted border border-white/10 rounded-full backdrop-blur-sm">
              {project.duration}
            </span>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="sticky top-0 z-20 bg-abyss/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex gap-1 p-2">
            {(['overview', 'details', 'results'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all capitalize ${
                  activeTab === tab
                    ? 'bg-neural/20 text-neural border border-neural/30'
                    : 'text-text-secondary hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 md:p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Header */}
              <div>
                <p className="text-text-muted text-sm mb-2 font-mono">{project.client}</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.name}</h2>
                <p className="text-lg text-text-secondary leading-relaxed">{project.longDescription}</p>
              </div>

              {/* Stats Grid */}
              {project.stats && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="relative p-5 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 overflow-hidden group hover:border-neural/30 transition-colors"
                    >
                      {/* Background Accent */}
                      <div className={`absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 ${
                        index === 0 ? 'bg-neural/20' : index === 1 ? 'bg-gold/20' : 'bg-emerald-500/20'
                      }`} />

                      <div className="relative">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                          index === 0 ? 'bg-neural/20 text-neural' : index === 1 ? 'bg-gold/20 text-gold' : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {Icons[stat.icon]}
                        </div>
                        <p className={`text-3xl md:text-4xl font-bold mb-1 ${
                          index === 0 ? 'text-neural' : index === 1 ? 'text-gold' : 'text-emerald-400'
                        }`}>{stat.value}</p>
                        <p className="text-sm text-text-muted">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Technologies */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-neural" />
                  Technologies & Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 text-sm text-text-secondary border border-white/10 rounded-full bg-white/5 hover:border-neural/30 hover:text-neural transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-8">
              {/* Challenge */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-red-500/5 to-transparent border border-red-500/20">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  The Challenge
                </h3>
                <p className="text-text-secondary leading-relaxed">{project.challenge}</p>
              </div>

              {/* Solution */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-neural/5 to-transparent border border-neural/20">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-neural/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-neural" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  Our Solution
                </h3>
                <p className="text-text-secondary leading-relaxed">{project.solution}</p>
              </div>

              {/* Highlights */}
              {project.highlights && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    Key Deliverables
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                        <span className="w-5 h-5 rounded-full bg-neural/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-neural">{Icons.check}</span>
                        </span>
                        <span className="text-text-secondary text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'results' && (
            <div className="space-y-8">
              {/* Results Stats */}
              {project.stats && (
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Impact & Results</h3>
                  <p className="text-text-secondary">Measurable outcomes from our collaboration</p>
                </div>
              )}

              {project.stats && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {project.stats.map((stat, index) => (
                    <div key={stat.label} className="text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                      <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 ${
                        index === 0 ? 'bg-neural/20 text-neural' : index === 1 ? 'bg-gold/20 text-gold' : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {Icons[stat.icon]}
                      </div>
                      <p className={`text-5xl font-bold mb-2 ${
                        index === 0 ? 'text-neural' : index === 1 ? 'text-gold' : 'text-emerald-400'
                      }`}>{stat.value}</p>
                      <p className="text-text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Testimonial placeholder */}
              {project.testimonial && (
                <div className="p-8 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent border border-gold/20 text-center">
                  <svg className="w-10 h-10 text-gold/40 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-lg text-text-secondary italic mb-4">&ldquo;{project.testimonial.quote}&rdquo;</p>
                  <p className="text-white font-semibold">{project.testimonial.author}</p>
                  <p className="text-text-muted text-sm">{project.testimonial.role}</p>
                </div>
              )}
            </div>
          )}

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-white/10">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 text-center flex items-center justify-center gap-2"
            >
              Visit Live Site
              {Icons.external}
            </a>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary flex-1 text-center"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

