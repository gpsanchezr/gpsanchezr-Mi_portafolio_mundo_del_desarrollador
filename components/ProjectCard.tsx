'use client';

import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    description: string;
    emoji: string;
}

export default function ProjectCard({ title, description, emoji }: ProjectCardProps) {
    return (
        <article className="group relative min-h-72 overflow-hidden rounded-[1.25rem] border border-white/15 bg-slate-950/55 p-5 shadow-2xl shadow-black/25 backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:border-emerald-200/80 hover:bg-slate-950/70">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-300 via-amber-200 to-sky-300" />
            <div className="mb-10 flex items-center justify-between">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-slate-950">
                    {emoji}
                </span>
                <ArrowUpRight className="h-5 w-5 text-white/60 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-200" />
            </div>
            <h3 className="text-2xl font-black leading-tight text-white">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>
            <div className="absolute bottom-5 left-5 right-5 h-16 rounded-full bg-emerald-300/10 blur-2xl transition group-hover:bg-amber-200/20" />
        </article>
    );
}
