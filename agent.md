# agent.md — Build Agent Instructions

## Context
You have **20 minutes** to build and ship a one-page "About Me / Landing" site for **EU Youth Fest Hackathon**. Speed and decisiveness matter more than perfection. Do not over-engineer. Do not ask clarifying questions mid-build — make a reasonable call and move on.

Read `brand.md` before writing any UI code. It defines colors, type, and visual direction — do not deviate from it or invent your own palette.

## Stack decision (make this fast, don't deliberate)
- Plain **HTML/CSS/JS** or a minimal **Next.js** app if a backend/API route is needed — default to plain HTML/CSS/JS unless Supabase is required.
- No heavy component libraries. No unnecessary build tooling.
- One repo, pushed to GitHub as `eu-youth-fest-hackathon`, deployed to Vercel.

## Build order (priority stack — build top to bottom, stop when time runs out)
1. **Landing/hero section** — headline, CTA above the fold, one strong animation (not multiple competing ones)
2. **Core content sections** — bio/about, real content (not filler), skills/projects if applicable
3. **Navigation + internal links** — including breadcrumbs if more than one page exists
4. **FAQ section** — 5 FAQs, plain-English answers
5. **Footer** — contact info, response time promise, map + directions, links to privacy policy
6. **Secondary pages** — Thank You page, Privacy Policy page, custom 404 page
7. **Meta basics** — unique page titles, meta descriptions, alt text on every image (do this as you go, not as a final pass — it's cheap to do inline and expensive to retrofit)
8. **Deploy** — push to GitHub (`eu-youth-fest-hackathon`), connect + deploy on Vercel

If time is running out, cut from the bottom of this list first. Never cut alt text, meta titles, or the CTA — those are near-zero effort and high visible impact.

## Backend / Supabase
- Only wire up Supabase if the site actually needs persistent data (e.g. a real contact form, FAQ content stored dynamically, form submissions).
- If a form just needs to "work" for demo purposes, a simple client-side handler or `mailto:` link is faster and acceptable — don't burn time on backend plumbing unless it's core to the demo.
- If Supabase is used: keep the schema minimal (one table max if possible), use the existing account, and don't spend build-window time on auth unless explicitly required.

## Hard rules (do not violate, even under time pressure)
- No fake testimonials, no placeholder Lorem Ipsum in the final version, no floating gradient orbs.
- No gradients, no glassmorphism, no purple/blue color combos — follow `brand.md` exactly.
- Copy must be plain English — no "revolutionize," "empower," "seamless," "cutting-edge," etc.
- Every image needs real alt text (not "image1.png").
- Site must be mobile-responsive — check at least one mobile breakpoint before calling it done.

## Definition of done (checklist)
- [ ] Hero with CTA above the fold
- [ ] Real bio/content, no filler copy
- [ ] Animations present but restrained (nothing that delays perceived load)
- [ ] 5 FAQs
- [ ] Breadcrumbs (if multi-page)
- [ ] Thank you page
- [ ] Custom 404 page
- [ ] Privacy policy page
- [ ] Unique page titles + meta descriptions on every page
- [ ] Alt text on every image
- [ ] Response time promise visible
- [ ] Map + directions included
- [ ] Internal links working, no dead links
- [ ] Pushed to GitHub repo `eu-youth-fest-hackathon`
- [ ] Live on Vercel

## If you get stuck
Don't debug indefinitely. If something isn't working after ~2 minutes, simplify the approach rather than fighting it — a simpler version that ships beats a clever version that doesn't.