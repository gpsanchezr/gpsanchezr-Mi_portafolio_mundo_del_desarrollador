'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Github, Linkedin, Mail, MousePointer2, Route, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';

const HeroBackground = dynamic(() => import('./HeroBackground'), { ssr: false });

const services = [
  {
    title: 'Frontend vivo',
    description: 'Interfaces modernas con React, Next.js, animaciones y experiencias claras para el usuario.',
    marker: 'UI',
  },
  {
    title: 'Backend ordenado',
    description: 'Servicios, APIs y bases de datos pensadas para que el producto sea mantenible y escalable.',
    marker: 'API',
  },
  {
    title: 'Experiencia 3D',
    description: 'Escenas WebGL ligeras, interactivas y estables para dar personalidad al proyecto.',
    marker: '3D',
  },
];

export default function Home() {
  useEffect(() => {
    gsap.from('.reveal', {
      opacity: 0,
      y: 32,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
    });
  }, []);

  return (
    <>
      <HeroBackground />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,10,18,0.72)_0%,rgba(6,10,18,0.18)_45%,rgba(6,10,18,0.72)_100%)]" />
      <Navbar />

      <main className="relative z-10">
        <section id="home" className="min-h-screen px-5 py-8 md:px-10">
          <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-between">
            <div className="flex items-center justify-between gap-4 pt-2">
              <div className="hud-pill reveal">
                <Sparkles className="h-4 w-4" />
                Portfolio 3D interactivo
              </div>
              <div className="hud-pill hidden sm:flex reveal">
                <MousePointer2 className="h-4 w-4" />
                Mueve el mouse
              </div>
            </div>

            <div className="max-w-3xl pb-16 pt-24 md:pb-24">
              <p className="reveal mb-5 text-sm font-black uppercase tracking-[0.34em] text-amber-200">
                Ruta creativa / ADSO
              </p>
              <h1 className="reveal text-[clamp(3.2rem,10vw,8.8rem)] font-black leading-[0.86] text-white drop-shadow-[0_18px_38px_rgba(0,0,0,0.45)]">
                Giseella
                <span className="block text-emerald-300">Sanchez</span>
              </h1>
              <p className="reveal mt-7 max-w-2xl text-lg font-medium leading-8 text-slate-100 md:text-2xl">
                Un portafolio con recorrido visual: pedalea por mis habilidades, proyectos y formas de contacto dentro de una escena 3D ligera.
              </p>
              <div className="reveal mt-9 flex flex-wrap gap-3">
                <a href="#works" className="action-button primary">
                  Ver proyectos
                </a>
                <a href="#about" className="action-button">
                  Iniciar recorrido
                </a>
              </div>
            </div>

            <div className="mb-6 grid gap-3 text-sm text-white/80 md:grid-cols-3">
              <div className="hud-panel reveal">
                <Route className="h-5 w-5 text-emerald-300" />
                Scroll para avanzar por el camino.
              </div>
              <div className="hud-panel reveal">
                <span className="status-dot" />
                WebGL activo con React Three Fiber.
              </div>
              <div className="hud-panel reveal">
                <span className="font-black text-amber-200">18.2</span>
                React fijado para 3D estable.
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="journey-section">
          <div className="content-panel reveal">
            <p className="section-kicker">Checkpoint 01</p>
            <h2>Sobre mi</h2>
            <p>
              Soy desarrolladora de software en formacion, enfocada en crear interfaces utiles, visuales y bien estructuradas.
              Me gusta mezclar logica, diseno y movimiento para que cada proyecto tenga una experiencia propia.
            </p>
          </div>
        </section>

        <section id="services" className="journey-section">
          <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="content-panel compact reveal">
                <span className="marker">{service.marker}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="works" className="journey-section">
          <div className="w-full max-w-6xl px-5">
            <div className="mb-8 max-w-2xl reveal">
              <p className="section-kicker">Checkpoint 02</p>
              <h2 className="section-heading">Proyectos</h2>
              <p className="section-copy">
                Tarjetas de trabajo pensadas como estaciones del recorrido, con foco en producto, datos e interfaces.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <ProjectCard
                title="E-commerce Platform"
                description="Plataforma de comercio electronico con pagos, inventario y administracion de productos."
                emoji="Shop"
              />
              <ProjectCard
                title="Mobile App Dashboard"
                description="Panel responsive para monitoreo de metricas, usuarios y actividad en tiempo real."
                emoji="Data"
              />
              <ProjectCard
                title="Task Management Tool"
                description="Herramienta colaborativa para organizar tareas, equipos y prioridades de proyecto."
                emoji="Flow"
              />
            </div>
          </div>
        </section>

        <section id="contact" className="journey-section pb-28">
          <div className="content-panel reveal">
            <p className="section-kicker">Checkpoint final</p>
            <h2>Contacto</h2>
            <p>
              Si quieres construir una web, mejorar una interfaz o darle una capa interactiva a tu idea, podemos hablar.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="mailto:giseella@example.com" className="contact-link">
                <Mail className="h-5 w-5" />
                Email
              </a>
              <a href="https://github.com/giseella" target="_blank" rel="noopener noreferrer" className="contact-link">
                <Github className="h-5 w-5" />
                GitHub
              </a>
              <a href="https://linkedin.com/in/giseella" target="_blank" rel="noopener noreferrer" className="contact-link">
                <Linkedin className="h-5 w-5" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
