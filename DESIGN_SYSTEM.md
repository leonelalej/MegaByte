# Design System Specification — MegaByte Maracaibo (`DESIGN_SYSTEM.md`)

> **Artefacto Canónico**: `DESIGN_SYSTEM.md`
> **Marca**: MegaByte Maracaibo (`@megabyte.mcbo` · C.C. Gran Bazar, Locales ML 2419 y ML 2420)
> **Estado**: Actualizado para Rediseño Minimalista Dual-Theme & Zero-Lag Performance v6.0
> **Versión**: 6.0.0

---

## Design Read (v6.0 Apple-Minimalist Performance & Dual-Theme)

```text
Design Read:
1. Dirección/Chasis: B+E (Apple-Minimalist Precision Spec Instrument) — Inspirado en la limpieza y jerarquía respirable de Gamatech y LunaTech, anclado en el azul cobalto oficial de MegaByte (#0071CA). Modo Claro por defecto (#F5F7FA lienzo frío + #FFFFFF tarjetas planas) y Modo Oscuro Obsidiana opcional vía clase .dark en <html> (#070B14 lienzo + #0F172A tarjetas).
2. Jerarquía y Tokens: Light (:root) usa --color-bg-primary (#F5F7FA), --color-surface-card (#FFFFFF), --color-surface-subtle (#EDF1F7), --color-surface-photo (#FFFFFF), --color-text-primary (#0F172A, 17.85:1 en tarjeta), --color-brand-primary (#0071CA, 4.98:1 con blanco), --color-whatsapp (#15803D, 5.02:1 con blanco); Dark (html.dark) usa --color-bg-primary (#070B14), --color-surface-card (#0F172A), --color-surface-photo (#FFFFFF para fotografías limpias sin halos grises), --color-text-primary (#F8FAFC, 18.81:1), --color-brand-accent / --color-brand-primary-deep / --color-brand-electric (#38BDF8, >=7.19:1) y --color-whatsapp-text (#4ADE80, 8.55:1 en #052E16).
3. Firma de Oficio: Cero saturación visual y cero lag en laptops: 0 backdrop-filter: blur(), 0 @keyframes infinitos, 0 Framer Motion en modales (transición CSS GPU de 160ms), .mb-section-cv (content-visibility: auto) para secciones bajo el fold, .mb-hero-ambient mediante radial-gradient CSS puro sin filter: blur(), y .mb-flat-card con ZERO NESTED CARDS y elevación sutil de -2px [Beyond-Baseline: Doble tema instantáneo sin flash previo al primer pintado mediante script síncrono en BaseLayout.astro + fotos sobre --color-surface-photo siempre nítidas].
```

---

## Runtime Contract

```yaml
tier: Tier-1
builder_model: inherit
critic_model: inherit
dispatch_receipt: "[ModelDispatch: role=minimalist-dual-theme-tokens requested=inherit resolved=active level=L4]"
allowed_edit_surfaces:
  phase_a1_styles_layout: ["src/styles/global.css", "src/layouts/BaseLayout.astro", "DESIGN_SYSTEM.md"]
  phase_a2_modals_toggle: ["src/components/WhatsAppInquiryModal.tsx", "src/components/ImageLightboxModal.tsx", "src/components/FloatingWhatsApp.tsx", "src/components/ThemeToggle.tsx"]
  phase_b_sections_catalog: ["src/components/CatalogApp.tsx", "src/components/HeroShowcase.tsx", "src/sections/**", "src/pages/**"]
  critics: [] # Evaluadores estrictamente read-only
```

## Craft Budget

```yaml
craft_budget:
  signature_skill: "design-system-tokens"
  focal_zone: "Header minimalista con ThemeToggle + Hero respirable (.mb-hero-ambient) + Grilla de Catálogo con tarjetas planas .mb-flat-card"
  quiet_zones: "Tarjetas planas de producto (.mb-flat-card), FAB tranquilo .mb-wa-fab sin pulso infinito, secciones inferiores con .mb-section-cv"
  guards:
    gpu_only_props: ["transform", "opacity"]
    backdrop_blur_allowed: false
    infinite_keyframes_allowed: false
    max_canvases: 0
    reduced_motion: "instant-final-frame"
```

## Capability & Skill Manifest

```yaml
chassis: B+E # B (Industrial Spec-Sheet) + E (The Precision Instrument)
design_skills: ["brand-guidelines", "design-driven", "design-system-tokens", "frontend-design"]
build_skills: ["tailwind-4", "forms-validation-react", "micro-interactions", "emil-kowalski", "astro-seo-local"]
critic_skills: ["ai-design-check-stageshow", "verification-before-completion"]
gates: ["verify-frontend-gates", "token-audit", "astro-check", "tsc"]
```

---

## 1. Dirección Estética, Voz y Reglas Generativas

- **Chasis Arquetípico**: **Apple-Minimalist Precision Spec Instrument (`B+E`)** — Espacios limpios, contraste alto sin ruido ni capas borrosas, inspirado en la contención visual de Gamatech y LunaTech con la identidad cobalto `#0071CA` de MegaByte Maracaibo.
- **Vector Triaxial de Diales**:
  - `DESIGN_VARIANCE`: `3` (jerarquía clara, hero limpio y respirable, grilla escaneable de 67 laptops)
  - `MOTION_INTENSITY`: `2` (micro-interacciones sobrias: lift `-2px` en tarjetas, press `0.97` en botones, modales CSS de `160ms`; **cero animaciones infinitas** y **cero lag al filtrar o hacer scroll**)
  - `VISUAL_DENSITY`: `6` (datos esenciales — modelo, CPU/RAM/SSD/GPU, precio USD — sin cajitas repetitivas)
- **Identidad Verbal (`brand-guidelines`)**:
  - **Voz inmutable**: Guía técnico cercano, directo y transparente en Maracaibo.
  - **Espectro**: Cercano/profesional, especificaciones verificadas, precios reales en USD y Bs. BCV, nunca «precio al DM».
- **Las 3 Reglas Generativas Mecánicas**:
  1. **Retícula y Densidad**: Catálogo responsivo sobre `--color-bg-primary` (`1` columna móvil `< 640px`, `2` columnas tablet `sm/md`, `3` columnas desktop `lg`, `4` columnas `xl`), con `.mb-section-cv` (`content-visibility: auto; contain-intrinsic-size: auto 480px;`) en secciones fuera de pantalla.
  2. **Superficie Plana (`ZERO NESTED CARDS CONTRACT`)**: Tarjetas de producto planas (`border: 1px solid var(--color-border-subtle)`, `border-radius: var(--radius-2xl)`, `background: var(--color-surface-card)`) directamente sobre `--color-bg-primary`, separadas exclusivamente por `gap` de grid y tipografía — jamás tarjetas dentro de tarjetas ni contenedores externos con borde alrededor de la grilla.
  3. **Tipografía Funcional**: Títulos en **Plus Jakarta Sans** (`font-display`), UI y cuerpo en **DM Sans** (`font-sans`), y cifras numéricas/precios en **JetBrains Mono** (`font-mono` / `.tabular-price` dentro de `<span>` o `<data>`, nunca `<p>`).

---

## 2. Sistema Dual-Theme (Light Default + `.dark` Obsidian) y Matriz WCAG 2.2 AA

Anclado en el azul oficial extraído del logotipo HD de MegaByte (`src/assets/brand/logo.jpg`, `1080×1080`): **`#0071CA`**.

### 2.1 Modo Claro por Defecto (`:root` / `@theme`)

| Rol Visual | Token CSS / Tailwind v4 | Hex | Uso Permitido |
|---|---|---|---|
| **Lienzo principal** | `--color-bg-primary` / `--color-surface-catalog` (`bg-bg-primary`) | `#F5F7FA` | Fondo limpio Apple-cool de `<body>` y espacios entre tarjetas |
| **Tarjeta plana** | `--color-surface-card` (`bg-surface-card`) | `#FFFFFF` | Tarjetas `.mb-flat-card`, inputs, header, modales y botones secundarios |
| **Superficie sutil / hover** | `--color-surface-subtle` (`#EDF1F7`) / `--color-surface-hover` (`#E5EBF3`) | `#EDF1F7` / `#E5EBF3` | Pills inactivas, inputs sutiles y estados hover |
| **Marco fotográfico** | `--color-surface-photo` (`bg-surface-photo`) | `#FFFFFF` | Fondo blanco dedicado detrás de fotos de laptops en **ambos temas** |
| **Tinta en claro** | `--color-text-primary` (`#0F172A`) / `--color-text-secondary` (`#334155`) / `--color-text-muted` (`#526074`) | `#0F172A` / `#334155` / `#526074` | Titulares, modelos, specs, metadatos y referencias BCV |
| **Tinta inversa** | `--color-text-inverse` (`text-text-inverse`) | `#FFFFFF` | Texto blanco sobre botones sólidos `#0071CA`, `#15803D` y `#6D1ED4` |
| **Bordes 1px** | `--color-border-subtle` (`#E2E8F0`) / `--color-border-strong` (`#CBD5E1`) / `--color-border-interactive` (`#94A3B8`) | `#E2E8F0` / `#CBD5E1` / `#94A3B8` | Borde único de tarjeta, divisores internos, inputs y hover sutil |
| **Marca Cobalto** | `--color-brand-primary` (`#0071CA`) / `--color-brand-primary-hover` (`#005BA3`) / `--color-brand-primary-deep` (`#004B87`) | `#0071CA` / `#005BA3` / `#004B87` | Botones primarios, texto activo sobre badges suaves, foco y enlaces |
| **Tintes y acentos Sky** | `--color-brand-soft` (`#EBF5FF`) / `--color-brand-border` (`#BFDBFE`) / `--color-brand-accent` (`#0369A1`) / `--color-brand-accent-soft` (`#E0F2FE`) / `--color-brand-electric` (`#0284C7`) | `#EBF5FF` / `#BFDBFE` / `#0369A1` / `#E0F2FE` / `#0284C7` | Badges técnicos, tintes suaves y acentos visuales |

### 2.2 Modo Oscuro Obsidiana (`html.dark`)

Activado añadiendo `.dark` en `<html>` (con `@custom-variant dark (&:where(.dark, .dark *));` en Tailwind v4):

| Rol Visual | Token CSS / Tailwind v4 | Hex | Regla Dual-Theme & Contraste |
|---|---|---|---|
| **Lienzo oscuro** | `--color-bg-primary` / `--color-surface-catalog` | `#070B14` | Fondo obsidiana minimalista estilo Gamatech/LunaTech |
| **Tarjeta oscura** | `--color-surface-card` | `#0F172A` | Tarjetas `.mb-flat-card` y modales en modo oscuro |
| **Sutil / hover oscuro** | `--color-surface-subtle` / `--color-surface-hover` | `#162033` / `#1E293B` | Chips, campos de entrada y estados hover |
| **Marco fotográfico** | `--color-surface-photo` | `#FFFFFF` | Mantiene respaldo blanco limpio para fotos de laptops sin bordes grises |
| **Tinta en oscuro** | `--color-text-primary` (`#F8FAFC`) / `--color-text-secondary` (`#CBD5E1`) / `--color-text-muted` (`#94A3B8`) | `#F8FAFC` / `#CBD5E1` / `#94A3B8` | Todos >= `6.36:1` sobre superficies oscuras |
| **Bordes oscuros** | `--color-border-subtle` (`#1E293B`) / `--color-border-strong` (`#334155`) / `--color-border-interactive` (`#475569`) | `#1E293B` / `#334155` / `#475569` | Delimitación limpia de 1px sin saturación |
| **Marca en oscuro** | `--color-brand-primary` (`#0071CA`) / `--color-brand-primary-hover` (`#005BA3`) · `--color-brand-accent` / `--color-brand-primary-deep` / `--color-brand-electric` (`#38BDF8`) · `--color-brand-soft` (`#0C2544`) / `--color-brand-border` (`#1D4ED8`) | `#0071CA` / `#005BA3` / `#38BDF8` / `#0C2544` / `#1D4ED8` | Botones sólidos mantienen `#0071CA` (`4.98:1` con `#FFFFFF`), mientras textos/pills sobre oscuro escalan a `#38BDF8` sobre `#0C2544` (`7.19:1`) o `#0F172A` (`8.33:1`) |
| **WhatsApp / Zelle / Estado oscuro** | `--color-whatsapp-soft` (`#052E16`) / `--color-whatsapp-text` (`#4ADE80`) · `--color-zelle-soft` (`#2E1065`) · `--color-danger` (`#F87171`) / `--color-danger-soft` (`#450A0A`) · `--color-warning` (`#FBBF24`) / `--color-warning-soft` (`#451A03`) | — | Badges y alertas legibles (`>= 5.84:1`) en modo oscuro |

### 2.3 Tokens Auténticos de Conversión, Pagos, Redes y Alias Legacy

| Marca / Alias | Token CSS / Tailwind v4 | Hex | Regla de Uso & Accesibilidad |
|---|---|---|---|
| **WhatsApp CTA** | `--color-whatsapp` (`#15803D`) / `--color-whatsapp-hover` (`#166534`) | `#15803D` / `#166534` | **Obligatorio** en botones y FAB con texto o ícono blanco (`5.02:1` / `7.13:1` WCAG AA/AAA). |
| **WhatsApp Soft / Text** | `--color-whatsapp-soft` (`#DCFCE7` claro / `#052E16` oscuro) / `--color-whatsapp-text` (`#166534` claro / `#4ADE80` oscuro) | — | Badges «Disponible hoy» (`6.49:1` claro, `8.55:1` oscuro). |
| **WhatsApp Emblem** | `--color-whatsapp-brand` (`#25D366`) / `--color-whatsapp-brand-dark` (`#128C7E`) | `#25D366` / `#128C7E` | **EXCLUSIVO** para ícono SVG oficial y `.mb-live-dot`. **PROHIBIDO** como fondo de texto blanco (`1.98:1`). |
| **Zelle** | `--color-zelle` (`#6D1ED4`) / `--color-zelle-soft` (`#F3E8FF` claro / `#2E1065` oscuro) | `#6D1ED4` / `#F3E8FF` | Emblema oficial Zelle (`7.54:1` blanco sobre `#6D1ED4`). |
| **Instagram** | `--color-ig-1`..`--color-ig-4` *(y `--color-ig-start/mid/end`, `--gradient-instagram`)* | `#F58529`, `#DD2A7B`, `#8134AF`, `#515BD4` | `<stop>` SVG del logo Instagram y acento visual `@megabyte.mcbo`. |
| **Alias Legacy** | `--color-surface-hero` (`#071324` claro / `#070B14` oscuro), `--color-surface-hero-elevated` (`#0E1F3A` / `#0F172A`), `--color-surface-hero-border` (`#1E3A5F` / `#1E293B`), `--color-text-on-dark` (`#F8FAFC`), `--color-text-on-dark-muted` (`#CBD5E1`), `--color-surface-catalog` | — | Preservados para compatibilidad de scrims (`bg-surface-hero/65`) y transiciones de secciones. |

### 2.4 Verificación Exacta de Contraste WCAG 2.2 (Mínimo AA: `4.5:1` texto normal)

| Par de Color (Foreground / Background) | Ratio Exacto | Nivel WCAG 2.2 |
|---|---|---|
| **Light**: `#0F172A` (`--color-text-primary`) sobre `#FFFFFF` | **17.85:1** | AAA |
| **Light**: `#0F172A` sobre `#F5F7FA` (`--color-bg-primary`) | **16.63:1** | AAA |
| **Light**: `#334155` (`--color-text-secondary`) sobre `#FFFFFF` / `#F5F7FA` | **10.35:1** / **9.65:1** | AAA |
| **Light**: `#526074` (`--color-text-muted`) sobre `#FFFFFF` / `#F5F7FA` / `#EDF1F7` | **6.39:1** / **5.96:1** / **5.64:1** | AA+ |
| **Light**: `#FFFFFF` sobre `#0071CA` (`--color-brand-primary`) | **4.98:1** | AA |
| **Light**: `#FFFFFF` sobre `#005BA3` (`--color-brand-primary-hover`) | **6.94:1** | AA |
| **Light**: `#004B87` (`--color-brand-primary-deep`) sobre `#EBF5FF` (`--color-brand-soft`) | **8.08:1** | AAA |
| **Light**: `#0369A1` (`--color-brand-accent`) sobre `#FFFFFF` | **5.93:1** | AA |
| **Light**: `#FFFFFF` sobre `#15803D` (`--color-whatsapp`) | **5.02:1** | AA |
| **Light**: `#166534` sobre `#DCFCE7` (`--color-whatsapp-soft`) | **6.49:1** | AA |
| **Light**: `#6D1ED4` sobre `#F3E8FF` / `#FFFFFF` sobre `#6D1ED4` | **6.39:1** / **7.54:1** | AA / AAA |
| **Light**: `#B91C1C` sobre `#FFFFFF` / `#FEF2F2` · `#B45309` sobre `#FEF3C7` | **6.47:1** / **5.91:1** · **4.51:1** | AA |
| **Dark**: `#F8FAFC` (`--color-text-primary`) sobre `#070B14` / `#0F172A` | **18.81:1** / **17.06:1** | AAA |
| **Dark**: `#CBD5E1` (`--color-text-secondary`) sobre `#070B14` / `#0F172A` | **13.26:1** / **12.02:1** | AAA |
| **Dark**: `#94A3B8` (`--color-text-muted`) sobre `#070B14` / `#0F172A` / `#162033` | **7.68:1** / **6.96:1** / **6.36:1** | AA+ / AAA |
| **Dark**: `#38BDF8` (`--color-brand-accent`/`deep`) sobre `#070B14` / `#0F172A` / `#0C2544` | **9.19:1** / **8.33:1** / **7.19:1** | AAA |
| **Dark**: `#4ADE80` (`--color-whatsapp-text`) sobre `#052E16` / `#0F172A` | **8.55:1** / **10.25:1** | AAA |
| **Dark**: `#F87171` sobre `#0F172A` / `#450A0A` · `#FBBF24` sobre `#451A03` | **6.45:1** / **5.84:1** · **8.97:1** | AA / AAA |

### 2.5 Regla Estricta del Gate `token-audit.mjs`

El gate automático `token-audit.mjs` **prohíbe**:
1. Valores literales `#hex`, `rgb()`, `rgba()`, `hsl()` u `oklch()` fuera de líneas de definición de custom properties (`--*: ...;`) en `.css` (¡incluso en comentarios!).
2. Clases literales de Tailwind: `bg-white`, `bg-black`, `text-white`, `text-black`, `border-white`, `border-black`, y escalas `gray-*`, `slate-*`, `zinc-*`, `neutral-*`, `stone-*`.
3. En SVGs (`.tsx` / `.astro`), usar siempre `fill="var(--color-...)"`, `stroke="var(--color-...)"` o `stopColor="var(--color-ig-1)"`.

---

## 3. Sistema Tipográfico y Zero-CLS (`Better Typography` + Hue Flags)

- `mono_for_code`: `true`
- `mono_for_metrics`: `true` *(alineación tabular de precios USD, referencias BCV y specs RAM/SSD)*
- **Encabezados & Títulos de Laptop (`font-display`)**: `Plus Jakarta Sans` (`600`, `700`, `800`, `letter-spacing: -0.025em`).
- **Cuerpo, UI & Descripciones (`font-sans`)**: `DM Sans` (`400`, `500`, `600`, `line-height: 1.55`).
- **Precios & Métricas (`font-mono` / `.tabular-price`)**: `JetBrains Mono` (`400`, `500`, `600`, `700`, `font-feature-settings: "tnum" 1, "zero" 1`).
- **Regla Anti-Slop `mono-prose`**: **NUNCA** aplique `font-mono` o `.tabular-price` directamente en `<p>`. Úselo únicamente en `<span>` o `<data>`.
- **Zero-CLS**: `preconnect` + Google Fonts `display=swap` + `@font-face` métricos (`"Plus Jakarta Sans Fallback"`, `"DM Sans Fallback"`, `"JetBrains Mono Fallback"`).

---

## 4. Contrato Estricto: ZERO NESTED CARDS (`Cero Tarjetas Anidadas`)

Este catálogo exhibe **67 equipos**. Reglas obligatorias:

1. **Una sola capa por tarjeta (`.mb-flat-card`)**:
   - Superficie plana en reposo (`background: var(--color-surface-card)`, `border: 1px solid var(--color-border-subtle)`, `border-radius: var(--radius-2xl)`, `box-shadow: none`) directamente sobre `--color-bg-primary`.
   - En hover desktop (`@media (hover: hover) and (pointer: fine)`): elevación ligera `translateY(-2px)`, borde `--color-border-strong` y sombra limpia `--shadow-card-hover`. **Sin `::before` pseudo-bar** para cero costo de pintura por tarjeta.
   - Separación exclusivamente por `gap` de CSS Grid.
2. **Prohibido cajas dentro de tarjetas**:
   - **NO** envuelva la grilla de 67 productos en un contenedor con borde + fondo + sombra.
   - **NO** añada borde o sombra propia al contenedor de imagen (`bg-surface-photo` limpio dentro de la tarjeta).
   - **NO** encierre specs individuales en múltiples cajitas con borde ni encierre el precio en un recuadro (use `.mb-flat-card-divider` y tipografía tabular).
3. **Guardia CSS**: `.mb-flat-card .mb-flat-card` neutraliza cualquier tarjeta anidada accidental.

---

## 5. Arquitectura de Rendimiento Zero-Lag & Utilidades (`src/styles/global.css`)

**Reglas absolutas de rendimiento para laptops:**
- **ZERO `backdrop-filter: blur()`** y **ZERO `filter: blur(...)`** en utilidades CSS y componentes.
- **ZERO `@keyframes` infinitos** (eliminados `mb-live-ping`, `mb-wa-pulse` y `mb-marquee` para cero repaints en reposo).
- **ZERO Framer Motion JS en modales** (sustituido por `.mb-modal-backdrop` y `.mb-modal-panel` de 160ms en CSS puro).

| Utilidad / Keyframe | Rol Visual | Restricción GPU & A11y |
|---|---|---|
| `.mb-hero-ambient` | Halo ambiental sutil en Hero vía `--hero-ambient-glow` (`radial-gradient` puro) | Cero `filter: blur()`; se adapta automáticamente entre `:root` y `html.dark` |
| `.mb-section-cv` | `content-visibility: auto; contain-intrinsic-size: auto 480px;` | Acelera el primer pintado en secciones debajo del fold |
| `.mb-modal-backdrop` / `.mb-modal-panel` | Entrada CSS finita (`160ms cubic-bezier(0.23, 1, 0.32, 1)`) con `opacity` y `transform` | Cero JS de animación; desactivado en `prefers-reduced-motion` |
| `.mb-flat-card` | Tarjeta plana con border `1px` y hover `-2px` en desktop | Solo `transform`, `box-shadow`, `border-color`; sin pseudo-elementos animados |
| `.mb-btn-primary` / `.mb-btn-whatsapp` / `.mb-btn-secondary` | Botones táctiles `>= 44px` (`2.75rem`) con press `scale(0.97)` | Contraste `>= 4.98:1` |
| `.mb-wa-fab` | FAB flotante tranquilo estilo Gamatech (`56×56px`, `rounded-2xl`, `--color-whatsapp`) | Solo `hover: scale(1.05)` / `active: scale(0.95)`; **cero pulso infinito** |
| `.mb-live-dot` | Punto verde estático «Disponible hoy» (`--color-whatsapp-brand`) | **Cero animación continua** |
| `.mb-icon-nudge` / `.mb-icon-nudge-y` | Nudge de `+3px` X / `+2px` Y al hover del padre en desktop | Solo `transform`; `none` en `reduced-motion` |

---

## 6. Física de Movimiento, Mobile-Native y Contrato de `BaseLayout.astro`

- **Motion (`emil-kowalski`)**:
  - **Cero animación en filtros frecuentes** (tabs, búsqueda, ordenamiento).
  - **Duraciones**: `--duration-instant` (`75ms`), `--duration-fast` (`150ms`), `--duration-normal` (`250ms`), `--duration-slow` (`400ms`). **Prohibido `transition-all`** o animar propiedades de layout.
  - **Hover solo desktop**: `@media (hover: hover) and (pointer: fine)`.
  - **Capas (`z-index`)**: `--z-sticky` (`20`), `--z-dropdown` (`30`), `--z-overlay` (`40`), `--z-modal` (`50`), `--z-toast` (`60`). **Prohibido `z-[9999]`**.
  - **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` desactiva animaciones y colapsa transiciones a `0.01ms`.
- **Zero-Flash Theme Hydration (`BaseLayout.astro`)**:
  - Incluye un `<script is:inline>` síncrono en `<head>` antes del renderizado del cuerpo que lee `localStorage.getItem('megabyte_theme')` (por defecto `'light'`; aplica `.dark` a `document.documentElement` solo si está guardado `'dark'`), evitando cualquier destello FOUC entre temas.
  - Mantiene intactos los props (`title`, `description`, `useCustomHeadSeo`, `wrapMain`, `bodyClass`, `lang = 'es-VE'`), Google Fonts `display=swap`, skip-link `#contenido-principal` y slots `head`, `header`, default, `footer`.
