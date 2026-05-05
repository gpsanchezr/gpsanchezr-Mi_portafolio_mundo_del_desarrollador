'use client';

import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import { Mail, Github, Linkedin } from 'lucide-react';
import { gsap } from 'gsap';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    gsap.from('.section-title', { opacity: 0, y: 50, duration: 1.5, stagger: 0.2 });
    gsap.from('.project-card', { opacity: 0, y: 50, duration: 1, stagger: 0.2 });
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 text-center pt-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/50 to-black -z-10 particles-bg" />
        <h1 className="section-title text-6xl md:text-8xl lg:text-9xl font-black bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent)] bg-clip-text text-transparent mb-8 leading-tight drop-shadow-2xl">
          Giseella Sánchez
        </h1>
        <p className="text-2xl md:text-3xl lg:text-4xl text-foreground/90 mb-12 max-w-4xl leading-relaxed">
          Desarrolladora de Software
        </p>
        <a
          href="#about"
          className="px-12 py-6 bg-[var(--accent)]/20 backdrop-blur-xl neon-glow text-[var(--accent)] font-bold rounded-3xl hover:bg-[var(--accent)] hover:text-background hover:neon-glow-amber transition-all duration-500 text-xl hover:scale-105 shadow-2xl"
        >
          Empezar recorrido →
        </a>
      </section>

      {/* About */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 md:px-8 py-32 relative">
        <div className="max-w-4xl text-center">
          <h2 className="section-title text-5xl md:text-6xl font-black mb-12 neon-glow text-[var(--accent)]">Sobre mí</h2>
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed">
            Soy una apasionada desarrolladora de software con experiencia en crear soluciones web innovadoras.
            Me especializo en desarrollo frontend y backend, diseño de interfaces de usuario intuitivas y
            gestión eficiente de bases de datos. Mi objetivo es combinar creatividad y tecnología para
            construir experiencias digitales excepcionales.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-32 gap-20 relative">
        <div className="text-center">
          <h2 className="section-title text-5xl md:text-6xl font-black mb-8 neon-glow text-[var(--accent)]">Servicios</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12 max-w-7xl w-full">
          <div className="project-card bg-gray-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-[var(--accent)] hover:neon-glow transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer relative overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-secondary)] rounded-2xl mb-6 flex items-center justify-center hover:scale-110 transition-transform duration-500">
              <span className="text-5xl">💻</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-[var(--accent)] hover:text-white transition-colors">Desarrollo Web</h3>
            <p className="text-gray-400 leading-relaxed hover:text-gray-300 transition-colors">
              Creación de aplicaciones web modernas utilizando las últimas tecnologías y mejores prácticas.
            </p>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/5 to-transparent rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-500" />
          </div>
          <div className="project-card bg-gray-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-[var(--accent)] hover:neon-glow transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer relative overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-secondary)] rounded-2xl mb-6 flex items-center justify-center hover:scale-110 transition-transform duration-500">
              <span className="text-5xl">🎨</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-[var(--accent)] hover:text-white transition-colors">UI/UX Design</h3>
            <p className="text-gray-400 leading-relaxed hover:text-gray-300 transition-colors">
              Diseño de interfaces de usuario intuitivas y experiencias de usuario excepcionales.
            </p>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/5 to-transparent rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-500" />
          </div>
          <div className="project-card bg-gray-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-[var(--accent)] hover:neon-glow transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer relative overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-secondary)] rounded-2xl mb-6 flex items-center justify-center hover:scale-110 transition-transform duration-500">
              <span className="text-5xl">🗄️</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-[var(--accent)] hover:text-white transition-colors">Bases de Datos</h3>
            <p className="text-gray-400 leading-relaxed hover:text-gray-300 transition-colors">
              Diseño y optimización de bases de datos para aplicaciones escalables y de alto rendimiento.
            </p>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/5 to-transparent rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="works" className="min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-32 gap-20 relative">
        <div className="text-center">
          <h2 className="section-title text-5xl md:text-6xl font-black mb-8 neon-glow text-[var(--accent)]">Proyectos</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl w-full">
          <ProjectCard
            title="E-commerce Platform"
            description="Plataforma de comercio electrónico completa con integración de pagos y gestión de inventario."
            emoji="🚀"
          />
          <ProjectCard
            title="Mobile App Dashboard"
            description="Dashboard responsive para monitoreo de aplicaciones móviles con análisis en tiempo real."
            emoji="📱"
          />
          <ProjectCard
            title="Task Management Tool"
            description="Herramienta de gestión de tareas colaborativa con funcionalidades avanzadas de equipo."
            emoji="🎯"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 md:px-8 py-32 relative">
        <div className="max-w-4xl text-center">
          <h2 className="section-title text-5xl md:text-6xl font-black mb-12 neon-glow text-[var(--accent)]">Contacto</h2>
          <p className="text-xl md:text-2xl text-foreground/80 mb-16 leading-relaxed">
            ¿Interesado en trabajar juntos? ¡Hablemos!
          </p>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <a
              href="mailto:giseella@example.com"
              className="flex items-center gap-4 px-8 py-5 bg-[var(--accent)]/20 backdrop-blur-xl neon-glow font-bold rounded-3xl hover:bg-[var(--accent)] hover:text-background hover:neon-glow-amber transition-all duration-500 text-lg hover:scale-105"
            >
              <Mail className="w-6 h-6" />
              giseella@example.com
            </a>
            <a
              href="https://github.com/giseella"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 px-8 py-5 bg-white/10 backdrop-blur-xl neon-glow font-bold rounded-3xl hover:bg-[var(--accent)] hover:text-background transition-all duration-500 text-lg hover:scale-105"
            >
              <Github className="w-6 h-6" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/giseella"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 px-8 py-5 bg-blue-600/20 backdrop-blur-xl neon-glow font-bold rounded-3xl hover:bg-blue-600 hover:text-white transition-all duration-500 text-lg hover:scale-105"
            >
              <Linkedin className="w-6 h-6" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

