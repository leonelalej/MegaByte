# Design System Specification — MegaByte Maracaibo (`DESIGN_SYSTEM.md`)

> **Artefacto Canónico**: `DESIGN_SYSTEM.md`
> **Marca**: MegaByte Maracaibo (`@megabyte.mcbo` · C.C. Gran Bazar, Locales ML 2419 y ML 2420)
> **Estado**: Actualizado para Rediseño Flagship Tech v5.0 (Implementación UI, Logos Oficiales & Micro-interacciones)
> **Versión**: 5.0.0

---

## Design Read (v5.0 Flagship Tech Upgrade)

```text
Design Read:
1. Dirección/Chasis: B+E+D (Electric Flagship Instrument) — Retail tecnológico venezolano de alto contraste para compradores en Maracaibo: escenario Hero y Footer en obsidiana azulada (#071324) con acento cobalto oficial (#0071CA) y sky eléctrico (#38BDF8), contrastando contra un lienzo de catálogo frío (#F4F7FB) y tarjetas blancas planas de ficha técnica.
2. Jerarquía y Tokens: --color-surface-hero (#071324), --color-surface-hero-elevated (#0E1F3A), --color-surface-catalog / --color-bg-primary (#F4F7FB), --color-surface-card (#FFFFFF), --color-text-on-dark (#F8FAFC, 17.8:1), --color-brand-electric (#38BDF8, 8.69:1 en oscuro), --color-whatsapp (#15803D, 5.02:1 texto blanco) vs --color-whatsapp-brand (#25D366 solo íconos/dots), --color-zelle (#6D1ED4), --color-ig-1..4; escala tipográfica Plus Jakarta Sans + DM Sans + JetBrains Mono (tabular-nums).
3. Firma de Oficio: Escenario Hero con malla radial cobalto y grilla técnica CSS de 28px (.mb-hero-stage + .mb-tech-grid), tarjetas .mb-flat-card estrictamente planas en reposo con revelación superior cobalto-sky + elevación de -4px en hover desktop, logos vectoriales oficiales (WhatsApp, Instagram, Zelle, Pago Móvil, Efectivo USD, marcas tech), punto vivo .mb-live-dot y FAB flotante .mb-wa-fab con pulso suave respetando prefers-reduced-motion [Beyond-Baseline: Escenario dark-tech de vitrina hardware enmarcado sobre catálogo claro sin imágenes pesadas ni tarjetas anidadas].
```

---

## Runtime Contract

```yaml
tier: Tier-1
builder_model: inherit
critic_model: inherit
dispatch_receipt: "[ModelDispatch: role=redesign-tokens requested=inherit resolved=active level=L4]"
allowed_edit_surfaces:
  step1a_brand_icons: ["src/components/BrandIcons.tsx", "src/lib/brand-svgs.ts"]
  step1b_design_tokens: ["DESIGN_SYSTEM.md", "src/styles/global.css"]
  step2_ui_redesign: ["src/components/**", "src/sections/**", "src/pages/**"]
  critics: [] # Evaluadores estrictamente read-only
```

## Craft Budget

```yaml
craft_budget:
  signature_skill: "micro-interactions"
  focal_zone: "Header + Escenario Hero Obsidian-Cobalt (.mb-hero-stage) + Grilla de Catálogo con Filtros Sticky + Flagship Footer"
  quiet_zones: "Tarjetas planas de producto en reposo (.mb-flat-card), ficha de tienda/pagos y modales WhatsApp (transiciones GPU <= 250ms)"
  guards:
    gpu_only_props: ["transform", "opacity"]
    max_canvases: 0
    reduced_motion: "instant-final-frame"
```

## Capability & Skill Manifest

```yaml
chassis: B+E+D # B (Industrial Spec-Sheet) + E (The Precision Instrument) + D (Kinetic Utility)
design_skills: ["brand-guidelines", "design-driven", "design-system-tokens", "frontend-design"]
build_skills: ["tailwind-4", "forms-validation-react", "micro-interactions", "emil-kowalski", "astro-seo-local"]
critic_skills: ["ai-design-check-stageshow", "verification-before-completion"]
gates: ["verify-frontend-gates", "token-audit", "astro-check", "tsc"]
```

---

## 1. Dirección Estética, Voz y Reglas Generativas

- **Chasis Arquetípico**: **Electric Flagship Instrument (`B+E+D`)** — Contraste deliberado entre **vitrina flagship oscura** (Hero y Footer en `#071324` con cobalto `#0071CA` + electric sky `#38BDF8`) y **catálogo técnico claro de alta legibilidad** (`#F4F7FB` con tarjetas `#FFFFFF` planas).
- **Vector Triaxial de Diales**:
  - `DESIGN_VARIANCE`: `4` (hero asimétrico con panel spotlight de equipo/métricas; grilla ordenada y escaneable de 67 laptops)
  - `MOTION_INTENSITY`: `4` (revelación superior cobalto y elevación táctil en tarjetas, nudges de íconos, punto vivo `.mb-live-dot`, pulso `.mb-wa-fab` y marquee opcional `.mb-marquee-track`; cero lag al filtrar)
  - `VISUAL_DENSITY`: `7` (alta legibilidad de CPU, RAM, SSD, GPU y precio en USD sin ruido visual)
- **Identidad Verbal (`brand-guidelines`)**:
  - **Voz inmutable**: Guía técnico cercano, directo y transparente en Maracaibo.
  - **Espectro**: Cercano/profesional (tuteo respetuoso), técnico accesible (specs exactas sin jerga innecesaria), cero exageración comercial ("precio real en USD", nunca "precio al DM" ni "de remate").
- **Las 3 Reglas Generativas Mecánicas**:
  1. **Retícula y Densidad**: Catálogo responsivo sobre `--color-bg-primary` (`#F4F7FB`: `1` columna móvil `< 640px`, `2` columnas tablet `sm/md`, `3` columnas desktop `lg`, `4` columnas `xl`), manteniendo el catálogo visible cerca o sobre el fold.
  2. **Superficie Plana (`ZERO NESTED CARDS CONTRACT`)**: Tarjetas de producto planas (`#FFFFFF` con borde `1px solid #E2E8F0`) directamente sobre `#F4F7FB`, separadas exclusivamente por `gap` de grid y tipografía — jamás tarjetas dentro de tarjetas ni contenedores externos con borde alrededor de la grilla.
  3. **Tipografía Funcional**: Títulos en **Plus Jakarta Sans** (`font-display`), descripción y UI en **DM Sans** (`font-sans`), y cifras de precio/especificaciones en **JetBrains Mono** (`font-mono` / `.tabular-price` dentro de `<span>` o `<data>`, nunca `<p>`).

---

## 2. Jerarquía de Color (Claro + Escenario Oscuro Flagship) y Matriz WCAG 2.2 AA

Anclada en el azul oficial extraído del logotipo HD de MegaByte (`src/assets/brand/logo.jpg`, `1080×1080`): **`#0071CA`**.

### 2.1 Superficies Claras del Catálogo (60-30-10)

| Proporción | Rol Visual | Token CSS / Tailwind v4 | Hex | Uso Permitido |
|---|---|---|---|---|
| **60%** | Lienzo frío de catálogo | `--color-bg-primary` / `--color-surface-catalog` (`bg-bg-primary`, `bg-surface-catalog`) | `#F4F7FB` | Fondo de `<body>`, secciones de catálogo y espacios entre tarjetas |
| **30%** | Superficie plana | `--color-surface-card` (`bg-surface-card`) | `#FFFFFF` | Tarjetas planas de producto `.mb-flat-card`, inputs, header, modales |
| **30%** | Superficie sutil / hover | `--color-surface-subtle` (`#F1F5F9`) / `--color-surface-hover` (`#EAF0F7`) | `#F1F5F9` / `#EAF0F7` | Contenedor plano de imagen de producto, chips inactivos y estados hover |
| **30%** | Bordes 1px | `--color-border-subtle` (`#E2E8F0`) / `--color-border-strong` (`#CBD5E1`) / `--color-border-interactive` (`#94A3B8`) | `#E2E8F0` / `#CBD5E1` / `#94A3B8` | Borde único de tarjeta, divisores, inputs y botones secundarios |
| **30%** | Tinta en claro | `--color-text-primary` (`#0F172A`) / `--color-text-secondary` (`#334155`) / `--color-text-muted` (`#475569`) | `#0F172A` / `#334155` / `#475569` | Titulares, nombres de laptop, specs, metadatos y notas BCV |
| **10%** | Primario MegaByte | `--color-brand-primary` (`#0071CA`) / `--color-brand-primary-hover` (`#005BA3`) / `--color-brand-primary-deep` (`#004B87`) | `#0071CA` / `#005BA3` / `#004B87` | Botones primarios, estados activos, logo y enlaces |
| **10%** | Tintes azules y acento | `--color-brand-soft` (`#EFF6FF`) / `--color-brand-border` (`#BFDBFE`) / `--color-brand-accent` (`#0369A1`) / `--color-brand-accent-soft` (`#E0F2FE`) | `#EFF6FF` / `#BFDBFE` / `#0369A1` / `#E0F2FE` | Badges técnicos, bordes hover de tarjeta, selección de texto |

### 2.2 Escenario Oscuro Flagship (Hero y Footer)

| Rol Visual | Token CSS / Tailwind v4 | Hex | Uso Permitido |
|---|---|---|---|
| **Fondo Hero & Footer** | `--color-surface-hero` (`bg-surface-hero`) | `#071324` | Base del escenario Hero (`.mb-hero-stage`) y Footer Flagship (`.mb-dark-surface`) |
| **Panel Elevado Oscuro** | `--color-surface-hero-elevated` (`bg-surface-hero-elevated`) | `#0E1F3A` | Panel spotlight de laptop destacada o bloque de métricas en Hero (`.mb-hero-panel`) |
| **Borde Oscuro** | `--color-surface-hero-border` (`border-surface-hero-border`) | `#1E3A5F` | Hairline border en paneles oscuros y divisores dentro del Hero / Footer |
| **Tinta Primaria Oscuro** | `--color-text-on-dark` (`text-text-on-dark`) | `#F8FAFC` | Titulares `<h1>`, precios y texto principal sobre `#071324` / `#0E1F3A` |
| **Tinta Atenuada Oscuro** | `--color-text-on-dark-muted` (`text-text-on-dark-muted`) | `#CBD5E1` | Subtítulos, horarios, notas legales y metadatos sobre fondo oscuro |
| **Sky Eléctrico Oscuro** | `--color-brand-electric` (`text-brand-electric`, `bg-brand-electric`) | `#38BDF8` | Eyebrows, enlaces, énfasis de specs y anillo `:focus-visible` sobre fondo oscuro |
| **Resplandor Cobalto** | `--color-brand-cobalt-glow` | `#0071CA` | Halos radiales CSS y acentos gráficos sobre superficie oscura (nunca texto pequeño sobre `#071324`) |

### 2.3 Tokens Auténticos de Conversión, Redes y Pagos

| Marca / Método | Token CSS / Tailwind v4 | Hex | Regla de Uso & Accesibilidad |
|---|---|---|---|
| **WhatsApp CTA** | `--color-whatsapp` (`bg-whatsapp`) / `--color-whatsapp-hover` (`hover:bg-whatsapp-hover`) | `#15803D` / `#166534` | **Obligatorio** para botones/FAB con texto o ícono blanco (`5.02:1` / `7.13:1` WCAG AA/AAA). |
| **WhatsApp Soft / Text** | `--color-whatsapp-soft` (`bg-whatsapp-soft`) / `--color-whatsapp-text` (`text-whatsapp-text`) | `#DCFCE7` / `#166534` | Badges suaves «Disponible hoy» sobre fondo claro (`6.49:1`). |
| **WhatsApp Emblem** | `--color-whatsapp-brand` / `--color-whatsapp-brand-dark` | `#25D366` / `#128C7E` | **EXCLUSIVO** para relleno SVG del logo oficial, `.mb-live-dot` y anillo `.mb-wa-fab::before`. **PROHIBIDO** como fondo de texto blanco pequeño (`~1.98:1` falla WCAG). |
| **Zelle** | `--color-zelle` / `--color-zelle-soft` | `#6D1ED4` / `#F3E8FF` | Emblema oficial Zelle (`Z`) y badge suave de método de pago (`6.39:1` `#6D1ED4` sobre `#F3E8FF`; `7.54:1` `#FFFFFF` sobre `#6D1ED4`). |
| **Instagram** | `--color-ig-1`, `--color-ig-2`, `--color-ig-3`, `--color-ig-4` *(y alias `--color-ig-start/mid/end`, `--gradient-instagram`)* | `#F58529`, `#DD2A7B`, `#8134AF`, `#515BD4` | `<stop>` SVG del logo Instagram oficial vía `var(--color-ig-*)` y acento visual de `@megabyte.mcbo`. |
| **Feedback Estado** | `--color-danger` (`#B91C1C`) / `--color-danger-soft` (`#FEF2F2`) · `--color-warning` (`#B45309`) / `--color-warning-soft` (`#FEF3C7`) | — | Errores Zod + React Hook Form y avisos de inventario. |

### 2.4 Verificación Exacta de Contraste WCAG 2.2 (Mínimo AA: `4.5:1` texto normal, `3.0:1` texto grande)

> **Decisión crítica de accesibilidad**: El verde oficial de emblema `#25D366` (`1.98:1` con blanco) y `#16A34A` (`3.30:1` con blanco) fallan WCAG AA para texto normal. Se mantiene **`#15803D` (`5.02:1`)** como fondo oficial de todo botón/FAB WhatsApp y se reserva `#25D366` únicamente para íconos SVG, punto vivo (`.mb-live-dot`) y pulso decorativo. En superficies oscuras (`#071324`), `#0071CA` alcanza `3.74:1` (solo gráfico/texto grande); todo texto, enlace, eyebrow y anillo `:focus-visible` sobre oscuro usa **`#F8FAFC` (`17.80:1`)**, **`#CBD5E1` (`12.54:1`)** o **`#38BDF8` (`8.69:1`)**.

| Par de Color (Foreground / Background) | Ratio Exacto | Nivel WCAG 2.2 |
|---|---|---|
| `#0F172A` (`--color-text-primary`) sobre `#FFFFFF` | **17.85:1** | AAA |
| `#0F172A` (`--color-text-primary`) sobre `#F4F7FB` (`--color-bg-primary`) | **16.61:1** | AAA |
| `#334155` (`--color-text-secondary`) sobre `#FFFFFF` | **10.35:1** | AAA |
| `#334155` (`--color-text-secondary`) sobre `#F4F7FB` | **9.64:1** | AAA |
| `#475569` (`--color-text-muted`) sobre `#FFFFFF` | **7.58:1** | AAA |
| `#475569` (`--color-text-muted`) sobre `#F4F7FB` | **7.05:1** | AAA |
| `#0071CA` (`--color-brand-primary`) sobre `#F4F7FB` | **4.64:1** | AA |
| `#15803D` (`--color-whatsapp`) sobre `#F4F7FB` | **4.67:1** | AA |
| `#FFFFFF` sobre `#0071CA` (`--color-brand-primary`) | **4.98:1** | AA |
| `#FFFFFF` sobre `#005BA3` (`--color-brand-primary-hover`) | **6.94:1** | AA |
| `#FFFFFF` sobre `#15803D` (`--color-whatsapp`) | **5.02:1** | AA |
| `#FFFFFF` sobre `#166534` (`--color-whatsapp-hover`) | **7.13:1** | AAA |
| `#166534` sobre `#DCFCE7` (`--color-whatsapp-soft`) | **6.49:1** | AA |
| `#F8FAFC` (`--color-text-on-dark`) sobre `#071324` (`--color-surface-hero`) | **17.80:1** | AAA |
| `#CBD5E1` (`--color-text-on-dark-muted`) sobre `#071324` | **12.54:1** | AAA |
| `#38BDF8` (`--color-brand-electric`) sobre `#071324` | **8.69:1** | AAA |
| `#F8FAFC` sobre `#0E1F3A` (`--color-surface-hero-elevated`) | **15.73:1** | AAA |
| `#CBD5E1` sobre `#0E1F3A` | **11.09:1** | AAA |
| `#38BDF8` sobre `#0E1F3A` | **7.68:1** | AAA |
| `#25D366` (`--color-whatsapp-brand` SVG/dot) sobre `#071324` | **9.39:1** | AAA (gráfico/dot) |
| `#FFFFFF` sobre `#6D1ED4` (`--color-zelle`) | **7.54:1** | AAA |
| `#6D1ED4` sobre `#F3E8FF` (`--color-zelle-soft`) | **6.39:1** | AA |
| `#B91C1C` (`--color-danger`) sobre `#FFFFFF` | **6.47:1** | AA |

### 2.5 Regla Estricta del Gate `token-audit.mjs`

El gate automático `verify-frontend-gates.mjs` / `token-audit.mjs` **prohíbe**:
1. Valores literales `#hex`, `rgb()`, `rgba()`, `hsl()` u `oklch()` fuera de definiciones de custom properties (`--*: ...;`) en `.css` (¡incluso en comentarios!).
2. Clases literales de Tailwind: `bg-white`, `bg-black`, `text-white`, `text-black`, `border-white`, `border-black`, y escalas `gray-*`, `slate-*`, `zinc-*`, `neutral-*`, `stone-*`.
3. En SVGs (`.tsx` / `.astro`), usar siempre `fill="var(--color-...)"`, `stroke="var(--color-...)"` o `stopColor="var(--color-ig-1)"`.

**Use SIEMPRE las clases semánticas generadas por `@theme` en `src/styles/global.css`**:
- **Lienzo y claro**: `bg-bg-primary`, `bg-surface-catalog`, `bg-surface-card`, `bg-surface-subtle`, `hover:bg-surface-hover`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `text-text-inverse`, `border-border-subtle`, `border-border-strong`.
- **Oscuro Flagship**: `bg-surface-hero`, `bg-surface-hero-elevated`, `border-surface-hero-border`, `text-text-on-dark`, `text-text-on-dark-muted`, `text-brand-electric`, `bg-brand-electric`.
- **Marca / WhatsApp / Pagos**: `bg-brand-primary`, `hover:bg-brand-primary-hover`, `bg-brand-soft`, `border-brand-border`, `bg-whatsapp`, `hover:bg-whatsapp-hover`, `bg-whatsapp-soft`, `text-whatsapp-text`, `text-zelle`, `bg-zelle-soft`.

---

## 3. Sistema Tipográfico y Zero-CLS (`Better Typography` + Hue Flags)

### 3.1 Familias y Flags Monospace (Hue)

- `mono_for_code`: `true`
- `mono_for_metrics`: `true` *(activado explícitamente para alineación vertical de precios en USD, tasas BCV y specs RAM/SSD en catálogo)*
- **Encabezados & Títulos de Laptop (`font-display`)**: `Plus Jakarta Sans` — pesos `600`, `700`, `800` (`letter-spacing: -0.025em`).
- **Cuerpo, UI & Descripciones (`font-sans`)**: `DM Sans` — pesos `400`, `500`, `600`.
- **Precios & Métricas Numéricas (`font-mono` / `.tabular-price`)**: `JetBrains Mono` — pesos `400`, `500`, `600`, `700` con `font-variant-numeric: tabular-nums` y `font-feature-settings: "tnum" 1, "zero" 1`.

> **Regla Anti-Slop `mono-prose` (`verify-frontend-gates.mjs`)**:
> **NUNCA** aplique `font-mono` o `.tabular-price` directamente en etiquetas `<p>`. Envuelva únicamente los valores numéricos/precios en `<span>` o `<data value={product.price} class="tabular-price">...</data>`.

### 3.2 Carga Zero-CLS y Escala Tipográfica

- `preconnect` a Google Fonts + `display=swap` + `@font-face` calibrados (`"Plus Jakarta Sans Fallback"`, `"DM Sans Fallback"`, `"JetBrains Mono Fallback"`).
- Escala: `Hero H1` (`clamp(1.75rem, 2.5vw + 1rem, 2.75rem)`, weight `800`), `Section H2` (`clamp(1.375rem, 1.2vw + 1rem, 1.875rem)`, weight `700`), `Product Title H3` (`1.0625rem`, weight `700`), `Price Display` (`1.375rem`, `.tabular-price`, weight `700`), `Body` (`1rem`, `1.55`), `Card Specs / Meta` (`0.8125rem`), `Micro / Badge` (`0.75rem`).

---

## 4. Contrato Estricto: ZERO NESTED CARDS (`Cero Tarjetas Anidadas`)

Este catálogo exhibe **67 equipos**. Se mantienen inalteradas las siguientes reglas obligatorias:

1. **Una sola capa de tarjeta por producto (`.mb-flat-card`)**:
   - Superficie plana única en reposo (`background: var(--color-surface-card)`, `border: 1px solid var(--color-border-subtle)`, `border-radius: var(--radius-lg)` / `12px`, `box-shadow: none`) directamente sobre `#F4F7FB`.
   - En hover de escritorio (`@media (hover: hover) and (pointer: fine)`), la tarjeta revela una barra superior cobalto-sky de 3px mediante `::before` (solo `transform: scaleX` + `opacity`, cero reflow) con elevación táctil `translateY(-4px)` y sombra cobalto `--shadow-card-hover`.
   - Separación exclusivamente por `gap` de CSS Grid (`gap-4` / `gap-5`).
2. **Prohibido cajas dentro de tarjetas**:
   - **NO** envuelva la grilla de 67 productos en un contenedor con fondo blanco + borde + sombra.
   - **NO** agregue borde ni sombra propia al contenedor `aspect-[4/3]` de la imagen dentro de la tarjeta.
   - **NO** encierre specs individuales en múltiples cajitas con borde dentro de la tarjeta ni encierre el precio en un recuadro con borde (use `.mb-flat-card-divider` y tipografía tabular).
3. **Protección CSS automática**: `.mb-flat-card .mb-flat-card` y `.mb-flat-card .mb-flat-card::before` neutralizan cualquier tarjeta anidada accidental.

---

## 5. Utilidades de Superficie Expresiva y Micro-interacciones (`src/styles/global.css`)

| Clase / Keyframe | Rol Visual | Propiedades Animadas & Guardia A11y |
|---|---|---|
| `.mb-hero-stage` | Escenario oscuro Hero con malla radial cobalto-sky (`--hero-stage-mesh`) y texto `--color-text-on-dark` | Estático en reposo; `:focus-visible` automático en `--color-brand-electric` (`8.69:1`) |
| `.mb-tech-grid` | Retícula técnica CSS de 28px (puntos + micro-grilla) componible sola o junto a `.mb-hero-stage` | Puramente CSS (`--hero-tech-grid-image`), cero imágenes extra |
| `.mb-hero-panel` | Panel oscuro elevado (`#0E1F3A`) con hairline `#1E3A5F` y sombra 1-ring (`--shadow-hero-stage`) | Vidrio técnico para vitrina destacada o métricas del Hero |
| `.mb-dark-surface` | Contenedor base oscuro para Flagship Footer con contraste AAA y focus ring eléctrico | `:focus-visible` en `--color-brand-electric` |
| `.mb-flat-card` | Tarjeta plana con barra superior cobalto-sky (`::before`) y lift `-4px` en hover desktop | Solo `transform`, `opacity`, `box-shadow`, `border-color`; `transform: none` en `reduced-motion` |
| `.mb-btn-primary` / `.mb-btn-whatsapp` | Botones principales con sombra táctil, lift `-1px` en hover desktop y press `scale(0.97)` | Altura mínima `44px`; contraste `>= 4.98:1` / `>= 5.02:1` |
| `.mb-btn-hero-glass` | Botón secundario translúcido para fondos oscuros con texto `#F8FAFC`, blur y glow hover | Focus ring `#38BDF8`; press `scale(0.97)` |
| `.mb-icon-nudge` / `.mb-icon-nudge-y` | Desplazamiento sutil (`+3px` X / `+2px` Y) de flechas o íconos al hacer hover en el botón padre | Solo `transform`; desactivado en `reduced-motion` |
| `.mb-wa-fab` + `@keyframes mb-wa-pulse` | Botón flotante WhatsApp (`z-30`, safe-area-aware, `#15803D`) con halo pulso `#25D366` | Anillo `::before` solo `transform` + `opacity`; oculto en `reduced-motion` |
| `.mb-live-dot` + `@keyframes mb-live-ping` | Indicador vivo «Abierto / Disponible» (`#25D366`) con onda ping continua | Solo `transform` + `opacity`; onda desactivada en `reduced-motion` |
| `.mb-marquee-viewport` + `.mb-marquee-track` + `@keyframes mb-marquee` | Carrusel continuo de marcas/confianza (duplicando el track `-50%`) | Pausa en `:hover` / `:focus-within`; en `reduced-motion` pasa a `flex-wrap` estático |
| `.mb-bg-instagram` | Fondo degradado Instagram (`--gradient-instagram`) para badges o pastillas de ícono | Basado en tokens `--color-ig-1..4` |

---

## 6. Física de Movimiento, Mobile-Native y Contrato de `BaseLayout.astro`

- **Motion (`emil-kowalski` Gate de Frecuencia)**:
  - **Cero animación en filtros frecuentes** (tabs, búsqueda en vivo, ordenamiento): respuesta instantánea sin bloqueo.
  - **Duraciones permitidas**: `--duration-instant` (`75ms`), `--duration-fast` (`150ms`), `--duration-normal` (`250ms`), `--duration-slow` (`400ms`). **Prohibido `transition-all`** o animar `width`/`height`/`margin`/`padding`.
  - **Hover solo desktop**: `@media (hover: hover) and (pointer: fine)` para evitar sticky-hover táctil.
  - **Capas (`z-index`)**: Usar `--z-sticky` (`20`), `--z-dropdown` (`30` para `.mb-wa-fab`), `--z-overlay` (`40`), `--z-modal` (`50`), `--z-toast` (`60`). **Prohibido `z-[9999]`**.
  - **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` detiene `@keyframes`, colapsa duraciones a `0.01ms` y anula traslaciones hover/active.
- **Mobile-Native**: `min-h-dvh`, `font-size: 1rem` en inputs táctiles, botones `>= 44px` (`min-h-11`), `safe-area-inset` en FAB flotante.
- **`BaseLayout.astro`**: Mantiene intactos los props (`title`, `description`, `useCustomHeadSeo`, `wrapMain`, `bodyClass`, `lang`), Google Fonts `display=swap`, skip-link `#contenido-principal` y slots `head`, `header`, default, `footer`.
