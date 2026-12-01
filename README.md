# ElChivalez — Portafolio de Keiner García

Portafolio profesional y panel de administración para **Keiner García (ElChivalez)**, desarrollador de software. El sitio combina una experiencia visual en 3D con un backend propio en Supabase que permite publicar proyectos, servicios, tecnologías y documentos sin tocar el código.

**Sitio en producción:** <https://portafolio-elchivalez.vercel.app/>  
**Panel de administración:** <https://portafolio-elchivalez.vercel.app/admin>

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ecf8e?logo=supabase&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?logo=three.js&logoColor=white)

---

## Índice

1. [Qué es este proyecto](#qué-es-este-proyecto)
2. [Características](#características)
3. [Stack tecnológico](#stack-tecnológico)
4. [Arquitectura](#arquitectura)
5. [Rutas](#rutas)
6. [Modelo de datos](#modelo-de-datos)
7. [Contenido estático y contenido dinámico](#contenido-estático-y-contenido-dinámico)
8. [Puesta en marcha](#puesta-en-marcha)
9. [Configurar Supabase](#configurar-supabase)
10. [Panel de administración](#panel-de-administración)
11. [Animaciones y rendimiento](#animaciones-y-rendimiento)
12. [Despliegue en Vercel](#despliegue-en-vercel)
13. [Convenciones y decisiones técnicas](#convenciones-y-decisiones-técnicas)
14. [Pendientes conocidos](#pendientes-conocidos)
15. [Contacto](#contacto)

---

## Qué es este proyecto

Un portafolio de una sola página con rutas adicionales y un CMS ligero hecho a medida. Está pensado para que el contenido (proyectos, servicios, tecnologías, enlaces, documentos y perfil) se administre desde un panel privado, mientras el sitio público consume esos datos desde Supabase.

El diseño es oscuro, con una paleta cian → índigo → violeta, tipografía **Inter** en todo el sitio y logos oficiales de cada tecnología. La identidad visual gira en torno al logo de ElChivalez, que aparece animado en 3D en el hero y en la intro de arranque.

**Principios del proyecto:**

- El sitio nunca se ve vacío: si Supabase no responde o no está configurado, se usa contenido de respaldo local.
- Los proyectos no se inventan: si no hay proyectos publicados, el sitio muestra un estado vacío y lo indica.
- El contenido editable vive en la base de datos; el contenido estructural vive en el código.
- La experiencia 3D es progresiva: se adapta al tamaño de pantalla y solo se renderiza cuando está visible.

---

## Características

### Sitio público

- **Home** con secciones de Hero, Sobre mí, Experiencia, Documentos, Servicios, Proyectos, Tecnologías y Contacto.
- **Hero** con logo 3D, estela de estrellas que sigue el puntero y logos de tecnologías flotantes.
- **Servicios** con categorías, precios de referencia en COP y cotizador que envía el detalle por WhatsApp.
- **Proyectos** con tarjetas, página de listado y detalle por `slug` (problema, solución, características y resultados).
- **Tecnologías** agrupadas por categoría con logos oficiales y efecto de ficha 3D.
- **Documentos** descargables (hoja de vida, títulos, certificados) con contador de descargas.
- **Perfil** público con formación, experiencia, ubicación y enlaces sociales.
- **Contacto** con formulario validado y enlaces directos (WhatsApp, correo, GitHub, LinkedIn).

### Experiencia visual

- Intro (splash) animada de ~5 segundos con el logo, que se retira sola.
- Fondo espacial con partículas, estrellas y estela del puntero (solo en dispositivos con mouse).
- Escena 3D de automatización que ilustra un flujo de trabajo real.
- Animaciones de entrada por scroll y parallax en el hero.
- Panel de efectos accesible desde el sitio para activar/desactivar el fondo 3D y ajustar la estela.

### Panel de administración

- Autenticación con Supabase Auth (correo y contraseña).
- CRUD de proyectos, imágenes, servicios, tecnologías, enlaces sociales y documentos.
- Edición del perfil público (foto, biografía, formación, experiencia, contacto).
- Bandeja de mensajes recibidos desde el formulario de contacto.
- Dashboard con resumen del contenido.
- Todas las rutas del panel se cargan con *lazy loading* y están protegidas por sesión y por RLS en la base de datos.

### Calidad y rendimiento

- 100 % responsive, auditado en anchos de 320 px a 1920 px y en orientación horizontal.
- Renderizado 3D por niveles (móvil, tablet, escritorio) con límite de DPR.
- Canvas que se pausa cuando no está visible (`IntersectionObserver`).
- Código del panel y de las escenas 3D separado en *chunks*.
- Metadatos Open Graph/Twitter, `lang="es"`, enlace para saltar al contenido y etiquetas ARIA.

---

## Stack tecnológico

| Capa | Tecnología | Uso |
| --- | --- | --- |
| UI | React 19 | Componentes y estado |
| Lenguaje | TypeScript 6 | Tipado estricto |
| Build | Vite 8 | Dev server y build |
| Estilos | Tailwind CSS 4 | Sistema de diseño vía `@theme` |
| Enrutado | React Router 8 | Rutas públicas y de administración |
| Animación | Motion (Framer Motion) | Transiciones, reveal y scroll |
| Animación | GSAP | Animaciones puntuales |
| 3D | Three.js + React Three Fiber + Drei | Hero, fondo espacial y automatización |
| Backend | Supabase | Postgres, Auth, Storage y RLS |
| Formularios | React Hook Form + Zod | Validación del formulario y del panel |
| Iconos | Lucide React | Iconografía de interfaz |
| Lint | Oxlint | Reglas de React y TypeScript |
| Deploy | Vercel | Hosting con rewrites SPA |

---

## Arquitectura

```
Navegador
   │
   ├── React Router
   │     ├── PublicLayout ──► Home / Perfil / Proyectos / Servicios / Contacto
   │     └── AdminLayout  ──► Login / Dashboard / CRUD / Mensajes / Ajustes
   │
   ├── PortfolioDataProvider (contexto global)
   │     └── fetchPortfolioData() ──► Supabase (10 consultas en paralelo)
   │            └── si falla o no hay datos ──► fallback en src/lib/content.ts
   │
   └── Escenas 3D (lazy)
         ├── SplashScreen
         ├── GlobalBackground (partículas + estela)
         ├── HeroScene / CoreScene (logo 3D)
         └── AutomationCanvas (flujo de automatización)
```

### Estructura de carpetas

```
src/
├── App.tsx                  # Definición de rutas (createBrowserRouter)
├── main.tsx                 # Punto de entrada y providers globales
├── index.css                # Tailwind + tokens de diseño y estilos base
├── assets/                  # Logo y logos SVG oficiales de tecnologías
├── components/
│   ├── animations/          # Reveal, Stagger, ScrollParallax
│   ├── cards/               # Tarjetas de proyecto, servicio, tecnología…
│   ├── effects/             # Panel de efectos del fondo
│   ├── layout/              # PublicLayout y AdminLayout
│   ├── navigation/          # Navbar, menú móvil y footer
│   ├── quote/               # Cotizador / modal de presupuesto
│   ├── three/               # Splash, hero 3D, fondo, automatización
│   └── ui/                  # Botones, campos, modales, badges…
├── contexts/                # Auth, datos del portafolio, intro y efectos
├── hooks/                   # useInViewport, useMediaQuery
├── lib/                     # Contenido de respaldo, precios, navegación, Supabase
├── pages/                   # Páginas públicas y de administración
├── sections/                # Secciones de la home y de /services
├── services/                # Acceso a Supabase (contenido, auth, contacto…)
└── types/                   # Tipos del dominio y tipos generados de Supabase

supabase/
├── setup.sql                # Esquema completo, RLS, triggers y Storage
├── seed.sql                 # Contenido inicial (servicios, tecnologías…)
└── migrations/00001_init.sql
```

---

## Rutas

### Públicas

| Ruta | Página | Descripción |
| --- | --- | --- |
| `/` | Home | Landing con todas las secciones |
| `/perfil` | Perfil | Perfil profesional completo |
| `/projects` | Proyectos | Listado de proyectos publicados |
| `/project/:slug` | Detalle | Caso de estudio de un proyecto |
| `/services` | Servicios | Precios, automatización y contacto |
| `/contact` | Contacto | Formulario y datos directos |

Las secciones de la home también tienen ancla: `#sobre-mi`, `#servicios`, `#proyectos`, `#tecnologias`, `#contacto`.

### Administración

| Ruta | Función |
| --- | --- |
| `/admin/login` | Inicio de sesión |
| `/admin/dashboard` | Resumen del contenido |
| `/admin/projects` | Listado y gestión de proyectos |
| `/admin/projects/nuevo` | Crear proyecto |
| `/admin/projects/:id` | Editar proyecto |
| `/admin/services` | Categorías y servicios |
| `/admin/technologies` | Tecnologías |
| `/admin/social` | Enlaces sociales |
| `/admin/documents` | Documentos descargables |
| `/admin/profile` | Perfil público |
| `/admin/messages` | Mensajes del formulario |
| `/admin/settings` | Ajustes del sitio |

---

## Modelo de datos

El esquema vive en `supabase/setup.sql` (instalación completa en un solo paso) y se apoya en Postgres con **Row Level Security** habilitado en todas las tablas.

| Tabla | Contenido |
| --- | --- |
| `profiles` | Perfil público y rol (`admin` / `user`) |
| `service_categories` | Categorías de servicios |
| `services` | Servicios dentro de cada categoría |
| `projects` | Proyectos con estados `draft`, `published`, `archived` |
| `project_images` | Galería de cada proyecto |
| `technologies` | Tecnologías y su categoría |
| `project_technologies` | Relación proyecto ↔ tecnología |
| `documents` | Documentos descargables y contador de descargas |
| `contact_messages` | Mensajes del formulario de contacto |
| `social_links` | Enlaces a redes y plataformas |
| `site_settings` | Ajustes por página y clave |

**Reglas de acceso (RLS):**

- Lectura pública de contenido publicado o activo.
- Solo un perfil con `role = 'admin'` puede crear, editar o borrar.
- Cualquier visitante puede **insertar** un mensaje de contacto, pero solo el admin puede leerlos.
- El bucket de Storage `portfolio` es de lectura pública y escritura exclusiva del admin.
- La función `is_admin()` centraliza la comprobación de rol dentro de Postgres.

> La `anon key` de Supabase es pública por diseño y va en el frontend. La `service_role` **nunca** debe usarse en este proyecto.

---

## Contenido estático y contenido dinámico

### Dinámico (Supabase)

Perfil, servicios, proyectos, tecnologías, documentos, redes y ajustes. Se cargan una sola vez al iniciar la app mediante `PortfolioDataProvider` y se comparten por contexto.

Si una consulta falla, esa parte cae en el contenido de respaldo; el resto del sitio sigue funcionando.

### Estático (código)

| Archivo | Qué controla |
| --- | --- |
| `src/lib/content.ts` | Contenido de respaldo (perfil, servicios, tecnologías, redes) |
| `src/lib/pricing.ts` | Precios de referencia en COP y textos de cotización |
| `src/lib/experience.ts` | Experiencia laboral actual (WPOSS) |
| `src/lib/navigation.ts` | Enlaces del menú principal |
| `src/lib/technology-logos.ts` | Mapa de logos oficiales y colores de marca |
| `src/assets/technologies/` | Archivos SVG de cada tecnología |

Para cambiar precios, experiencia o navegación no hace falta tocar la base de datos ni la interfaz.

---

## Puesta en marcha

### Requisitos

- **Node.js 22.x** (definido en `engines`)
- npm 10+
- Una cuenta y un proyecto de [Supabase](https://supabase.com) (opcional para desarrollo visual)

### Instalación

```bash
git clone https://github.com/keinergarcia/Portafolio-Nuevo.git
cd Portafolio-Nuevo
npm install
```

`npm install` ejecuta `patch-package` automáticamente para aplicar un parche a `@react-three/drei` (corrige una condición de carrera al desmontar `<Html>` dentro del canvas).

### Variables de entorno

Crea un archivo `.env` en la raíz a partir de `.env.example`:

```env
VITE_SUPABASE_URL=https://<tu-proyecto>.supabase.co
VITE_SUPABASE_ANON_KEY=<tu-anon-key>
VITE_SITE_URL=https://portafolio-elchivalez.vercel.app
```

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Sí (para datos reales) | URL del proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Sí (para datos reales) | Clave pública `anon` |
| `VITE_SITE_URL` | Recomendada | URL canónica y metadatos |

Sin variables, el sitio arranca con el contenido de respaldo y el formulario simula el envío. Esto permite trabajar en el diseño sin backend.

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Chequeo de tipos (`tsc -b`) + build de producción |
| `npm run preview` | Sirve el build local |
| `npm run lint` | Ejecuta Oxlint |

---

## Configurar Supabase

1. Crea un proyecto en <https://supabase.com/dashboard>.
2. Abre **SQL Editor → New query**, pega todo el contenido de `supabase/setup.sql` y ejecútalo. Esto crea tablas, índices, triggers, políticas RLS, la función `is_admin()`, el bucket `portfolio` y la tabla de documentos.
3. Ejecuta `supabase/seed.sql` para cargar el contenido inicial (categorías, servicios, tecnologías y enlaces).
4. En **Authentication → Users → Add user**, crea el usuario administrador con correo y contraseña, con **Auto Confirm User** activado.
5. Convierte ese usuario en administrador:

```sql
update public.profiles
set role = 'admin'
where id = '<UUID-del-usuario>';
```

6. Copia la URL y la `anon key` del proyecto (Settings → API) en tu `.env`.
7. Sube la foto de perfil y los documentos desde el panel; se guardan en el bucket `portfolio`.

---

## Panel de administración

1. Entra a `/admin` e inicia sesión.
2. **Dashboard:** vista general del contenido.
3. **Proyectos:** crea un proyecto con título, `slug`, descripción corta, problema, solución, características, resultados, portada, galería, tecnologías, enlaces y estado. Solo los proyectos en estado `published` aparecen en el sitio.
4. **Servicios y tecnologías:** edita categorías, servicios y el orden en que se muestran.
5. **Documentos:** sube la hoja de vida, títulos o certificados; el contador de descargas se actualiza solo.
6. **Mi perfil:** foto, nombre, cargo, biografía, formación, experiencia, ubicación y contacto.
7. **Mensajes:** revisa y gestiona los mensajes del formulario.
8. **Ajustes y enlaces sociales:** configuración general del sitio.

Los cambios se reflejan al recargar el sitio público.

---

## Animaciones y rendimiento

La parte 3D es la más costosa del proyecto, así que está optimizada por capas:

- **Niveles de calidad** (`useSpaceTier`): móvil, tablet y escritorio cambian la cantidad de estrellas, partículas, anillos y el DPR máximo.
- **Renderizado bajo demanda:** los canvas se pausan cuando salen del viewport (`useInViewport`).
- **Carga diferida:** el splash, el fondo global, el hero 3D y el panel de administración se cargan en chunks separados.
- **Estela del puntero:** se desactiva en dispositivos táctiles (`pointer: coarse` y `hover: none`), donde no tiene sentido.
- **Movimiento reducido:** la interfaz respeta `prefers-reduced-motion`, pero las animaciones de identidad (splash, logo 3D, logos flotantes y estela) se mantienen activas a propósito para que la experiencia no se vea “rota” en equipos con esa preferencia.

El sitio se verificó sin errores de consola ni scroll horizontal en 320, 360, 375, 390, 412, 430, 768, 844×390, 1440 y 1920 px.

---

## Despliegue en Vercel

El proyecto se despliega automáticamente al hacer *push* a `main`.

`vercel.json` define:

- Framework `vite`, salida en `dist`.
- **Rewrite** de todas las rutas a `index.html` para que React Router funcione al recargar (SPA).
- **Cache inmutable** de un año para `/assets/*` (los archivos llevan hash).
- Cabeceras de seguridad: `X-Content-Type-Options`, `X-Frame-Options` y `Referrer-Policy`.

Variables que deben existir en Vercel (Production y Preview): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` y `VITE_SITE_URL`.

---

## Convenciones y decisiones técnicas

- **Una sola tipografía:** Inter en pesos 400–700, también para `font-display` y `font-mono`.
- **Logos oficiales:** cada tecnología usa su SVG de marca; no se dibujan logos a mano.
- **Sin `StrictMode`:** se desactivó a propósito porque el doble montaje de desarrollo provoca una carrera entre el canvas de React Three Fiber y `<Html>` de Drei (`Attempted to synchronously unmount a root`). Está documentado en `src/main.tsx`.
- **Splash de arranque:** `index.html` pinta una capa negra (`#boot-splash`) para evitar el destello blanco; el componente `SplashScreen` la retira. En `/admin` se retira de inmediato porque allí no hay intro.
- **Contenido de respaldo:** el sitio prioriza Supabase, pero nunca queda vacío por un fallo de red.
- **Rutas del panel:** el guard de sesión está en `AdminLayout`; la autorización real la aplica RLS en Postgres.
- **Accesibilidad:** enlace “Saltar al contenido”, etiquetas `aria-label`, foco visible y contraste alto sobre fondo oscuro.
- **SEO:** metadatos base, Open Graph y Twitter Card en `index.html`; el idioma del documento es `es`.

---

## Pendientes conocidos

- Metadatos dinámicos por ruta (hoy son estáticos para todo el sitio).
- Protección antispam en el formulario de contacto (hoy solo valida en el cliente).
- Pruebas automatizadas (el proyecto se valida con auditorías manuales en navegador).
- Publicar los proyectos reales desde el panel: el sitio está listo, pero la base aún no tiene proyectos publicados.

---

## Contacto

**Keiner García — ElChivalez**  
Desarrollador de Software · Playa de Belén, Norte de Santander, Colombia

- Sitio: <https://portafolio-elchivalez.vercel.app/>
- GitHub: <https://github.com/keinergarcia>
- LinkedIn: <https://www.linkedin.com/in/keiner-garcía-ortiz-5b15a3402/>
- Correo: <keiner.garciaortiz@gmail.com>
- WhatsApp: [+57 316 761 9309](https://wa.me/573167619309)
