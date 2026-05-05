# Mi Portafolio Mundo del Desarrollador

Portafolio web interactivo de Giseella Sanchez inspirado en una experiencia tipo juego. La idea es recorrer un mundo visual donde las habilidades, proyectos y formas de contacto aparecen como estaciones dentro de una escena 3D.

## Caracteristicas

- Experiencia 3D con React Three Fiber y Three.js.
- Bicicleta integrada en una escena con carretera, señales y bloques de ciudad.
- Movimiento visual conectado al scroll y al puntero del usuario.
- Secciones para inicio, sobre mi, ruta de servicios, proyectos y contacto.
- Interfaz responsiva con Next.js y Tailwind CSS.

## Tecnologias

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS 4
- Three.js
- React Three Fiber
- Drei
- GSAP
- Lucide React

## Estructura

```text
portafolio-cicla/
├── app/
│   ├── globals.css
│   ├── HeroBackground.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Bicycle.tsx
│   ├── HeroCanvas.tsx
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   └── providers.tsx
├── public/
│   └── avatar_cicla.png
└── package.json
```

## Como Ejecutar

Instala las dependencias:

```bash
npm install
```

Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

Abre el proyecto en:

```text
http://localhost:3000
```

## Secciones

- Inicio: presentacion principal con escena 3D.
- Sobre mi: descripcion de perfil y enfoque.
- Ruta: servicios y habilidades principales.
- Proyectos: tarjetas de trabajos destacados.
- Contacto: enlaces a email, GitHub y LinkedIn.

## Proximos Pasos

- Agregar control con teclado para que la bicicleta se maneje como juego.
- Crear zonas 3D mas completas para habilidades, proyectos y contacto.
- Reemplazar proyectos de ejemplo por proyectos reales.
- Agregar interacciones al acercarse a objetos del mundo.
- Mejorar modelos 3D, materiales, sombras y animaciones.

## Despliegue

Para generar una version de produccion:

```bash
npm run build
```

Luego conecta el repositorio con Vercel para despliegue automatico.
