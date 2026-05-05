'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Bicycle() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const handleScroll = () => setScrollY(window.scrollY);

        handleScroll();
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Calculate horizontal movement based on scroll
    const translateX = scrollY * 0.3;

    return (
        <div
            className="fixed top-1/2 left-0 transform -translate-y-1/2 z-10 pointer-events-none"
            style={{
                transform: `translateX(${translateX}px) translateY(-50%)`,
                transition: 'transform 0.1s ease-out',
            }}
        >
            <Image
                src="/avatar_cicla.png"
                alt="Chica en bicicleta"
                width={128}
                height={128}
                className="w-32 h-32"
                priority
            />
        </div>
    );
}
