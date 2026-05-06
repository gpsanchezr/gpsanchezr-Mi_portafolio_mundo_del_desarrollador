# Mi_portafolio_mundo_del_desarrollador
Mundo del desarrollador es un portafolio estilo juego interactivo donde vemos los lenguajes de programacion como personajes del juego

Un portafolio web interactivo y moderno creado con Next.js y Tailwind CSS.

## 🚀 Características

- **Experiencia 2.5D**: Bicicleta que se mueve horizontalmente con el scroll del usuario
- **Diseño Responsivo**: Optimizado para móvil y escritorio
- **Animaciones Suaves**: Transiciones fluidas basadas en scroll
- **Tema Oscuro Elegante**: Gradiente sutil con acentos en verde y dorado
- **Código Modular**: Estructura limpia y mantenible

## 🛠️ Tecnologías Utilizadas

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **TypeScript**
- **React 19**

## 📁 Estructura del Proyecto

```
portafolio-cicla/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── Bicycle.tsx
├── public/
│   └── bicycle.png (agregar imagen)
└── package.json
```

## 🚀 Cómo Ejecutar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en navegador:**
   Visita [http://localhost:3000](http://localhost:3000)

## 🎨 Personalización

### Agregar Imagen de la Bicicleta

1. Coloca tu imagen PNG de la chica en bicicleta en `public/bicycle.png`
2. Asegúrate de que tenga fondo transparente
3. En `components/Bicycle.tsx`, reemplaza el placeholder con:

```tsx
<img
  src="/bicycle.png"
  alt="Chica en bicicleta"
  className="w-32 h-32"
/>
```

### Colores y Tema

Los colores principales se definen en `app/globals.css`:
- `--accent`: Verde esmeralda (#10b981)
- `--accent-secondary`: Ámbar (#fbbf24)

### Contenido

Edita la información en `app/page.tsx`:
- Nombre y rol en la sección Hero
- Descripción en "Sobre mí"
- Servicios, proyectos y contacto

## 📱 Secciones

1. **Hero**: Presentación con nombre y botón de inicio
2. **Sobre mí**: Descripción profesional
3. **Servicios**: Desarrollo Web, UI/UX, Bases de Datos
4. **Proyectos**: Tarjetas de proyectos destacados
5. **Contacto**: Email, GitHub, LinkedIn

## 🎮 Interactividad

La bicicleta se mueve suavemente hacia la derecha mientras el usuario hace scroll, creando una sensación de recorrido por el portafolio.

## 🚀 Despliegue

Para desplegar en Vercel:

```bash
npm run build
```

Luego conecta tu repositorio a Vercel para despliegue automático.

## 📝 Notas

- El diseño es completamente original
- Optimizado para rendimiento
- Código limpio y documentado
- Responsive en todos los dispositivos
=======
# Mi_portafolio_mundo_del_desarrollador
Mundo del desarrollador es un portafolio estilo juego interactivo donde vemos los lenguajes de programacion como personajes del juego

1. Extensiones Esenciales en Visual Studio Code
Abre la pestaña de extensiones (los cuadritos en la barra izquierda) y busca estas:

Tailwind CSS IntelliSense: Vital para que te autocomplete las clases de diseño y te muestre los colores que estás usando en tus paneles de cristal (glass-panel).

Prettier - Code formatter: Te va a ordenar automáticamente el código de React Three Fiber para que no te pierdas entre tantas etiquetas <mesh> y <group>.

ESLint: Te avisará si te falta algún import o si hay algún error de sintaxis en tus componentes antes de que rompas el navegador.

GLTF Tools (opcional pero recomendada): Cuando empieces a descargar los modelos 3D de la bicicleta, la serpiente o el elefante (que suelen venir en formato .glb o .gltf), esta extensión te permite previsualizarlos directamente dentro de VS Code sin abrir programas externos.

2. Dependencias del Proyecto (Por Terminal)
El prompt que le vas a dar a Claude es excelente, pero para que esos paneles que programaste funcionen, asegúrate de que cuando Claude te dé el comando de instalación (npm install ...), incluya todas estas librerías que estás usando:

three, @react-three/fiber, @react-three/drei (El motor gráfico).

@react-three/rapier (Para la gravedad y que tu bicicleta no atraviese el piso).

framer-motion (Imprescindible, porque todos tus paneles de UI lo usan).

zustand (Para conectar el mundo 3D con tus paneles de interfaz).

