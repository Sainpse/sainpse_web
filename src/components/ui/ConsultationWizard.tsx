'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Types
interface ConsultationFormData {
  serviceType: 'strategy' | 'transformation' | 'optimization' | 'workshop' | '';
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  companySize: 'startup' | 'small' | 'medium' | 'enterprise' | '';
  industry: string;
  currentChallenges: string[];
  preferredDate: string;
  preferredTime: 'morning' | 'afternoon' | 'evening' | '';
  urgency: 'asap' | 'this-week' | 'this-month' | 'flexible';
  additionalInfo: string;
}

interface ConsultationWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

// Minimal SVG Icons
const Icons = {
  strategy: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  transformation: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 12a9 9 0 1 1-9-9" />
      <path d="M21 3v6h-6" />
      <path d="M12 12l4-4" />
    </svg>
  ),
  optimization: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20V10M18 20V4M6 20v-4" />
    </svg>
  ),
  workshop: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

const serviceTypes = [
  { id: 'strategy', label: 'Technology Strategy', icon: Icons.strategy, description: 'Define your tech roadmap' },
  { id: 'transformation', label: 'Digital Transformation', icon: Icons.transformation, description: 'Modernize your business' },
  { id: 'optimization', label: 'Process Optimization', icon: Icons.optimization, description: 'Streamline operations' },
  { id: 'workshop', label: 'Innovation Workshop', icon: Icons.workshop, description: 'Collaborative ideation' },
];

const companySizes = [
  { id: 'startup', label: 'Startup', description: '1-10 employees' },
  { id: 'small', label: 'Small Business', description: '11-50 employees' },
  { id: 'medium', label: 'Mid-Size', description: '51-200 employees' },
  { id: 'enterprise', label: 'Enterprise', description: '200+ employees' },
];

const challenges = [
  { id: 'tech-debt', label: 'Technical Debt' },
  { id: 'scalability', label: 'Scalability Issues' },
  { id: 'integration', label: 'System Integration' },
  { id: 'automation', label: 'Process Automation' },
  { id: 'security', label: 'Security Concerns' },
  { id: 'talent', label: 'Tech Talent Gap' },
  { id: 'data', label: 'Data Management' },
  { id: 'cloud', label: 'Cloud Migration' },
];

const timeSlots = [
  { id: 'morning', label: 'Morning', description: '9:00 - 12:00' },
  { id: 'afternoon', label: 'Afternoon', description: '13:00 - 17:00' },
  { id: 'evening', label: 'Evening', description: '17:00 - 19:00' },
];

const urgencyOptions = [
  { id: 'asap', label: 'ASAP', description: 'Within 48 hours' },
  { id: 'this-week', label: 'This Week', description: 'Within 7 days' },
  { id: 'this-month', label: 'This Month', description: 'Within 30 days' },
  { id: 'flexible', label: 'Flexible', description: 'No rush' },
];

const initialFormData: ConsultationFormData = {
  serviceType: '',
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  companySize: '',
  industry: '',
  currentChallenges: [],
  preferredDate: '',
  preferredTime: '',
  urgency: 'this-week',
  additionalInfo: '',
};

export default function ConsultationWizard({ isOpen, onClose }: ConsultationWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ConsultationFormData>(initialFormData);
  const [isAnimating, setIsAnimating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalSteps = 4;

  // Animation for modal open/close
  useEffect(() => {
    if (isOpen && modalRef.current) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo(contentRef.current, { scale: 0.9, y: 50, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'back.out(1.7)' });
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Step transition animation
  const animateStepChange = (direction: 'next' | 'prev') => {
    if (!contentRef.current || isAnimating) return;
    setIsAnimating(true);
    const xOffset = direction === 'next' ? -50 : 50;
    gsap.to('.step-content', {
      x: xOffset, opacity: 0, duration: 0.2, ease: 'power2.in',
      onComplete: () => {
        gsap.fromTo('.step-content', { x: -xOffset, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out', onComplete: () => setIsAnimating(false) });
      },
    });
  };

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0, duration: 0.2,
      onComplete: () => { setStep(1); setFormData(initialFormData); onClose(); },
    });
  };

  const nextStep = () => {
    if (step < totalSteps) {
      animateStepChange('next');
      setTimeout(() => setStep(step + 1), 200);
    } else {
      sendToWhatsApp();
    }
  };

  const prevStep = () => {
    if (step > 1) {
      animateStepChange('prev');
      setTimeout(() => setStep(step - 1), 200);
    }
  };

  const sendToWhatsApp = () => {
    const serviceLabel = serviceTypes.find(s => s.id === formData.serviceType)?.label || formData.serviceType;
    const sizeLabel = companySizes.find(s => s.id === formData.companySize)?.label || formData.companySize;
    const selectedChallenges = formData.currentChallenges.map(c => challenges.find(ch => ch.id === c)?.label).join(', ');
    const timeLabel = timeSlots.find(t => t.id === formData.preferredTime)?.label || formData.preferredTime;
    const urgencyLabel = urgencyOptions.find(u => u.id === formData.urgency)?.label || formData.urgency;

    const message = `
🎯 *CONSULTATION REQUEST - Sainpse Emergence*

📋 *Service Details:*
• Service: ${serviceLabel}
• Company: ${formData.companyName}
• Industry: ${formData.industry || 'Not specified'}
• Company Size: ${sizeLabel}

👤 *Contact:*
• Name: ${formData.contactName}
• Email: ${formData.email}
• Phone: ${formData.phone}

🎯 *Current Challenges:*
${selectedChallenges || 'None specified'}

📅 *Scheduling:*
• Preferred Date: ${formData.preferredDate || 'Flexible'}
• Preferred Time: ${timeLabel || 'Flexible'}
• Urgency: ${urgencyLabel}

📝 *Additional Notes:*
${formData.additionalInfo || 'None'}

Looking forward to discussing how we can help transform your business!
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/27749442626?text=${encodedMessage}`, '_blank');
  };

  const toggleChallenge = (challengeId: string) => {
    setFormData(prev => ({
      ...prev,
      currentChallenges: prev.currentChallenges.includes(challengeId)
        ? prev.currentChallenges.filter(c => c !== challengeId)
        : [...prev.currentChallenges, challengeId],
    }));
  };

  if (!isOpen) return null;

  const canProceed = () => {
    switch (step) {
      case 1: return !!formData.serviceType;
      case 2: return !!formData.contactName && !!formData.email && !!formData.companyName;
      case 3: return formData.currentChallenges.length > 0;
      case 4: return !!formData.urgency;
      default: return true;
    }
  };

  return (
    <div ref={modalRef} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-abyss/90 backdrop-blur-sm" onClick={(e) => e.target === modalRef.current && handleClose()}>
      <div ref={contentRef} className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass rounded-3xl">
        {/* Close Button */}
        <button onClick={handleClose} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-white transition-all z-10" aria-label="Close">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {/* Progress Bar */}
        <div className="p-6 pb-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-mono text-gold">Step {step} of {totalSteps}</span>
            <span className="text-sm text-text-secondary">{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-gold to-neural transition-all duration-500 ease-out" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 step-content">
          {step === 1 && <StepServiceType formData={formData} setFormData={setFormData} />}
          {step === 2 && <StepCompanyInfo formData={formData} setFormData={setFormData} />}
          {step === 3 && <StepChallenges formData={formData} toggleChallenge={toggleChallenge} />}
          {step === 4 && <StepScheduling formData={formData} setFormData={setFormData} />}
        </div>

        {/* Navigation */}
        <div className="p-6 pt-0 flex gap-4">
          {step > 1 && (
            <button onClick={prevStep} disabled={isAnimating} className="flex-1 py-3 px-6 rounded-xl font-semibold bg-white/5 text-text-secondary hover:bg-white/10 transition-all">← Back</button>
          )}
          <button onClick={nextStep} disabled={!canProceed() || isAnimating} className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${canProceed() ? 'bg-gold text-abyss hover:shadow-lg hover:shadow-gold/30' : 'bg-white/10 text-text-secondary cursor-not-allowed'}`}>
            {step === totalSteps ? 'Send to WhatsApp ✨' : 'Continue →'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Step Components
interface StepProps {
  formData: ConsultationFormData;
  setFormData: React.Dispatch<React.SetStateAction<ConsultationFormData>>;
}

function StepServiceType({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">What can we help with?</h2>
        <p className="text-text-secondary">Select the type of consulting service</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {serviceTypes.map((type) => (
          <button key={type.id} onClick={() => setFormData(prev => ({ ...prev, serviceType: type.id as ConsultationFormData['serviceType'] }))}
            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 ${formData.serviceType === type.id ? 'border-gold bg-gold/10 shadow-lg shadow-gold/20' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>
            <span className={`mb-3 block ${formData.serviceType === type.id ? 'text-gold' : 'text-text-secondary'}`}>{type.icon}</span>
            <h3 className="text-lg font-bold text-white mb-1">{type.label}</h3>
            <p className="text-sm text-text-secondary">{type.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}


function StepCompanyInfo({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Tell us about your company</h2>
        <p className="text-text-secondary">Help us understand your organization</p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Your Name *</label>
            <input type="text" value={formData.contactName} onChange={(e) => setFormData(prev => ({ ...prev, contactName: e.target.value }))} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Company Name *</label>
            <input type="text" value={formData.companyName} onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))} placeholder="Acme Corp" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Email *</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Phone</label>
            <input type="tel" value={formData.phone} onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))} placeholder="+27 XX XXX XXXX" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Industry</label>
          <input type="text" value={formData.industry} onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))} placeholder="e.g., Finance, Healthcare, Retail" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">Company Size</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {companySizes.map((size) => (
              <button key={size.id} onClick={() => setFormData(prev => ({ ...prev, companySize: size.id as ConsultationFormData['companySize'] }))}
                className={`p-3 rounded-xl border-2 text-center transition-all ${formData.companySize === size.id ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>
                <h4 className="font-medium text-white text-sm">{size.label}</h4>
                <p className="text-xs text-text-secondary">{size.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface StepChallengesProps {
  formData: ConsultationFormData;
  toggleChallenge: (challengeId: string) => void;
}

function StepChallenges({ formData, toggleChallenge }: StepChallengesProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">What challenges are you facing?</h2>
        <p className="text-text-secondary">Select all that apply</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {challenges.map((challenge) => (
          <button key={challenge.id} onClick={() => toggleChallenge(challenge.id)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${formData.currentChallenges.includes(challenge.id) ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>
            <div className="flex items-center justify-between">
              <span className="font-medium text-white">{challenge.label}</span>
              <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${formData.currentChallenges.includes(challenge.id) ? 'border-gold bg-gold text-abyss' : 'border-white/30'}`}>
                {formData.currentChallenges.includes(challenge.id) && (<svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>)}
              </span>
            </div>
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-gold/10 border border-gold/30">
        <div className="flex items-center justify-between">
          <span className="text-text-secondary">Selected challenges:</span>
          <span className="font-mono text-gold">{formData.currentChallenges.length}</span>
        </div>
      </div>
    </div>
  );
}

function StepScheduling({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Schedule Your Consultation</h2>
        <p className="text-text-secondary">When would you like to meet?</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">Urgency</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {urgencyOptions.map((option) => (
            <button key={option.id} onClick={() => setFormData(prev => ({ ...prev, urgency: option.id as ConsultationFormData['urgency'] }))}
              className={`p-3 rounded-xl border-2 text-center transition-all ${formData.urgency === option.id ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>
              <h4 className="font-medium text-white text-sm">{option.label}</h4>
              <p className="text-xs text-text-secondary">{option.description}</p>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Preferred Date (Optional)</label>
        <input type="date" value={formData.preferredDate} onChange={(e) => setFormData(prev => ({ ...prev, preferredDate: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold transition-all" />
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">Preferred Time Slot</label>
        <div className="grid grid-cols-3 gap-3">
          {timeSlots.map((slot) => (
            <button key={slot.id} onClick={() => setFormData(prev => ({ ...prev, preferredTime: slot.id as ConsultationFormData['preferredTime'] }))}
              className={`p-3 rounded-xl border-2 text-center transition-all ${formData.preferredTime === slot.id ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>
              <h4 className="font-medium text-white text-sm">{slot.label}</h4>
              <p className="text-xs text-text-secondary">{slot.description}</p>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Additional Details (Optional)</label>
        <textarea value={formData.additionalInfo} onChange={(e) => setFormData(prev => ({ ...prev, additionalInfo: e.target.value }))} placeholder="Any specific topics you'd like to discuss..." rows={3} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-gold transition-all resize-none" />
      </div>
    </div>
  );
}