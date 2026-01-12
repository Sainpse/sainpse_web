'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

type LegalType = 'privacy' | 'terms';

interface LegalModalProps {
  isOpen: boolean;
  type: LegalType | null;
  onClose: () => void;
}

export default function LegalModal({ isOpen, type, onClose }: LegalModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && modalRef.current && contentRef.current) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });
      gsap.fromTo(
        contentRef.current,
        { y: 20, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.4)' }
      );
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !type) return null;

  const handleClose = () => {
    gsap.to(modalRef.current, { opacity: 0, duration: 0.18, onComplete: onClose });
  };

  const title = type === 'privacy' ? 'Privacy Policy' : 'Terms of Service';

  const privacyContent = (
    <div className="space-y-4 text-sm text-text-secondary">
      <p>
        We respect your privacy. We collect only the information necessary to deliver our
        services and improve your experience.
      </p>
      <h4 className="font-semibold">Information we collect</h4>
      <p>
        Contact and usage data you provide to us (such as email and company name), and
        technical information that helps us operate the service securely.
      </p>
      <h4 className="font-semibold">How we use data</h4>
      <p>
        We use data to provide and improve our services, personalize experiences, and
        maintain security. We never sell personal data to third parties.
      </p>
      <h4 className="font-semibold">Your rights</h4>
      <p>You may request access, correction, or deletion of your personal data by contacting us.</p>
      <p className="text-xs text-text-muted">Last updated: January 2026</p>
    </div>
  );

  const termsContent = (
    <div className="space-y-4 text-sm text-text-secondary">
      <p>
        These Terms govern your access to and use of our website and services. By using our
        services you agree to these terms.
      </p>
      <h4 className="font-semibold">Use of Service</h4>
      <p>Use the service lawfully and responsibly. Respect intellectual property and other users.</p>
      <h4 className="font-semibold">Limitation of Liability</h4>
      <p>
        To the fullest extent permitted by law, we are not liable for indirect, special, or
        consequential damages arising from the use of the service.
      </p>
      <h4 className="font-semibold">Governing Law</h4>
      <p>These Terms are governed by the laws applicable to where our company is incorporated.</p>
      <p className="text-xs text-text-muted">Last updated: January 2026</p>
    </div>
  );

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-abyss/90 backdrop-blur-sm"
      onClick={(e) => e.target === modalRef.current && handleClose()}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div ref={contentRef} className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass rounded-2xl p-6">
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-white transition-all"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        {type === 'privacy' ? privacyContent : termsContent}
      </div>
    </div>
  );
}
