'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';

interface ProjectCardProps {
    title: string;
    description: string;
    emoji: string;
}

export default function ProjectCard({ title, description, emoji }: ProjectCardProps) {
    useEffect(() => {
        gsap.fromTo('.project-card',
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }
        );
    }, []);


    return (
        <div className="group bg-gray-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-accent hover:neon-glow transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer relative overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-accent to-accent-secondary rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <span className="text-5xl">{emoji}</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-accent group-hover:text-white transition-colors">
                {title}
            </h3>
            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {description}
            </p>
            <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
    );
}
