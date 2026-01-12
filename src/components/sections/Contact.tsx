'use client';

import { useState, useRef } from 'react';
import ScrollReveal from '@/components/animations/ScrollReveal';
import gsap from 'gsap';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type InquiryType = 'project' | 'consultation' | 'partnership' | 'question' | '';
type ProjectInterest = 'development' | 'consulting' | 'data-science' | '';
type Urgency = 'exploring' | 'planning' | 'ready' | 'urgent';
type PreferredContact = 'whatsapp' | 'email' | 'call';

interface ConversationData {
  inquiryType: InquiryType;
  projectInterest: ProjectInterest;
  name: string;
  company: string;
  email: string;
  phone: string;
  context: string;
  urgency: Urgency;
  preferredContact: PreferredContact;
  specificTopics: string[];
}

interface InquiryOption {
  id: InquiryType;
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

interface TopicOption {
  id: string;
  label: string;
  forTypes: InquiryType[];
}

// ============================================================================
// CONFIGURATION DATA
// ============================================================================

const inquiryTypes: InquiryOption[] = [
  {
    id: 'project',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Start a Project',
    description: 'I have a project idea and want to discuss development',
    gradient: 'from-neural to-neural/50',
  },
  {
    id: 'consultation',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Book Consultation',
    description: 'I need expert advice on strategy or technology',
    gradient: 'from-gold to-gold/50',
  },
  {
    id: 'partnership',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Explore Partnership',
    description: "I'm interested in collaboration or business opportunities",
    gradient: 'from-emerald-400 to-emerald-400/50',
  },
  {
    id: 'question',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Ask a Question',
    description: 'I have a general question or want to learn more',
    gradient: 'from-purple-400 to-purple-400/50',
  },
];

const projectInterests: { id: ProjectInterest; label: string; icon: React.ReactNode }[] = [
  {
    id: 'development',
    label: 'Software Development',
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    id: 'consulting',
    label: 'Strategic Consulting',
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    id: 'data-science',
    label: 'Data Science & AI',
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
];

const topicOptions: TopicOption[] = [
  { id: 'web-app', label: 'Web Application', forTypes: ['project', 'consultation'] },
  { id: 'mobile-app', label: 'Mobile App', forTypes: ['project', 'consultation'] },
  { id: 'desktop-app', label: 'Desktop Software', forTypes: ['project'] },
  { id: 'ai-ml', label: 'AI / Machine Learning', forTypes: ['project', 'consultation', 'question'] },
  { id: 'data-analytics', label: 'Data Analytics', forTypes: ['project', 'consultation'] },
  { id: 'digital-transform', label: 'Digital Transformation', forTypes: ['consultation', 'partnership'] },
  { id: 'tech-strategy', label: 'Technology Strategy', forTypes: ['consultation'] },
  { id: 'integration', label: 'System Integration', forTypes: ['project', 'consultation'] },
  { id: 'referral', label: 'Referral Program', forTypes: ['partnership'] },
  { id: 'reseller', label: 'Reseller Partnership', forTypes: ['partnership'] },
  { id: 'white-label', label: 'White Label Solutions', forTypes: ['partnership'] },
  { id: 'pricing', label: 'Pricing & Packages', forTypes: ['question'] },
  { id: 'process', label: 'Our Process', forTypes: ['question'] },
  { id: 'tech-stack', label: 'Technology Stack', forTypes: ['question'] },
  { id: 'case-studies', label: 'Case Studies', forTypes: ['question'] },
];

const urgencyOptions: { id: Urgency; label: string; description: string; icon: string }[] = [
  { id: 'exploring', label: 'Just Exploring', description: 'Learning about options', icon: '🔍' },
  { id: 'planning', label: 'Planning Phase', description: 'In the next few months', icon: '📋' },
  { id: 'ready', label: 'Ready to Start', description: 'Want to begin soon', icon: '🚀' },
  { id: 'urgent', label: 'Urgent Need', description: 'ASAP - high priority', icon: '⚡' },
];

const contactPreferences: { id: PreferredContact; label: string; icon: React.ReactNode; description: string }[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    description: 'Fastest response, chat instantly',
  },
  {
    id: 'email',
    label: 'Email',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    description: 'Detailed written response',
  },
  {
    id: 'call',
    label: 'Schedule Call',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    description: 'Book a discovery call',
  },
];

const initialData: ConversationData = {
  inquiryType: '',
  projectInterest: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  context: '',
  urgency: 'planning',
  preferredContact: 'whatsapp',
  specificTopics: [],
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Contact() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ConversationData>(initialData);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const totalSteps = 5;

  // Animate step transitions
  const animateStepChange = (direction: 'next' | 'prev') => {
    if (!contentRef.current || isAnimating) return;
    setIsAnimating(true);

    gsap.to(contentRef.current, {
      opacity: 0,
      x: direction === 'next' ? -30 : 30,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        gsap.fromTo(contentRef.current,
          { opacity: 0, x: direction === 'next' ? 30 : -30 },
          { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', onComplete: () => setIsAnimating(false) }
        );
      },
    });
  };

  const nextStep = () => {
    if (step < totalSteps) {
      animateStepChange('next');
      setTimeout(() => setStep(step + 1), 200);
    }
  };

  const prevStep = () => {
    if (step > 0) {
      animateStepChange('prev');
      setTimeout(() => setStep(step - 1), 200);
    }
  };

  const resetConversation = () => {
    setShowSuccess(false);
    setStep(0);
    setData(initialData);
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 0: return !!data.inquiryType;
      case 1: return data.inquiryType === 'question' || !!data.projectInterest || data.specificTopics.length > 0;
      case 2: return !!data.name.trim() && !!data.email.trim();
      case 3: return !!data.context.trim() || data.specificTopics.length > 0;
      case 4: return !!data.preferredContact;
      default: return true;
    }
  };

  const toggleTopic = (topicId: string) => {
    setData(prev => ({
      ...prev,
      specificTopics: prev.specificTopics.includes(topicId)
        ? prev.specificTopics.filter(t => t !== topicId)
        : [...prev.specificTopics, topicId],
    }));
  };

  // Generate WhatsApp message based on conversation
  const generateWhatsAppMessage = (): string => {
    const inquiryLabel = inquiryTypes.find(i => i.id === data.inquiryType)?.title || 'General Inquiry';
    const interestLabel = projectInterests.find(p => p.id === data.projectInterest)?.label || '';
    const urgencyLabel = urgencyOptions.find(u => u.id === data.urgency)?.label || '';
    const topics = data.specificTopics
      .map(id => topicOptions.find(t => t.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    let emoji = '💬';
    if (data.inquiryType === 'project') emoji = '🚀';
    else if (data.inquiryType === 'consultation') emoji = '💡';
    else if (data.inquiryType === 'partnership') emoji = '🤝';
    else if (data.inquiryType === 'question') emoji = '❓';

    const message = `
${emoji} *${inquiryLabel.toUpperCase()}*
━━━━━━━━━━━━━━━━━━━━

👤 *Contact Details:*
• Name: ${data.name}
${data.company ? `• Company: ${data.company}` : ''}
• Email: ${data.email}
${data.phone ? `• Phone: ${data.phone}` : ''}

${interestLabel ? `📌 *Interest Area:* ${interestLabel}\n` : ''}${topics ? `🏷️ *Topics:* ${topics}\n` : ''}
⏱️ *Timeline:* ${urgencyLabel}

📝 *Message:*
${data.context || 'No additional context provided.'}

━━━━━━━━━━━━━━━━━━━━
Sent via Sainpse Contact Form
    `.trim();

    return message;
  };

  const handleContactAction = () => {
    if (data.preferredContact === 'whatsapp') {
      const message = generateWhatsAppMessage();
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/27749442626?text=${encodedMessage}`, '_blank');
      setShowSuccess(true);
    } else if (data.preferredContact === 'email') {
      const subject = encodeURIComponent(`${inquiryTypes.find(i => i.id === data.inquiryType)?.title || 'Inquiry'} - ${data.name}`);
      const body = encodeURIComponent(generateWhatsAppMessage().replace(/\*/g, '').replace(/━/g, '-'));
      window.open(`mailto:hello@sainpse.com?subject=${subject}&body=${body}`, '_blank');
      setShowSuccess(true);
    } else {
      // For call, open WhatsApp with a call scheduling message
      const message = encodeURIComponent(`Hi! I'd like to schedule a discovery call.\n\nName: ${data.name}\nCompany: ${data.company || 'N/A'}\nEmail: ${data.email}\n\nPlease let me know your available times.`);
      window.open(`https://wa.me/27749442626?text=${message}`, '_blank');
      setShowSuccess(true);
    }
  };

  // Get relevant topics for current inquiry type
  const relevantTopics = topicOptions.filter(t =>
    data.inquiryType && t.forTypes.includes(data.inquiryType)
  );

  return (
    <section id="contact" className="relative py-24 md:py-32" aria-labelledby="contact-heading">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neural/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-gold/5 rounded-full blur-3xl" />
        {/* Animated gradient orbs */}
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-neural rounded-full animate-pulse opacity-40" />
        <div className="absolute top-2/3 left-1/3 w-1.5 h-1.5 bg-gold rounded-full animate-pulse opacity-30" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/4 left-1/2 w-1 h-1 bg-neural rounded-full animate-pulse opacity-20" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 text-sm font-mono text-gold border border-gold/30 rounded-full mb-6">
            LET'S CONNECT
          </span>
          <h2 id="contact-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Start a <span className="text-gradient-gold">Conversation</span>
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
            Tell us what you're looking for, and we'll guide you to the right solution
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column - Quick Contact */}
          <ScrollReveal direction="left" className="lg:col-span-4">
            <div className="glass rounded-3xl p-6 md:p-8 h-full">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-neural/10 flex items-center justify-center text-neural">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                Quick Connect
              </h3>

              {/* Direct WhatsApp */}
              <a
                href="https://wa.me/27749442626"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition-all group mb-4"
              >
                <span className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-white">Chat on WhatsApp</p>
                  <p className="text-sm text-text-secondary">Instant response</p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@sainpse.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-neural/10 border border-neural/30 hover:bg-neural/20 transition-all group mb-6"
              >
                <span className="w-12 h-12 rounded-xl bg-neural/20 flex items-center justify-center text-neural group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-white">hello@sainpse.com</p>
                  <p className="text-sm text-text-secondary">Email us directly</p>
                </div>
              </a>

              {/* Response Time */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-medium text-green-400">Online Now</span>
                </div>
                <p className="text-sm text-text-secondary">
                  Average response time: <span className="text-gold font-medium">~15 minutes</span>
                </p>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-sm text-text-muted mb-3">Connect with us</p>
                <div className="flex gap-3">
                  {[
                    { name: 'LinkedIn', icon: <LinkedInIcon /> },
                    { name: 'Twitter', icon: <TwitterIcon /> },
                    { name: 'GitHub', icon: <GitHubIcon /> },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href="#"
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-neural hover:border-neural/50 transition-all"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column - Conversation Wizard */}
          <ScrollReveal direction="right" className="lg:col-span-8">
            <div className="glass rounded-3xl overflow-hidden">
              {/* Progress Header */}
              {!showSuccess && (
                <div className="px-6 py-4 border-b border-white/10 bg-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {step > 0 && (
                        <button
                          onClick={prevStep}
                          className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:bg-white/20 transition-all"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      )}
                      <span className="text-sm text-text-secondary">
                        Step {step + 1} of {totalSteps}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {[...Array(totalSteps)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i < step ? 'w-6 bg-neural' : i === step ? 'w-8 bg-gold' : 'w-4 bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Content */}
              <div ref={contentRef} className="p-6 md:p-8 min-h-[400px]">
                {showSuccess ? (
                  <SuccessState onReset={resetConversation} preferredContact={data.preferredContact} />
                ) : (
                  <>
                    {step === 0 && <StepInquiryType data={data} setData={setData} />}
                    {step === 1 && <StepInterestArea data={data} setData={setData} relevantTopics={relevantTopics} toggleTopic={toggleTopic} />}
                    {step === 2 && <StepContactInfo data={data} setData={setData} />}
                    {step === 3 && <StepContext data={data} setData={setData} />}
                    {step === 4 && <StepPreference data={data} setData={setData} onSubmit={handleContactAction} />}
                  </>
                )}
              </div>

              {/* Footer Actions */}
              {!showSuccess && step < 4 && (
                <div className="px-6 py-4 border-t border-white/10 bg-white/5">
                  <button
                    onClick={nextStep}
                    disabled={!canProceed() || isAnimating}
                    className="w-full py-3 px-6 rounded-xl font-semibold bg-gradient-to-r from-neural to-gold text-abyss hover:shadow-lg hover:shadow-neural/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Continue
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// STEP COMPONENTS
// ============================================================================

interface StepProps {
  data: ConversationData;
  setData: React.Dispatch<React.SetStateAction<ConversationData>>;
}

function StepInquiryType({ data, setData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">How can we help you?</h3>
        <p className="text-text-secondary">Select what best describes your inquiry</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {inquiryTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setData(prev => ({ ...prev, inquiryType: type.id, specificTopics: [] }))}
            className={`
              relative p-5 rounded-2xl text-left transition-all duration-300 group
              ${data.inquiryType === type.id
                ? 'bg-gradient-to-br ' + type.gradient + ' ring-2 ring-white/30 shadow-lg'
                : 'bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10'
              }
            `}
          >
            <div className={`mb-3 ${data.inquiryType === type.id ? 'text-white' : 'text-text-secondary group-hover:text-white'}`}>
              {type.icon}
            </div>
            <h4 className={`font-semibold mb-1 ${data.inquiryType === type.id ? 'text-white' : 'text-white'}`}>
              {type.title}
            </h4>
            <p className={`text-sm ${data.inquiryType === type.id ? 'text-white/80' : 'text-text-secondary'}`}>
              {type.description}
            </p>
            {data.inquiryType === type.id && (
              <div className="absolute top-3 right-3">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

interface StepInterestProps extends StepProps {
  relevantTopics: TopicOption[];
  toggleTopic: (id: string) => void;
}

function StepInterestArea({ data, setData, relevantTopics, toggleTopic }: StepInterestProps) {
  const showInterests = data.inquiryType === 'project' || data.inquiryType === 'consultation';

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
          {data.inquiryType === 'project' && 'What type of project?'}
          {data.inquiryType === 'consultation' && 'What area needs attention?'}
          {data.inquiryType === 'partnership' && 'What interests you?'}
          {data.inquiryType === 'question' && 'What would you like to know?'}
        </h3>
        <p className="text-text-secondary">Select all that apply</p>
      </div>

      {/* Service Interest for Project/Consultation */}
      {showInterests && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {projectInterests.map((interest) => (
            <button
              key={interest.id}
              onClick={() => setData(prev => ({ ...prev, projectInterest: interest.id }))}
              className={`
                flex items-center gap-3 p-4 rounded-xl transition-all
                ${data.projectInterest === interest.id
                  ? 'bg-neural/20 border-2 border-neural text-neural'
                  : 'bg-white/5 border border-white/10 text-text-secondary hover:border-white/30'
                }
              `}
            >
              {interest.icon}
              <span className="font-medium text-sm">{interest.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Topic Tags */}
      <div>
        <p className="text-sm text-text-muted mb-3">
          {showInterests ? 'Specific areas of interest:' : 'Select topics:'}
        </p>
        <div className="flex flex-wrap gap-2">
          {relevantTopics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => toggleTopic(topic.id)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all
                ${data.specificTopics.includes(topic.id)
                  ? 'bg-gold text-abyss'
                  : 'bg-white/10 text-text-secondary hover:bg-white/20 hover:text-white'
                }
              `}
            >
              {topic.label}
              {data.specificTopics.includes(topic.id) && (
                <span className="ml-2">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepContactInfo({ data, setData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Let's get acquainted</h3>
        <p className="text-text-secondary">How should we address you?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Your Name <span className="text-neural">*</span>
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:border-neural transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            value={data.company}
            onChange={(e) => setData(prev => ({ ...prev, company: e.target.value }))}
            placeholder="Acme Inc."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:border-neural transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Email Address <span className="text-neural">*</span>
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData(prev => ({ ...prev, email: e.target.value }))}
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:border-neural transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => setData(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="+27 12 345 6789"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:border-neural transition-all"
          />
        </div>
      </div>
    </div>
  );
}

function StepContext({ data, setData }: StepProps) {
  const getPlaceholder = () => {
    switch (data.inquiryType) {
      case 'project':
        return 'Describe your project idea, goals, and any specific requirements...';
      case 'consultation':
        return 'What challenges are you facing? What outcomes are you hoping for?';
      case 'partnership':
        return 'Tell us about your organization and how you envision our collaboration...';
      case 'question':
        return 'What would you like to know about our services?';
      default:
        return 'Share any additional context that would help us understand your needs...';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Tell us more</h3>
        <p className="text-text-secondary">The more context, the better we can help</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Your Message
        </label>
        <textarea
          value={data.context}
          onChange={(e) => setData(prev => ({ ...prev, context: e.target.value }))}
          placeholder={getPlaceholder()}
          rows={5}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-muted focus:outline-none focus:border-neural transition-all resize-none"
        />
      </div>

      {/* Urgency Selection */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">
          When do you need this?
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {urgencyOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setData(prev => ({ ...prev, urgency: option.id }))}
              className={`
                p-3 rounded-xl text-center transition-all
                ${data.urgency === option.id
                  ? 'bg-neural/20 border-2 border-neural'
                  : 'bg-white/5 border border-white/10 hover:border-white/30'
                }
              `}
            >
              <span className="text-2xl mb-1 block">{option.icon}</span>
              <span className={`text-sm font-medium block ${data.urgency === option.id ? 'text-neural' : 'text-white'}`}>
                {option.label}
              </span>
              <span className="text-xs text-text-muted">{option.description}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface StepPreferenceProps extends StepProps {
  onSubmit: () => void;
}

function StepPreference({ data, setData, onSubmit }: StepPreferenceProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">How shall we connect?</h3>
        <p className="text-text-secondary">Choose your preferred contact method</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contactPreferences.map((pref) => (
          <button
            key={pref.id}
            onClick={() => setData(prev => ({ ...prev, preferredContact: pref.id }))}
            className={`
              relative p-6 rounded-2xl text-center transition-all
              ${data.preferredContact === pref.id
                ? pref.id === 'whatsapp'
                  ? 'bg-green-500/20 border-2 border-green-500 ring-2 ring-green-500/30'
                  : 'bg-neural/20 border-2 border-neural ring-2 ring-neural/30'
                : 'bg-white/5 border border-white/10 hover:border-white/30'
              }
            `}
          >
            <div className={`mx-auto mb-3 ${
              data.preferredContact === pref.id
                ? pref.id === 'whatsapp' ? 'text-green-400' : 'text-neural'
                : 'text-text-secondary'
            }`}>
              {pref.icon}
            </div>
            <h4 className="font-semibold text-white mb-1">{pref.label}</h4>
            <p className="text-xs text-text-muted">{pref.description}</p>
            {pref.id === 'whatsapp' && (
              <span className="absolute -top-2 -right-2 px-2 py-0.5 text-xs font-mono bg-green-500 text-white rounded-full">
                Fastest
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Summary Preview */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10 mt-8">
        <h4 className="text-sm font-medium text-text-secondary mb-3">Message Preview</h4>
        <div className="text-sm text-text-muted space-y-1">
          <p><span className="text-neural">Inquiry:</span> {inquiryTypes.find(i => i.id === data.inquiryType)?.title}</p>
          {data.projectInterest && (
            <p><span className="text-neural">Interest:</span> {projectInterests.find(p => p.id === data.projectInterest)?.label}</p>
          )}
          <p><span className="text-neural">Contact:</span> {data.name} ({data.email})</p>
          <p><span className="text-neural">Timeline:</span> {urgencyOptions.find(u => u.id === data.urgency)?.label}</p>
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={onSubmit}
        className={`
          w-full py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-3
          ${data.preferredContact === 'whatsapp'
            ? 'bg-green-500 hover:bg-green-400 text-white'
            : 'bg-gradient-to-r from-neural to-gold text-abyss hover:shadow-lg hover:shadow-neural/30'
          }
        `}
      >
        {data.preferredContact === 'whatsapp' && (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        )}
        {data.preferredContact === 'email' && (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {data.preferredContact === 'call' && (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {data.preferredContact === 'whatsapp' && 'Send via WhatsApp'}
        {data.preferredContact === 'email' && 'Open Email'}
        {data.preferredContact === 'call' && 'Request Callback'}
      </button>
    </div>
  );
}

interface SuccessStateProps {
  onReset: () => void;
  preferredContact: PreferredContact;
}

function SuccessState({ onReset, preferredContact }: SuccessStateProps) {
  return (
    <div className="text-center py-8">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-neural to-gold mb-6 animate-pulse">
        <svg className="w-10 h-10 text-abyss" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
        {preferredContact === 'whatsapp' && 'WhatsApp Opened!'}
        {preferredContact === 'email' && 'Email Ready!'}
        {preferredContact === 'call' && 'Request Sent!'}
      </h3>

      <p className="text-text-secondary max-w-md mx-auto mb-8">
        {preferredContact === 'whatsapp' && 'Your message is pre-filled in WhatsApp. Just hit send and we\'ll respond shortly!'}
        {preferredContact === 'email' && 'Your email client should open with your message ready. Send it and we\'ll get back to you!'}
        {preferredContact === 'call' && 'We\'ve received your callback request. Expect to hear from us within 24 hours.'}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onReset}
          className="px-6 py-3 rounded-xl font-medium bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
        >
          Start New Inquiry
        </button>
        <a
          href="https://wa.me/27749442626"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl font-medium bg-green-500 text-white hover:bg-green-400 transition-all inline-flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

// ============================================================================
// SOCIAL ICONS
// ============================================================================

function LinkedInIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

