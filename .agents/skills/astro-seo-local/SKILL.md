---
name: astro-seo-local
description: Optimizes technical SEO, social metadata (Open Graph), and local business JSON-LD structured data for static Astro websites. Use when creating or reviewing the <head>, semantic tags, images, sitemap, and local Google search ranking.
---

# Technical & Local SEO in Astro

Apply these mandatory rules to maximize organic search ranking and social link previews (Instagram / WhatsApp):

## 1. Centralized `<SeoHead.astro />` Component
Create a reusable component at `src/components/SeoHead.astro` and include it in the main layout with:
- **`<title>`**: Maximum 60 characters. Format: `[Brand] | [Value Proposition + City]` (e.g., `Rosandance | Dance Academy & Studio in Maracaibo`).
- **`<meta name="description">`**: Between 145 and 160 characters containing natural keywords and a clear call to action.
- **`<link rel="canonical">`**: Absolute URL built with `new URL(Astro.url.pathname, Astro.site)`.
- **Open Graph & Twitter Cards**: `og:type="website"`, `og:title`, `og:description`, `og:url`, `og:locale="es_VE"`, and `og:image` pointing to a rasterized image (`.jpg` or `.png`, 1200x630px) in `public/` using an absolute path.

## 2. Structured Data (JSON-LD Schema)
Inject a `<script type="application/ld+json" set:html={JSON.stringify(schema)} />` block (always using `set:html` in Astro) with `@type: "DanceGroup"` and `"LocalBusiness"`, including:
- `name`, `description`, `url`, `image`.
- `sameAs`: Official Instagram URL (`https://www.instagram.com/rosandance1/`).
- `address`: City, state, and country of the dance academy.
- `areaServed`: Local service area.

## 3. HTML Semantics & Performance (Core Web Vitals)
- **Strict heading hierarchy**: Exactly **one `<h1>`** per page in the main Hero section containing the primary keyword. Use `<h2>` for each major section (*About Us*, *Classes*, *Schedule*, *Contact*) and `<h3>` for internal cards.
- **Images**: Use the `<Image />` component from `astro:assets` to automatically convert assets to WebP/AVIF, enforce explicit `width`/`height` (preventing CLS), apply `loading="eager"` + `fetchpriority="high"` exclusively to the Hero image, and `loading="lazy"` with descriptive `alt` attributes to all remaining images.
- **Crawling**: Configure `site` in `astro.config.mjs`, install `@astrojs/sitemap`, and create `public/robots.txt` allowing `User-agent: *` and referencing `sitemap-index.xml`.

## 4. Final Verification
Before marking the task as complete, verify that:
1. No duplicate `<title>` or `<h1>` tags exist.
2. All external links (`wa.me`, Instagram) include `rel="noopener noreferrer"` and `target="_blank"`.
3. The JSON-LD block outputs valid JSON with zero syntax errors.