# Rohit Suman — 3D Developer Portfolio

Interactive portfolio for **Rohit Suman**, Full Stack Developer (MERN) and Shopify & E-commerce Specialist.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, React Three Fiber, Framer Motion and Lucide icons.

## Design system

Warm editorial palette, defined once in `tailwind.config.ts`:

| Token | Hex | Use |
| --- | --- | --- |
| `charcoal` | `#171916` | Text, dark sections |
| `surface` | `#22241F` | Secondary dark section |
| `ivory` | `#F4F0E8` | Main light background |
| `sand` | `#D7C8AE` | Hairlines, panels, tinted section |
| `ash` | `#A5A39B` | Muted text on dark |
| `sage` | `#78816A` | Secondary accent |
| `terracotta` | `#C16B45` | Primary actions and highlights only |

`terracotta-deep` and `sage-deep` are darker tones of the same hues, used where small text on ivory needs more contrast.

Type: Instrument Serif for display, Hanken Grotesk for text (loaded in `app/layout.tsx`).
Corners are square, separation is done with hairlines rather than cards, and terracotta is kept for actions and one accent per view.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

## Editing content

All copy lives in `data/` — no component changes are needed for content updates.

| What | Where |
| --- | --- |
| Name, title, hero headline, bio, email, availability | `data/profile.ts` |
| Social links | `data/profile.ts` → `socials` |
| Projects (text, tags, screenshots, links) | `data/projects.ts` |
| Skills and categories | `data/skills.ts` |
| Experience, education, achievements | `data/experience.ts` |

### Add your portrait

1. Put the image in `public/images/`, e.g. `public/images/rohit.jpg`.
2. In `data/profile.ts` set `portrait: '/images/rohit.jpg'`.

The monogram plate in the hero is replaced automatically. Use a 4:5 photo whose background is the palette sand (`#D7C8AE`) so it sits flush with the design; the current `rohit.jpg` was prepared this way (900 × 1125).

### Add project screenshots and links

In `data/projects.ts`, each project has:

```ts
image: null,                                   // e.g. '/images/projects/consultly.png'
links: { github: null, live: null, caseStudy: null },
```

- While `image` is `null`, a diagram-style illustration is shown. Screenshots look best at 16:11 (featured) or 5:4.
- Only links with a real URL are rendered. With none set, the card shows an "Ask me about this project" email link.

### Make the contact form send directly

By default the form opens the visitor's email app with the message pre-filled, so it works with no backend.
To submit in-page instead, set `contactFormEndpoint` in `data/profile.ts` to a form endpoint
(Formspree, Getform, or your own API route) that accepts a JSON `POST` of `{ name, email, message }`.

## Deploying to Vercel

1. Push the project to GitHub and import it in Vercel — no configuration is required.
2. Once a custom domain is attached, add the environment variable
   `NEXT_PUBLIC_SITE_URL=https://your-domain.com` so canonical URLs, the sitemap and
   Open Graph tags point at it. Without it, the Vercel production URL is used.

## Project structure

```
app/                  Routes, metadata, sitemap, robots, generated icon + OG image
components/
  layout/             Navbar, Footer, scroll progress, back-to-top, providers
  sections/           One file per page section (Hero, About, Projects, …)
  three/              React Three Fiber hero scene
  ui/                 Reusable pieces (TiltCard, Reveal, SkillSphere, ContactForm, …)
data/                 All editable content
lib/                  Small helpers and site config
types/                Shared TypeScript types
```

## Performance and accessibility notes

- The WebGL scene is code-split, capped at 1.75× device pixel ratio, and stops rendering when the hero is off screen.
- `prefers-reduced-motion` is respected: the 3D scene renders a single static frame, and tilt, parallax, auto-rotation and CSS animations are disabled.
- The skills globe is DOM-based (no second WebGL context) and is drag/touch rotatable; the same skills are listed as text in the index beside it.
- Semantic landmarks, a skip link, visible focus states, labelled form fields with inline errors, and keyboard-operable navigation throughout.
