v# skill.md — Fast, Non-Generic Landing Page Builds

## When to use this skill
Building a hackathon or time-boxed landing/about page that needs to look intentional and human-made, not templated or "vibe coded," within a tight time limit.

## Core principle
Under time pressure, the instinct is to reach for defaults (gradients, rounded cards, generic icon+text feature blocks). Resist this. Defaults are what make a site look AI-generated. Specificity is what makes it look designed.

## Dos
- Use the exact palette and fonts from `brand.md` — don't substitute "close enough" colors.
- Write real copy in the first pass, not placeholder text. Placeholder text tends to survive into the final build when time is short.
- Use real numbers/specifics where possible ("Reply within 24 hours" beats "We respond quickly").
- Build the hero section first and make it genuinely good — it's what everyone sees first and judges most on.
- Do accessibility basics (alt text, meta titles/descriptions) inline as you build each section, not as a final pass.
- Keep animations to 1–2 well-executed moments (hero entrance, scroll fade-ins) rather than many small effects.
- Test mobile view at least once before considering it done — most hackathon demos get checked on a judge's phone.

## Don'ts
- Don't use gradient backgrounds or glassmorphism as a shortcut to look "modern" — it reads as generic/template now.
- Don't use purple/blue as primary colors — it's the most common AI-generated-site signal.
- Don't build feature-card grids with icon + vague text and nothing concrete behind them.
- Don't add fake testimonials, fake client logos, or fake stats.
- Don't add more than one font family for headings and one for body.
- Don't over-invest in a complex backend if the demo doesn't require persisted data — a working `mailto:` or client-side form is fine for most hackathon demos.
- Don't skip the "small" pages (404, thank you, privacy policy) — they're cheap to build and their absence is noticeable to judges who click around.

## Quick reference checklist
- [ ] Palette matches `brand.md` exactly
- [ ] One heading font, one body font
- [ ] Hero has a clear CTA above the fold
- [ ] Copy is plain English, no buzzwords
- [ ] No gradients / glassmorphism / purple-blue
- [ ] Alt text + meta title + meta description on every page
- [ ] 404 page, thank you page, privacy policy page exist
- [ ] Mobile checked
- [ ] Deployed and link works (not just localhost)

## Common failure mode to watch for
Spending 10+ of the 20 minutes perfecting the hero animation and running out of time for FAQs, footer, or the small pages. Timebox the hero to a hard stop and move on even if it's not perfect.