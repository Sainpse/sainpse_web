'use client';

import { useState } from 'react';
import JsonLd from './JsonLd';

const knowledgeData = [
    {
        question: "What is Sainpse Emergence?",
        answer: "Sainpse Emergence is a collective intelligence consultancy that merges human creativity with artificial intelligence. We specialize in software development, strategic consulting, and data science to build ecosystems where innovation is emergent."
    },
    {
        question: "What services does Sainpse Emergence offer?",
        answer: "We offer three core pillars: 1. Development (Web, Mobile, Enterprise), 2. Consulting (Digital Transformation, Technology Strategy), and 3. Data Science (AI/ML, Predictive Analytics, Business Intelligence)."
    },
    {
        question: "What is the 'Neural Architecture' philosophy?",
        answer: "Our philosophy posits that intelligence is not individual but emergent. We design systems—technological and organizational—where the whole is significantly greater than the sum of its parts, mirroring biological neural networks."
    },
    {
        question: "How does Sainpse approach AI integration?",
        answer: "We view AI not as a replacement but as an augmentation layer. We build 'human-in-the-loop' systems where AI handles pattern recognition and optimization, liberating human cognition for high-level strategy and creativity."
    }
];

export default function NeuralKnowledgeGraph() {
    const [isOpen, setIsOpen] = useState(false);

    // Generate FAQ Schema
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": knowledgeData.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
            }
        }))
    };

    return (
        <section className="py-12 border-t border-white/5 bg-abyss-light relative overflow-hidden">
            <JsonLd data={faqSchema} />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className="cursor-pointer group flex items-center justify-center gap-3 mb-8 opacity-70 hover:opacity-100 transition-opacity"
                >
                    <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-neural shadow-[0_0_10px_rgba(45,212,191,0.8)]' : 'bg-white/20'}`} />
                    <span className="font-mono text-xs tracking-[0.2em] text-text-secondary uppercase">
                        Initialize Neural Knowledge Graph
                    </span>
                    <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-neural shadow-[0_0_10px_rgba(45,212,191,0.8)]' : 'bg-white/20'}`} />
                </div>

                <div className={`grid gap-4 transition-all duration-700 ease-in-out ${isOpen ? 'opacity-100 translate-y-0 max-h-[1000px]' : 'opacity-0 translate-y-4 max-h-0 overflow-hidden'}`}>
                    {knowledgeData.map((item, i) => (
                        <div key={i} className="bg-white/5 border border-white/5 rounded-lg p-6 hover:border-neural/30 transition-colors">
                            <h3 className="font-mono text-sm text-neural mb-2">{'>'} {item.question}</h3>
                            <p className="text-text-secondary text-sm leading-relaxed pl-4 border-l border-white/10">
                                {item.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
