'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-8 right-8 flex flex-col gap-4 z-50">
            <Link href="#home" className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl neon-glow flex items-center justify-center hover:scale-110 group transition-all duration-300">
                <span className="text-xs font-bold text-accent group-hover:text-white">HOME</span>
            </Link>
            <Link href="#about" className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl neon-glow flex items-center justify-center hover:scale-110 group transition-all duration-300">
                <span className="text-xs font-bold text-accent group-hover:text-white">ABOUT</span>
            </Link>
            <Link href="#works" className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl neon-glow flex items-center justify-center hover:scale-110 group transition-all duration-300">
                <span className="text-xs font-bold text-accent group-hover:text-white">WORKS</span>
            </Link>
            <Link href="#contact" className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl neon-glow flex items-center justify-center hover:scale-110 group transition-all duration-300">
                <span className="text-xs font-bold text-accent group-hover:text-white">CONTACT</span>
            </Link>
            <a href="mailto:giseella@example.com" className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl neon-glow flex items-center justify-center hover:scale-110 transition-all duration-300">
                <Mail className="w-5 h-5 text-accent" />
            </a>
        </nav>
    );
}
