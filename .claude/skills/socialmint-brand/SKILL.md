---
name: socialmint-brand
description: SocialMint brand guidelines covering name, logo, colours, type, voice, motion, imagery and business facts. Use this whenever creating or changing anything that carries the SocialMint brand (website pages, components, CSS, copy, SEO text, social posts, captions, thumbnails, proposals, decks, share images or emails), and when reviewing work for brand consistency, even if the request never says "brand".
---

# SocialMint brand guidelines

Audited from the website source and live site on 5 December 2026. Code is the source of truth: if a value here disagrees with `src/data/theme.ts` or `src/data/site.ts`, follow the code and update this file.

## Identity

| Item | Use |
|---|---|
| Public name | **SocialMint** (one word, capital S and M) |
| Legal name | **SocialMint LLP**, for footers, contracts, invoices |
| Accepted variants | SocialMint Studio, Social Mint Studio, Social Mint (for discovery, not headlines) |
| Wordmark | `socialmint` lowercase, "social" in text colour, "mint" in mint |
| Descriptor | Social media agency and creative studio |
| Location | Mumbai, serving clients across India |
| Website | https://socialmintstudio.com |
| Email / phone | info@socialmintstudio.com / +91 93213 88129 |
| Instagram | https://www.instagram.com/socialmint.studio_/ |
| LinkedIn | https://www.linkedin.com/company/socialmint-studio/ |

Similarly named accounts exist. Only the handles above are official.

## Logo

- Emblem: film camera with two reels and a leaf cut into the body.
- Supplied master (stacked, with "SOCIAL MEDIA AGENCY", on black): `public/brand/logo.png`.
- Website mark (flat vector, mint gradient `#b6fac5` to `#39cf81`): `public/brand/mark.svg`.
- Favicons and touch icons: emblem on a near-black square. Keep that dark background; a transparent icon shows on white in search results.
- Place the logo on dark backgrounds. Do not recolour, stretch, outline or redraw it.

## Colour (dark theme only)

| Role | Hex | Use |
|---|---|---|
| Background | `#07100C` | Page |
| Surface | `#111B16` | Alternate sections, panels |
| Elevated | `#1B2820` | Cards, hover |
| Mint (brand) | `#9AEFB2` | Primary buttons, wordmark, links |
| Coral (accent) | `#FF8F7A` | Labels, indices, errors, focus borders |
| Peach (soft accent) | `#FFC9AE` | Italic emphasis, secondary links |
| Text | `#F2F1EA` | Body and headings |
| Muted | `#9BADA1` | Supporting text |
| Lines | mint at 12% opacity | Borders |

All text colours exceed 6:1 contrast on the three dark backgrounds. On mint buttons use `#07100C` text (14:1), never white (1.4:1). In code use the CSS variables (`--bg`, `--panel`, `--elevated`, `--mint`, `--accent`, `--accent-soft`, `--text`, `--dim`, `--line`) so WebGL and CSS stay aligned.

Signature light: a faint mint-to-coral radial glow behind imagery, and a mint to peach to coral gradient on progress lines.

## Type

- **Manrope**: headings, weight 500, tight tracking (about -0.045em at display size).
- **DM Sans**: body, UI and wordmark (700). Body 17px, line height about 1.6.
- **Georgia italic**: one emphasised phrase inside a large headline, often peach.
- Fonts are self-hosted in `public/fonts/`; do not add font CDNs (the security policy blocks them).
- No tiny text in new work: 15px minimum for readable copy.

## Layout and components

- Generous but restrained spacing; one idea per section.
- Primary button: mint fill, dark text, small radius (4–5px) on the homepage, pill on content pages, trailing ↗ arrow.
- Chips and header: fully rounded with a faint mint border. Media frames: about 14px radius.
- Avoid clutter, overlapping captions, large empty gaps and filler copy.

## Motion and media

- Cinematic but calm: smooth scroll, 3D service carousel, circular film gallery, slow portrait fades so people can see faces.
- Never lock or hijack scrolling. Respect reduced-motion. Ease by elapsed time, not frame count, and reduce rendering load on phones.
- Videos play only after a Play click, start muted and never loop automatically.
- Animated text keeps one real text copy for search engines and screen readers.

## Voice

Short, warm, confident, plain. Fresh and growth metaphors are welcome in headlines; body copy stays literal and specific.

- Headlines: two short sentences or fragments. "Good stories start on set." "Your social. Handled."
- Body: say what we do, for whom, and what the client should send.
- Speak as "we" to "you".
- Established lines: "A fresh take on social." (share image), "A fresh perspective. A lasting impression." (footer), "Good things are growing" (loader), "Three minds. One vision." (team).
- Spelling: follow the page you are editing. The site mostly uses US "optimization"; use that for service names.
- Page headings and titles state the service and place first; the slogan comes second.

**Never invent** results, testimonials, client briefs, dates, addresses, prices, timelines or awards. Never promise rankings, reach or virality. An enquiry that only opened WhatsApp or email has not been delivered.

Example:
- Avoid: "We leverage cutting-edge strategies to skyrocket your brand!"
- Use: "We plan, shoot and edit reels for brands in Mumbai. Send us your footage or a shoot date."

## People

| Name | Role |
|---|---|
| Tushar Singh | Technical & Operations Lead |
| Sriram Nityanandan | Head of Sales & Marketing |
| Gokul Suppaiya | Creative Lead |

Bios and links: `src/data/partners.ts`.

## Services and scope

Advertised on the website today: reels and video editing; posts and carousel design; social media management; video production; account optimization; thumbnail design.

The LLP's registered objectives are wider. Before writing about anything outside the six services, read `references/business-scope.md`.

## Before you finish

1. Name, handles and contacts match the table above.
2. Colours come from the palette; button text on mint is dark.
3. No invented claims; unadvertised services are not presented as live offers without the owner's confirmation.
4. Works on a phone without sideways scrolling.
5. For website changes: `npm run build`, push to `pre-deployment`, publish to `main` only on the owner's approval.

## Known inconsistencies (do not copy; fix when asked)

- The share image (`src/app/social-image.png/route.tsx`) uses a default font and text wordmark without the emblem, and says "Social media. Film. Creative."
- The flat website mark differs in finish from the supplied 3D logo.
- `src/styles/palette.css` says "Palette C" in its comment; the approved theme is called Palette A.
- Several older homepage styles use text under 15px.
