'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Types
interface DataScienceFormData {
  solutionType: 'predictive' | 'ml' | 'visualization' | 'bi' | '';
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  industry: string;
  dataReadiness: 'none' | 'basic' | 'structured' | 'advanced' | '';
  dataVolume: 'small' | 'medium' | 'large' | 'enterprise' | '';
  goals: string[];
  timeline: 'urgent' | 'standard' | 'flexible';
  additionalInfo: string;
}

interface DataScienceWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

// Minimal SVG Icons
const Icons = {
  predictive: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  ml: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  visualization: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 20V10M12 20V4M6 20v-6" />
    </svg>
  ),
  bi: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
};

const solutionTypes = [
  { id: 'predictive', label: 'Predictive Analytics', icon: Icons.predictive, description: 'Forecast future trends & outcomes' },
  { id: 'ml', label: 'Machine Learning', icon: Icons.ml, description: 'Intelligent automation & models' },
  { id: 'visualization', label: 'Data Visualization', icon: Icons.visualization, description: 'Interactive dashboards & reports' },
  { id: 'bi', label: 'Business Intelligence', icon: Icons.bi, description: 'Strategic insights & KPIs' },
];

const dataReadinessOptions = [
  { id: 'none', label: 'No Data Yet', description: 'Starting fresh' },
  { id: 'basic', label: 'Basic Data', description: 'Spreadsheets, CSVs' },
  { id: 'structured', label: 'Structured', description: 'Database systems' },
  { id: 'advanced', label: 'Advanced', description: 'Data warehouse/lake' },
];

const dataVolumeOptions = [
  { id: 'small', label: 'Small', description: '< 1GB' },
  { id: 'medium', label: 'Medium', description: '1-100GB' },
  { id: 'large', label: 'Large', description: '100GB-1TB' },
  { id: 'enterprise', label: 'Enterprise', description: '> 1TB' },
];

const goalOptions = [
  { id: 'revenue', label: 'Increase Revenue' },
  { id: 'costs', label: 'Reduce Costs' },
  { id: 'efficiency', label: 'Improve Efficiency' },
  { id: 'churn', label: 'Reduce Churn' },
  { id: 'personalization', label: 'Personalization' },
  { id: 'fraud', label: 'Fraud Detection' },
  { id: 'inventory', label: 'Inventory Optimization' },
  { id: 'insights', label: 'Better Insights' },
];

const timelineOptions = [
  { id: 'urgent', label: 'Urgent', description: '< 1 month' },
  { id: 'standard', label: 'Standard', description: '1-3 months' },
  { id: 'flexible', label: 'Flexible', description: '3+ months' },
];

const initialFormData: DataScienceFormData = {
  solutionType: '',
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  industry: '',
  dataReadiness: '',
  dataVolume: '',
  goals: [],
  timeline: 'standard',
  additionalInfo: '',
};

export default function DataScienceWizard({ isOpen, onClose }: DataScienceWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<DataScienceFormData>(initialFormData);
  const [isAnimating, setIsAnimating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalSteps = 4;

  useEffect(() => {
    if (isOpen && modalRef.current) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo(contentRef.current, { scale: 0.9, y: 50, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'back.out(1.7)' });
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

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
    const solutionLabel = solutionTypes.find(s => s.id === formData.solutionType)?.label || formData.solutionType;
    const readinessLabel = dataReadinessOptions.find(d => d.id === formData.dataReadiness)?.label || formData.dataReadiness;
    const volumeLabel = dataVolumeOptions.find(d => d.id === formData.dataVolume)?.label || formData.dataVolume;
    const selectedGoals = formData.goals.map(g => goalOptions.find(go => go.id === g)?.label).filter(Boolean).join(', ');
    const timelineLabel = timelineOptions.find(t => t.id === formData.timeline)?.label || formData.timeline;

    const message = `
📊 *DATA SCIENCE REQUEST - Sainpse Emergence*

📋 *Solution:*
• Type: ${solutionLabel}
• Company: ${formData.companyName} (${formData.industry || 'Not specified'})
• Data Readiness: ${readinessLabel}
• Data Volume: ${volumeLabel}

👤 *Contact:*
• Name: ${formData.contactName}
• Email: ${formData.email}
• Phone: ${formData.phone}

🎯 *Goals:*
${selectedGoals || 'None specified'}

⏳ *Timeline:* ${timelineLabel}

📝 *Additional Notes:*
${formData.additionalInfo || 'None'}

Looking forward to exploring how we can help!
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/27749442626?text=${encodedMessage}`, '_blank');
  };

  const toggleGoal = (goalId: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId) ? prev.goals.filter(g => g !== goalId) : [...prev.goals, goalId],
    }));
  };

  const canProceed = () => {
    switch (step) {
      case 1: return !!formData.solutionType;
      case 2: return !!formData.contactName && !!formData.email && !!formData.companyName;
      case 3: return formData.goals.length > 0;
      case 4: return !!formData.timeline;
      default: return true;
    }
  };

  if (!isOpen) return null;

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
            <div className="text-sm font-mono text-text-secondary">Step {step} of {totalSteps}</div>
            <div className="text-sm text-text-secondary">{step === totalSteps ? 'Review & Submit' : 'Step'}</div>
          </div>
          <div className="h-1 bg-white/10 rounded-full">
            <div className="h-full bg-gradient-to-r from-gold to-neural transition-all duration-500 ease-out" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 step-content">
          {step === 1 && <StepSolutionType formData={formData} setFormData={setFormData} />}
          {step === 2 && <StepCompanyInfo formData={formData} setFormData={setFormData} />}
          {step === 3 && <StepGoals formData={formData} toggleGoal={toggleGoal} />}
          {step === 4 && <StepTimeline formData={formData} setFormData={setFormData} />}
        </div>

        {/* Navigation */}
        <div className="p-6 pt-0 flex gap-4">
          {step > 1 && (
            <button onClick={prevStep} disabled={isAnimating} className="px-4 py-3 rounded-xl bg-white/5 text-text-secondary">Back</button>
          )}
          <button onClick={nextStep} disabled={!canProceed() || isAnimating} className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${canProceed() ? 'bg-gold text-abyss hover:shadow-lg hover:shadow-gold/30' : 'bg-white/10 text-text-secondary cursor-not-allowed'}`}>
            {step < totalSteps ? 'Next' : 'Request Consultation'}
          </button>
        </div>
      </div>
    </div>
  );
}

interface StepProps {
  formData: DataScienceFormData;
  setFormData: React.Dispatch<React.SetStateAction<DataScienceFormData>>;
}

function StepSolutionType({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">What solution are you interested in?</h2>
        <p className="text-text-secondary">Select the type of data science solution</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {solutionTypes.map((type) => (
          <button key={type.id} onClick={() => setFormData(prev => ({ ...prev, solutionType: type.id as DataScienceFormData['solutionType'] }))} className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 ${formData.solutionType === type.id ? 'border-gold bg-gold/10 shadow-lg shadow-gold/20' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>
            <div className="flex items-start gap-4">
              <div className="text-neural">{type.icon}</div>
              <div>
                <div className="font-bold text-text-primary">{type.label}</div>
                <div className="text-text-secondary text-sm">{type.description}</div>
              </div>
            </div>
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
        <p className="text-text-secondary">We'll use this info to prepare an initial plan</p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" value={formData.contactName} onChange={(e) => setFormData(prev => ({ ...prev, contactName: e.target.value }))} placeholder="Contact Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white" />
          <input type="text" value={formData.companyName} onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))} placeholder="Company Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="email" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white" />
          <input type="tel" value={formData.phone} onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))} placeholder="+27 XX XXX XXXX" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white" />
        </div>
        <div>
          <label className="block text-sm text-text-secondary mb-2">Industry</label>
          <input type="text" value={formData.industry} onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))} placeholder="e.g., Finance, Healthcare" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white" />
        </div>
      </div>
    </div>
  );
}

interface StepGoalsProps {
  formData: DataScienceFormData;
  toggleGoal: (id: string) => void;
}

function StepGoals({ formData, toggleGoal }: StepGoalsProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">What are your goals?</h2>
        <p className="text-text-secondary">Select all that apply</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {goalOptions.map((g) => (
          <button key={g.id} onClick={() => toggleGoal(g.id)} className={`p-4 rounded-xl border-2 text-left ${formData.goals.includes(g.id) ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>{g.label}</button>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-gold/10 border border-gold/30">
        <div className="flex items-center justify-between">
          <div className="text-sm text-text-secondary">Selected: {formData.goals.map(g => goalOptions.find(go => go.id === g)?.label).filter(Boolean).join(', ') || 'None'}</div>
        </div>
      </div>
    </div>
  );
}

function StepTimeline({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Timeline & Details</h2>
        <p className="text-text-secondary">Set expectations</p>
      </div>
      <div>
        <label className="block text-sm text-text-secondary mb-3">Timeline</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {timelineOptions.map(t => (
            <button key={t.id} onClick={() => setFormData(prev => ({ ...prev, timeline: t.id as DataScienceFormData['timeline'] }))} className={`p-3 rounded-xl border-2 ${formData.timeline === t.id ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-white/30 bg-white/5'}`}>{t.label}</button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm text-text-secondary mb-2">Additional Details (Optional)</label>
        <textarea value={formData.additionalInfo} onChange={(e) => setFormData(prev => ({ ...prev, additionalInfo: e.target.value }))} placeholder="Any specific metrics or datasets to note..." rows={3} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white resize-none" />
      </div>
    </div>
  );
}
