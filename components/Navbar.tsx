'use client';

import Link from 'next/link';
import { Briefcase, Home, Mail, Map, User } from 'lucide-react';

const links = [
    { href: '#home', label: 'Inicio', icon: Home },
    { href: '#about', label: 'Sobre mi', icon: User },
    { href: '#services', label: 'Ruta', icon: Map },
    { href: '#works', label: 'Proyectos', icon: Briefcase },
    { href: '#contact', label: 'Contacto', icon: Mail },
];

export default function Navbar() {
    return (
        <nav className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-950/55 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-2xl md:bottom-auto md:left-auto md:right-7 md:top-7 md:translate-x-0">
            {links.map(({ href, label, icon: Icon }) => (
                <Link
                    key={href}
                    href={href}
                    aria-label={label}
                    title={label}
                    className="group flex h-11 w-11 items-center justify-center rounded-full text-white/75 transition hover:bg-white hover:text-slate-950 md:h-12 md:w-12"
                >
                    <Icon className="h-5 w-5 transition group-hover:scale-110" />
                </Link>
            ))}
        </nav>
    );
}
