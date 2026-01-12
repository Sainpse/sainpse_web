'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Types
interface QuoteFormData {
  projectType: 'website' | 'mobile' | 'desktop' | 'legacy' | '';
  projectName: string;
  companyName: string;
  email: string;
  phone: string;
  // Website specific
  websiteType?: 'landing' | 'ecommerce' | 'webapp' | 'portal' | 'blog';
  websitePages?: string;
  // Mobile specific
  mobilePlatform?: 'ios' | 'android' | 'both';
  mobileFeatures?: string[];
  // Desktop specific
  desktopPlatform?: 'windows' | 'mac' | 'linux' | 'cross-platform';
  desktopType?: 'utility' | 'enterprise' | 'creative' | 'pos';
  // Legacy specific
  legacySystem?: string;
  legacyGoal?: 'modernize' | 'migrate' | 'integrate' | 'rebuild';
  // Common
  features: string[];
  timeline: 'urgent' | 'normal' | 'flexible';
  budget: 'starter' | 'growth' | 'enterprise' | 'custom';
  additionalInfo: string;
}

interface QuoteEstimate {
  basePrice: number;
  featuresPrice: number;
  timelineMultiplier: number;
  total: number;
  timeline: string;
}

interface QuoteWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

// Minimal SVG Icons
const Icons = {
  website: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  mobile: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  desktop: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  legacy: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 12a9 9 0 1 1-9-9" />
      <path d="M21 3v6h-6" />
      <path d="M21 9l-7.5 7.5" />
    </svg>
  ),
  ios: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C8.5 2 6 5.5 6 9c0 4 3 7 3 11h6c0-4 3-7 3-11 0-3.5-2.5-7-6-7z" />
      <path d="M9 20v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1" />
      <path d="M12 2V0" />
    </svg>
  ),
  android: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
      <circle cx="9" cy="14" r="1" fill="currentColor" />
      <circle cx="15" cy="14" r="1" fill="currentColor" />
      <path d="M5 4l2 3M19 4l-2 3" />
    </svg>
  ),
  crossPlatform: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="2" width="8" height="12" rx="1" />
      <rect x="11" y="10" width="8" height="12" rx="1" />
      <path d="M9 16h2M15 8h2" />
    </svg>
  ),
  modernize: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  cloud: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  ),
  integrate: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="5" cy="12" r="3" />
      <circle cx="19" cy="12" r="3" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </svg>
  ),
  rebuild: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 20h20M5 20V8l7-5 7 5v12" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
};

const projectTypes = [
  { id: 'website', label: 'Website', icon: Icons.website, description: 'Modern web applications & sites' },
  { id: 'mobile', label: 'Mobile App', icon: Icons.mobile, description: 'iOS & Android applications' },
  { id: 'desktop', label: 'Desktop App', icon: Icons.desktop, description: 'Windows, Mac & Linux software' },
  { id: 'legacy', label: 'Legacy Modernization', icon: Icons.legacy, description: 'Upgrade existing systems' },
];

const websiteTypes = [
  { id: 'landing', label: 'Landing Page', basePrice: 5000 },
  { id: 'ecommerce', label: 'E-Commerce Store', basePrice: 15000 },
  { id: 'webapp', label: 'Web Application', basePrice: 25000 },
  { id: 'portal', label: 'Client Portal', basePrice: 20000 },
  { id: 'blog', label: 'Blog / Content Site', basePrice: 8000 },
];

const mobilePlatforms = [
  { id: 'ios', label: 'iOS Only', multiplier: 1 },
  { id: 'android', label: 'Android Only', multiplier: 1 },
  { id: 'both', label: 'iOS & Android', multiplier: 1.6 },
];

const desktopPlatforms = [
  { id: 'windows', label: 'Windows', multiplier: 1 },
  { id: 'mac', label: 'macOS', multiplier: 1 },
  { id: 'linux', label: 'Linux', multiplier: 1 },
  { id: 'cross-platform', label: 'Cross-Platform', multiplier: 1.4 },
];

const commonFeatures = {
  website: [
    { id: 'auth', label: 'User Authentication', price: 3000 },
    { id: 'payments', label: 'Payment Integration', price: 4000 },
    { id: 'cms', label: 'Content Management', price: 5000 },
    { id: 'analytics', label: 'Advanced Analytics', price: 2500 },
    { id: 'seo', label: 'SEO Optimization', price: 2000 },
    { id: 'api', label: 'API Integration', price: 4000 },
    { id: 'multilang', label: 'Multi-language Support', price: 3500 },
    { id: 'chat', label: 'Live Chat / Support', price: 2500 },
  ],
  mobile: [
    { id: 'push', label: 'Push Notifications', price: 2000 },
    { id: 'offline', label: 'Offline Mode', price: 4000 },
    { id: 'camera', label: 'Camera Integration', price: 2500 },
    { id: 'location', label: 'GPS / Location Services', price: 3000 },
    { id: 'payments', label: 'In-App Payments', price: 5000 },
    { id: 'social', label: 'Social Login', price: 2000 },
    { id: 'biometric', label: 'Biometric Auth', price: 3000 },
    { id: 'ar', label: 'AR Features', price: 8000 },
  ],
  desktop: [
    { id: 'database', label: 'Local Database', price: 3000 },
    { id: 'sync', label: 'Cloud Sync', price: 5000 },
    { id: 'updates', label: 'Auto Updates', price: 2500 },
    { id: 'licensing', label: 'License Management', price: 4000 },
    { id: 'reports', label: 'Report Generation', price: 3500 },
    { id: 'hardware', label: 'Hardware Integration', price: 6000 },
    { id: 'plugins', label: 'Plugin System', price: 5000 },
    { id: 'encryption', label: 'Data Encryption', price: 3000 },
  ],
  legacy: [
    { id: 'audit', label: 'System Audit', price: 5000 },
    { id: 'migration', label: 'Data Migration', price: 8000 },
    { id: 'api', label: 'API Layer Creation', price: 6000 },
    { id: 'ui', label: 'UI Modernization', price: 10000 },
    { id: 'cloud', label: 'Cloud Migration', price: 12000 },
    { id: 'security', label: 'Security Upgrade', price: 7000 },
    { id: 'docs', label: 'Documentation', price: 4000 },
    { id: 'training', label: 'Team Training', price: 5000 },
  ],
};

const budgetRanges = [
  { id: 'starter', label: 'Starter', range: 'R50,000 - R150,000', multiplier: 0.8 },
  { id: 'growth', label: 'Growth', range: 'R150,000 - R350,000', multiplier: 1 },
  { id: 'enterprise', label: 'Enterprise', range: 'R350,000 - R750,000', multiplier: 1.3 },
  { id: 'custom', label: 'Custom Budget', range: 'Let\'s discuss', multiplier: 1 },
];

const timelines = [
  { id: 'urgent', label: 'Urgent', description: '< 1 month', multiplier: 1.5 },
  { id: 'normal', label: 'Standard', description: '1-3 months', multiplier: 1 },
  { id: 'flexible', label: 'Flexible', description: '3+ months', multiplier: 0.9 },
];

const initialFormData: QuoteFormData = {
  projectType: '',
  projectName: '',
  companyName: '',
  email: '',
  phone: '',
  features: [],
  timeline: 'normal',
  budget: 'growth',
  additionalInfo: '',
};

export default function QuoteWizard({ isOpen, onClose }: QuoteWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<QuoteFormData>(initialFormData);
  const [quote, setQuote] = useState<QuoteEstimate | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalSteps = 5;

  // Animation for modal open/close
  useEffect(() => {
    if (isOpen && modalRef.current) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(
        modalRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        contentRef.current,
        { scale: 0.9, y: 50, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'back.out(1.7)' }
      );
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Step transition animation
  const animateStepChange = (direction: 'next' | 'prev') => {
    if (!contentRef.current || isAnimating) return;
    setIsAnimating(true);

    const xOffset = direction === 'next' ? -50 : 50;
    gsap.to('.step-content', {
      x: xOffset,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        gsap.fromTo(
          '.step-content',
          { x: -xOffset, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out', onComplete: () => setIsAnimating(false) }
        );
      },
    });
  };

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        setStep(1);
        setFormData(initialFormData);
        setQuote(null);
        onClose();
      },
    });
  };

  const nextStep = () => {
    if (step < totalSteps) {
      animateStepChange('next');
      setTimeout(() => setStep(step + 1), 200);
    } else {
      calculateQuote();
    }
  };

  const prevStep = () => {
    if (step > 1) {
      animateStepChange('prev');
      setTimeout(() => setStep(step - 1), 200);
    }
  };

  const calculateQuote = () => {
    let basePrice = 0;
    let featuresPrice = 0;

    // Base price by project type
    if (formData.projectType === 'website' && formData.websiteType) {
      const websiteConfig = websiteTypes.find(w => w.id === formData.websiteType);
      basePrice = websiteConfig?.basePrice || 15000;
    } else if (formData.projectType === 'mobile') {
      basePrice = 35000;
      const platform = mobilePlatforms.find(p => p.id === formData.mobilePlatform);
      basePrice *= platform?.multiplier || 1;
    } else if (formData.projectType === 'desktop') {
      basePrice = 30000;
      const platform = desktopPlatforms.find(p => p.id === formData.desktopPlatform);
      basePrice *= platform?.multiplier || 1;
    } else if (formData.projectType === 'legacy') {
      basePrice = 5000;
    }

    // Features price
    const featureList = commonFeatures[formData.projectType as keyof typeof commonFeatures] || [];
    formData.features.forEach(featureId => {
      const feature = featureList.find(f => f.id === featureId);
      if (feature) featuresPrice += feature.price;
    });

    // Timeline multiplier
    const timelineConfig = timelines.find(t => t.id === formData.timeline);
    const timelineMultiplier = timelineConfig?.multiplier || 1;

    // Budget adjustment
    const budgetConfig = budgetRanges.find(b => b.id === formData.budget);
    const budgetMultiplier = budgetConfig?.multiplier || 1;

    const subtotal = (basePrice + featuresPrice) * timelineMultiplier * budgetMultiplier;

    setQuote({
      basePrice,
      featuresPrice,
      timelineMultiplier,
      total: Math.round(subtotal),
      timeline: timelineConfig?.description || '1-3 months',
    });

    animateStepChange('next');
    setTimeout(() => setStep(6), 200); // Quote display step
  };

  const sendToWhatsApp = () => {
    const projectTypeLabel = projectTypes.find(p => p.id === formData.projectType)?.label || formData.projectType;
    const selectedFeatures = formData.features.join(', ');

    const message = `
🚀 *NEW QUOTE REQUEST - Sainpse Emergence*

📋 *Project Details:*
• Type: ${projectTypeLabel}
• Name: ${formData.projectName}
• Company: ${formData.companyName}

👤 *Contact:*
• Email: ${formData.email}
• Phone: ${formData.phone}

⚙️ *Requirements:*
• Features: ${selectedFeatures || 'None selected'}
• Timeline: ${timelines.find(t => t.id === formData.timeline)?.label}
• Budget Range: ${budgetRanges.find(b => b.id === formData.budget)?.range}

💰 *Estimated Quote:*
• Base: R${quote?.basePrice.toLocaleString()}
• Features: R${quote?.featuresPrice.toLocaleString()}
• Total: R${quote?.total.toLocaleString()}

📝 *Additional Notes:*
${formData.additionalInfo || 'None'}

⚠️ This is an automated estimate. Final pricing will be confirmed after initial consultation.
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/27749442626?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const toggleFeature = (featureId: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId],
    }));
  };

  if (!isOpen) return null;

  const canProceed = () => {
    switch (step) {
      case 1: return !!formData.projectType;
      case 2: return !!formData.projectName && !!formData.email;
      case 3: return true; // Type-specific questions
      case 4: return formData.features.length > 0;
      case 5: return !!formData.timeline && !!formData.budget;
      default: return true;
    }
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-abyss/90 backdrop-blur-sm"
      onClick={(e) => e.target === modalRef.current && handleClose()}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass rounded-3xl"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-white transition-all z-10"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Progress Bar */}
        {step <= totalSteps && (
          <div className="p-6 pb-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono text-neural">Step {step} of {totalSteps}</span>
              <span className="text-sm text-text-secondary">{Math.round((step / totalSteps) * 100)}%</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-neural to-gold transition-all duration-500 ease-out"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-6 step-content">
          {step === 1 && <StepProjectType formData={formData} setFormData={setFormData} />}
          {step === 2 && <StepBasicInfo formData={formData} setFormData={setFormData} />}
          {step === 3 && <StepTypeSpecific formData={formData} setFormData={setFormData} />}
          {step === 4 && <StepFeatures formData={formData} toggleFeature={toggleFeature} />}
          {step === 5 && <StepTimeline formData={formData} setFormData={setFormData} />}
          {step === 6 && quote && (
            <StepQuote
              formData={formData}
              quote={quote}
              onSendWhatsApp={sendToWhatsApp}
              onClose={handleClose}
            />
          )}
        </div>

        {/* Navigation */}
        {step <= totalSteps && (
          <div className="p-6 pt-0 flex gap-4">
            {step > 1 && (
              <button
                onClick={prevStep}
                disabled={isAnimating}
                className="flex-1 py-3 px-6 rounded-xl font-semibold bg-white/5 text-text-secondary hover:bg-white/10 transition-all"
              >
                ← Back
              </button>
            )}
            <button
              onClick={nextStep}
              disabled={!canProceed() || isAnimating}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                canProceed()
                  ? 'bg-neural text-abyss hover:shadow-lg hover:shadow-neural/30'
                  : 'bg-white/10 text-text-secondary cursor-not-allowed'
              }`}
            >
              {step === totalSteps ? 'Generate Quote ✨' : 'Continue →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Step Components
interface StepProps {
  formData: QuoteFormData;
  setFormData: React.Dispatch<React.SetStateAction<QuoteFormData>>;
}

function StepProjectType({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">What are we building?</h2>
        <p className="text-text-secondary">Select the type of project you need</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projectTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setFormData(prev => ({ ...prev, projectType: type.id as QuoteFormData['projectType'], features: [] }))}
            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 ${
              formData.projectType === type.id
                ? 'border-neural bg-neural/10 shadow-lg shadow-neural/20'
                : 'border-white/10 hover:border-white/30 bg-white/5'
            }`}
          >
            <span className={`mb-3 block ${formData.projectType === type.id ? 'text-neural' : 'text-text-secondary'}`}>
              {type.icon}
            </span>
            <h3 className="text-lg font-bold text-white mb-1">{type.label}</h3>
            <p className="text-sm text-text-secondary">{type.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepBasicInfo({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Tell us about your project</h2>
        <p className="text-text-secondary">Basic details to get started</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Project Name *</label>
          <input
            type="text"
            value={formData.projectName}
            onChange={(e) => setFormData(prev => ({ ...prev, projectName: e.target.value }))}
            placeholder="e.g., Customer Portal"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural focus:ring-1 focus:ring-neural transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Company Name</label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
            placeholder="e.g., Acme Corp"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural focus:ring-1 focus:ring-neural transition-all"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural focus:ring-1 focus:ring-neural transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+27 XX XXX XXXX"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural focus:ring-1 focus:ring-neural transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StepTypeSpecific({ formData, setFormData }: StepProps) {
  const renderWebsiteOptions = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">What type of website?</h2>
        <p className="text-text-secondary">Choose the category that best fits</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {websiteTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setFormData(prev => ({ ...prev, websiteType: type.id as QuoteFormData['websiteType'] }))}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              formData.websiteType === type.id
                ? 'border-neural bg-neural/10'
                : 'border-white/10 hover:border-white/30 bg-white/5'
            }`}
          >
            <h3 className="font-semibold text-white">{type.label}</h3>
            <p className="text-sm text-text-secondary">From R{type.basePrice.toLocaleString()}</p>
          </button>
        ))}
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Estimated number of pages</label>
        <input
          type="text"
          value={formData.websitePages || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, websitePages: e.target.value }))}
          placeholder="e.g., 5-10 pages"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural transition-all"
        />
      </div>
    </div>
  );

  const renderMobileOptions = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Which platforms?</h2>
        <p className="text-text-secondary">Select your target platforms</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {mobilePlatforms.map((platform) => (
          <button
            key={platform.id}
            onClick={() => setFormData(prev => ({ ...prev, mobilePlatform: platform.id as QuoteFormData['mobilePlatform'] }))}
            className={`p-4 rounded-xl border-2 text-center transition-all ${
              formData.mobilePlatform === platform.id
                ? 'border-neural bg-neural/10'
                : 'border-white/10 hover:border-white/30 bg-white/5'
            }`}
          >
            <span className={`mb-2 flex justify-center ${formData.mobilePlatform === platform.id ? 'text-neural' : 'text-text-secondary'}`}>
              {platform.id === 'ios' ? Icons.ios : platform.id === 'android' ? Icons.android : Icons.crossPlatform}
            </span>
            <h3 className="font-semibold text-white">{platform.label}</h3>
          </button>
        ))}
      </div>
    </div>
  );

  const renderDesktopOptions = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Target platform?</h2>
        <p className="text-text-secondary">Select the operating system(s)</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {desktopPlatforms.map((platform) => (
          <button
            key={platform.id}
            onClick={() => setFormData(prev => ({ ...prev, desktopPlatform: platform.id as QuoteFormData['desktopPlatform'] }))}
            className={`p-4 rounded-xl border-2 text-center transition-all ${
              formData.desktopPlatform === platform.id
                ? 'border-neural bg-neural/10'
                : 'border-white/10 hover:border-white/30 bg-white/5'
            }`}
          >
            <h3 className="font-semibold text-white">{platform.label}</h3>
          </button>
        ))}
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Application type</label>
        <select
          value={formData.desktopType || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, desktopType: e.target.value as QuoteFormData['desktopType'] }))}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-neural transition-all"
        >
          <option value="">Select type...</option>
          <option value="utility">Utility Tool</option>
          <option value="enterprise">Enterprise Software</option>
          <option value="creative">Creative Application</option>
          <option value="pos">POS / Retail System</option>
        </select>
      </div>
    </div>
  );

  const renderLegacyOptions = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Legacy System Details</h2>
        <p className="text-text-secondary">Tell us about your current system</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Current system description</label>
        <textarea
          value={formData.legacySystem || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, legacySystem: e.target.value }))}
          placeholder="Describe your existing system (technology, age, main issues...)"
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural transition-all resize-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Primary goal</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'modernize', label: 'Modernize UI/UX', icon: Icons.modernize },
            { id: 'migrate', label: 'Cloud Migration', icon: Icons.cloud },
            { id: 'integrate', label: 'API Integration', icon: Icons.integrate },
            { id: 'rebuild', label: 'Complete Rebuild', icon: Icons.rebuild },
          ].map((goal) => (
            <button
              key={goal.id}
              onClick={() => setFormData(prev => ({ ...prev, legacyGoal: goal.id as QuoteFormData['legacyGoal'] }))}
              className={`p-3 rounded-xl border-2 text-sm transition-all flex items-center gap-2 ${
                formData.legacyGoal === goal.id
                  ? 'border-neural bg-neural/10'
                  : 'border-white/10 hover:border-white/30 bg-white/5'
              }`}
            >
              <span className={formData.legacyGoal === goal.id ? 'text-neural' : 'text-text-secondary'}>
                {goal.icon}
              </span>
              <span className="text-white">{goal.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  switch (formData.projectType) {
    case 'website': return renderWebsiteOptions();
    case 'mobile': return renderMobileOptions();
    case 'desktop': return renderDesktopOptions();
    case 'legacy': return renderLegacyOptions();
    default: return <div className="text-center text-text-secondary">Please select a project type first</div>;
  }
}


interface StepFeaturesProps {
  formData: QuoteFormData;
  toggleFeature: (featureId: string) => void;
}

function StepFeatures({ formData, toggleFeature }: StepFeaturesProps) {
  const features = commonFeatures[formData.projectType as keyof typeof commonFeatures] || [];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Select Features</h2>
        <p className="text-text-secondary">Choose the capabilities you need</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {features.map((feature) => (
          <button
            key={feature.id}
            onClick={() => toggleFeature(feature.id)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              formData.features.includes(feature.id)
                ? 'border-neural bg-neural/10'
                : 'border-white/10 hover:border-white/30 bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-white">{feature.label}</span>
              <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                formData.features.includes(feature.id)
                  ? 'border-neural bg-neural text-abyss'
                  : 'border-white/30'
              }`}>
                {formData.features.includes(feature.id) && (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
            </div>
            <p className="text-sm text-text-secondary mt-1">+R{feature.price.toLocaleString()}</p>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-neural/10 border border-neural/30">
        <div className="flex items-center justify-between">
          <span className="text-text-secondary">Selected features:</span>
          <span className="font-mono text-neural">{formData.features.length}</span>
        </div>
      </div>
    </div>
  );
}

function StepTimeline({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Timeline & Budget</h2>
        <p className="text-text-secondary">Help us understand your constraints</p>
      </div>

      {/* Timeline Selection */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">Project Timeline</label>
        <div className="grid grid-cols-3 gap-3">
          {timelines.map((timeline) => (
            <button
              key={timeline.id}
              onClick={() => setFormData(prev => ({ ...prev, timeline: timeline.id as QuoteFormData['timeline'] }))}
              className={`p-4 rounded-xl border-2 text-center transition-all ${
                formData.timeline === timeline.id
                  ? 'border-neural bg-neural/10'
                  : 'border-white/10 hover:border-white/30 bg-white/5'
              }`}
            >
              <h3 className="font-semibold text-white">{timeline.label}</h3>
              <p className="text-xs text-text-secondary mt-1">{timeline.description}</p>
              {timeline.id === 'urgent' && (
                <span className="inline-block mt-2 text-xs text-gold">+50% rush fee</span>
              )}
              {timeline.id === 'flexible' && (
                <span className="inline-block mt-2 text-xs text-green-400">-10% discount</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Selection */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">Budget Range</label>
        <div className="grid grid-cols-2 gap-3">
          {budgetRanges.map((budget) => (
            <button
              key={budget.id}
              onClick={() => setFormData(prev => ({ ...prev, budget: budget.id as QuoteFormData['budget'] }))}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                formData.budget === budget.id
                  ? 'border-gold bg-gold/10'
                  : 'border-white/10 hover:border-white/30 bg-white/5'
              }`}
            >
              <h3 className="font-semibold text-white">{budget.label}</h3>
              <p className="text-sm text-text-secondary">{budget.range}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Additional Details (Optional)</label>
        <textarea
          value={formData.additionalInfo}
          onChange={(e) => setFormData(prev => ({ ...prev, additionalInfo: e.target.value }))}
          placeholder="Any specific requirements, integrations, or concerns..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-neural transition-all resize-none"
        />
      </div>
    </div>
  );
}

interface StepQuoteProps {
  formData: QuoteFormData;
  quote: QuoteEstimate;
  onSendWhatsApp: () => void;
  onClose: () => void;
}

function StepQuote({ formData, quote, onSendWhatsApp, onClose }: StepQuoteProps) {
  const projectTypeLabel = projectTypes.find(p => p.id === formData.projectType)?.label || 'Project';

  return (
    <div className="space-y-6">
      {/* Success Animation */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-neural to-gold mb-4 animate-pulse">
          <svg className="w-10 h-10 text-abyss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Your Quote is Ready!</h2>
        <p className="text-text-secondary">{projectTypeLabel} for {formData.companyName || formData.projectName}</p>
      </div>

      {/* Quote Card */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-br from-neural/20 to-gold/10 border border-neural/30 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-neural/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold/10 rounded-full blur-2xl" />

        <div className="relative space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-text-secondary">Base Development</span>
            <span className="font-mono text-white">R{quote.basePrice.toLocaleString()}</span>
          </div>

          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-text-secondary">Features ({formData.features.length})</span>
            <span className="font-mono text-white">R{quote.featuresPrice.toLocaleString()}</span>
          </div>

          {quote.timelineMultiplier !== 1 && (
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <span className="text-text-secondary">Timeline Adjustment</span>
              <span className={`font-mono ${quote.timelineMultiplier > 1 ? 'text-gold' : 'text-green-400'}`}>
                {quote.timelineMultiplier > 1 ? '+' : ''}{Math.round((quote.timelineMultiplier - 1) * 100)}%
              </span>
            </div>
          )}

          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-semibold text-white">Estimated Total</span>
            <span className="text-2xl font-bold text-gradient-neural">R{quote.total.toLocaleString()}</span>
          </div>

          <div className="text-center text-sm text-text-secondary mt-2">
            Estimated delivery: {quote.timeline}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 rounded-xl bg-gold/10 border border-gold/30">
        <div className="flex gap-3">
          <span className="text-gold text-xl">⚠️</span>
          <div className="text-sm text-text-secondary">
            <p className="font-medium text-gold mb-1">Important Notice</p>
            <p>This is an automated estimate. Final pricing may differ based on detailed requirements discussed during our initial consultation. This quote is non-binding.</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={onSendWhatsApp}
          className="w-full py-4 px-6 rounded-xl font-semibold bg-green-500 hover:bg-green-400 text-white transition-all flex items-center justify-center gap-3 group"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span>Send to WhatsApp</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>

        <button
          onClick={onClose}
          className="w-full py-3 px-6 rounded-xl font-semibold bg-white/5 hover:bg-white/10 text-text-secondary transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}