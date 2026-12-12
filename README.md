# LATHA INSTITUTE OF NAVODAYA & SAINIK (LIONS) — Official Website

Repository name: `latha-institute-website`

Official institutional web application for **LATHA INSTITUTE OF NAVODAYA & SAINIK (LIONS)**, built for structured entrance examination coaching for **Jawahar Navodaya Vidyalaya Selection Test (JNVST)** and **All India Sainik Schools Entrance Examination (AISSEE)**.

## Technology Stack

- **React 19** + **TypeScript**
- **Vite** (production output: `dist`)
- **Tailwind CSS v4**
- **React Router DOM** (client-side routing with Vercel SPA rewrite support)
- **Lucide React** (icons)
- **Motion** (`motion/react` for restrained, `prefers-reduced-motion`-aware transitions)

## Central Configuration (Single Source of Truth)

All official institute information is managed in one central configuration file:

- `src/data/institute.ts` — Institute name, all three official telephone numbers (`9988844844`, `7989971271`, `7386865209`), verified Google Maps URL, WhatsApp availability flags (`whatsappConfirmed`), editable campus address, email, office hours, About content, Why Choose Us pillars, Results archive, Faculty profiles, Gallery items, and Social links.
- `src/data/courses.ts` — Editable curriculum details for Navodaya (JNVST) and Sainik School (AISSEE) preparation programmes.

Updating `src/data/institute.ts` automatically updates contact cards, the homepage ribbon, the floating contact widget, the admission enquiry flow, and the footer across the entire website.

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Type-check the codebase
npm run lint

# 4. Create a production build (outputs to dist/)
npm run build

# 5. Preview the production build locally
npm run preview
```

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial official website for Latha Institute of Navodaya & Sainik (LIONS)"
git branch -M main
git remote add origin https://github.com/<your-org-or-username>/latha-institute-website.git
git push -u origin main
```

> Never commit `.env` files or secrets. `.gitignore` excludes `node_modules`, `dist`, and `.env*` files (except `.env.example`).

## Vercel Deployment

1. Import the `latha-institute-website` repository into [Vercel](https://vercel.com).
2. Vercel auto-detects **Vite**:
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Client-side routing is already configured via `vercel.json` (`rewrites` to `/index.html`).
4. Click **Deploy**.

## Management Confirmation Checklist

Before public launch, update the following editable fields in `src/data/institute.ts` and `src/data/courses.ts`:

- Official institute logo asset (`officialLogoUrl`)
- Confirmed WhatsApp-enabled phone numbers (`contactLines[].whatsappConfirmed`)
- Confirmed campus street address, official email, and office/counselling hours
- Establishment year, Founder/Director name, and Principal/Academic Head name
- Verified suitable class levels, batch timings, durations, and fee guidance (if desired publicly)
- Official faculty names, photographs, designations, and bios
- Verified student results and guardian-approved achievement photographs
- Official campus and classroom photographs (replacing the clearly labelled illustrative sample images)
- Official social media links (if applicable)
