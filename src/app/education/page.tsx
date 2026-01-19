'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/sections/Footer';
import JsonLd from '@/components/seo/JsonLd';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger, handling potential SSR issues
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface Video {
    id: string;
    title: string;
    category: string;
    parentCategory?: string; // For "Smart Filtering"
    description: string;
}

const videos: Video[] = [
    {
        id: '6aohcF4XBSc',
        title: 'The Mathematics of Creativity | Why Genius Follows a Formula',
        category: 'Creativity',
        description: 'Exploring the mathematical patterns underlying creative genius.'
    },
    {
        id: 'xMYw1JATEwc',
        title: 'The Architecture of Abstraction: How We Find Order in Chaos?',
        category: 'Abstraction',
        description: 'Understanding how abstraction creates structure from chaotic systems.'
    },
    {
        id: 'YhSOFyR3tY4',
        title: 'The Mathematics of Consciousness — Can Reality Think About Itself',
        category: 'Consciousness',
        description: 'A deep dive into the mathematical frameworks of awareness and reality.'
    },
    {
        id: 'Zx6kJhB-M1k',
        title: "Why No Machine can't yet Truly Replicate Us",
        category: 'Philosophy',
        parentCategory: 'Artificial Intelligence',
        description: 'Analyzing the fundamental gaps between biological and artificial intelligence.'
    },
    {
        id: 'sfgcg2bW8TI',
        title: 'Can knowledge hurt you? The danger of infohazards',
        category: 'AI Safety',
        parentCategory: 'Artificial Intelligence',
        description: 'Investigating the concept of infohazards and the risks of unchecked knowledge in AI systems.'
    },
    {
        id: 'gpBqw2sTD08',
        title: 'The Hidden Complexity of Wishes',
        category: 'Alignment',
        parentCategory: 'Artificial Intelligence',
        description: 'Why stating what we want is harder than it seems: The challenge of Value Alignment.'
    },
    {
        id: 'jQOBaGka7O0',
        title: 'Specification Gaming: How AI Can Turn Your Wishes Against You',
        category: 'AI Safety',
        parentCategory: 'Artificial Intelligence',
        description: 'Demonstrating how AI optimization can exploit loopholes in objective specifications.'
    }
];

export default function EducationVideos() {
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Smart Category Extraction
    const categories = useMemo(() => {
        const uniquecats = new Set<string>(['All']);
        videos.forEach(v => {
            if (v.parentCategory) uniquecats.add(v.parentCategory);
            else uniquecats.add(v.category);
        });
        return Array.from(uniquecats);
    }, []);

    // Filter Logic
    const filteredVideos = useMemo(() => {
        if (selectedCategory === 'All') return videos;
        return videos.filter(v =>
            v.category === selectedCategory || v.parentCategory === selectedCategory
        );
    }, [selectedCategory]);

    // Initial Animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header Animation
            gsap.fromTo(
                headerRef.current?.children || [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'power3.out',
                }
            );
        }, headerRef);

        return () => ctx.revert();
    }, []);

    // Filter Change Animation
    useEffect(() => {
        if (!gridRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.video-card',
                { y: 20, opacity: 0, scale: 0.95 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'back.out(1.2)',
                    overwrite: 'auto'
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, [filteredVideos]);

    // Generate Video Schema
    const videoSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Sainpse Educational Hub",
        "description": "Curated insights on AI, Creativity, and Consciousness.",
        "mainEntity": videos.map(video => ({
            "@type": "VideoObject",
            "name": video.title,
            "description": video.description,
            "thumbnailUrl": `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`,
            "uploadDate": "2024-01-01T00:00:00Z", // Placeholder or dynamic if available
            "contentUrl": `https://www.youtube.com/watch?v=${video.id}`,
            "embedUrl": `https://www.youtube.com/embed/${video.id}`
        }))
    };

    return (
        <>
            <JsonLd data={videoSchema} />
            <Navigation />
            <main className="min-h-screen bg-abyss text-white pt-32 pb-20 selection:bg-neural selection:text-abyss">
                {/* Background Elements */}
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neural/5 rounded-full blur-[100px] animate-pulse" />
                    <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan/5 rounded-full blur-[120px]" />
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Header */}
                    <section ref={headerRef} className="mb-12 text-center">
                        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-neural/30 bg-neural/10 backdrop-blur-md">
                            <span className="text-xs font-mono text-neural tracking-widest uppercase">
                                Neural Archive
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                            Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-neural to-cyan-400">Hub</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-text-secondary text-lg leading-relaxed">
                            Explore the fundamental patterns of creativity, consciousness, and intelligence.
                            A curated collection of insights decoding the architecture of reality.
                        </p>
                    </section>

                    {/* Filter Bar */}
                    <div className="mb-12 flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`
                                    px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border backdrop-blur-md
                                    ${selectedCategory === cat
                                        ? 'bg-neural/20 border-neural text-neural shadow-[0_0_15px_rgba(45,212,191,0.3)]'
                                        : 'bg-white/5 border-white/10 text-text-secondary hover:border-neural/50 hover:text-white'
                                    }
                                `}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Video Grid */}
                    <div ref={gridRef} className="min-h-[400px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {filteredVideos.map((video) => (
                            <div
                                key={video.id}
                                className="video-card group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm hover:border-neural/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(45,212,191,0.15)] flex flex-col"
                            >
                                {/* Decorative lines */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neural/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out" />

                                {/* Video Container */}
                                <div className="relative aspect-video w-full bg-black/50">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/${video.id}`}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className={`text-xs font-mono tracking-wider uppercase border px-3 py-1 rounded
                                            ${video.category === 'AI Safety' || video.category === 'Alignment'
                                                ? 'text-red-400 border-red-400/20'
                                                : 'text-cyan-400 border-cyan-400/20'
                                            }
                                        `}>
                                            {video.category}
                                        </span>
                                        <div className="w-2 h-2 rounded-full bg-neural/50 group-hover:bg-neural group-hover:shadow-[0_0_10px_rgba(45,212,191,0.8)] transition-all duration-300" />
                                    </div>

                                    <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:text-neural transition-colors duration-300 line-clamp-2">
                                        {video.title}
                                    </h3>

                                    <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
                                        {video.description}
                                    </p>

                                    <div className="flex items-center text-sm font-medium text-neural/80 group-hover:text-neural transition-colors mt-auto">
                                        <span className="mr-2">Begin Transmission</span>
                                        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
