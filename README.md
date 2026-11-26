# MegaByte — Catálogo Web (Maracaibo)

Catálogo web estático para **MegaByte Maracaibo**, enfocado en la exhibición de laptops nuevas y refurbished, tablets y tecnología, con consulta directa vía WhatsApp.

## Stack tecnológico

- **[Astro](https://astro.build/)** (`^7.4.13`) — Generación de sitio estático y optimización de imágenes (`astro:assets` en formato WebP).
- **[React](https://react.dev/)** (`^19.3.1`) — Islas interactivas para el catálogo, búsqueda, filtros y modales.
- **[Tailwind CSS](https://tailwindcss.com/)** (`^4.3.5` con `@tailwindcss/vite`) — Estilos y sistema de diseño ([DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)).
- **[TypeScript](https://www.typescriptlang.org/)** (`^6.0.3`) — Tipado estricto.
- **[Motion](https://motion.dev/)** (`^14.14.0`) y **[Lucide React](https://lucide.dev/)** (`^1.80.0`) — Animaciones e iconografía.
- **[React Hook Form](https://react-hook-form.com/)** + **[Zod](https://zod.dev/)** — Validación de formularios en modales de consulta.
- **[@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)** — Generación automática de `sitemap.xml` para `https://megabyte-mcbo.pages.dev`.

## Características principales

- Catálogo interactivo con búsqueda, filtros por categoría, marca y rango de precio, y ordenamiento (`src/components/CatalogApp.tsx`).
- Vista ampliada de imágenes de productos (`src/components/ImageLightboxModal.tsx`).
- Flujo de consulta y cotización directa por WhatsApp (`src/components/WhatsAppInquiryModal.tsx` y `src/components/FloatingWhatsApp.tsx`).
- Configuración centralizada de marca, métodos de pago y datos de contacto (`src/data/brand.ts` y `src/data/products.ts`).
- Metadatos SEO y etiquetas estructuradas (`src/components/SeoHead.astro`).

## Estructura del proyecto

```text
├── public/                 # Archivos estáticos públicos
├── src/
│   ├── assets/             # Logos e imágenes de productos optimizadas por Astro
│   ├── components/         # Componentes Astro y React (.astro / .tsx)
│   ├── data/               # Datos de marca (brand.ts) y catálogo (products.ts)
│   ├── layouts/            # Layout base (BaseLayout.astro)
│   ├── lib/                # Utilidades y SVGs de marcas
│   ├── pages/              # Páginas (index.astro)
│   └── styles/             # Estilos globales (global.css)
├── astro.config.mjs        # Configuración de Astro, React, Sitemap y Tailwind
├── DESIGN_SYSTEM.md        # Especificación del sistema de diseño
└── package.json            # Dependencias y scripts
```

## Requisitos y uso

Se recomienda utilizar **pnpm** como gestor de paquetes:

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo local
pnpm dev

# Servidor de desarrollo accesible en la red local (LAN)
pnpm dev:lan

# Verificar tipos y sintaxis de Astro / TypeScript
pnpm check
pnpm typecheck

# Compilar para producción (genera dist/)
pnpm build

# Previsualizar el build de producción
pnpm preview
```
