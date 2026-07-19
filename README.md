# MENTOR — project site

The outward-facing documentation site for **MENTOR**: a non-profit, Latam-first culture media
brand that helps men fight brain rot, demotivation and apathy — with culture as the tool, and
vitality as the goal.

Built to share the idea with **team members, sponsors/investors and collaborators**.

## Live

- **https://comando-ai.github.io/mentor/**

## Stack

Static HTML/CSS/JS — no build step, no dependencies. Deployed via **GitHub Pages** (serves `index.html`
from the repo root). Fonts: Inter Tight · Newsreader · Space Mono (Google Fonts).

## Structure

```
index.html        The pitch / documentation site (manifesto → pillars → model → team → CTA)
landscape.html    Panorama — the verified comparable landscape (public-safe)
assets/
  style.css       Design system — "editorial brutalism", coral accent
  app.js          Nav, scroll-reveal, active-section, reader length toggle
  favicon.svg     Coral mark on near-black
```

## Design

Swiss / International-Typographic, brutalist-editorial. Near-black canvas, warm paper panels,
a vermilion accent, grotesque display type, serif for reading surfaces, mono micro-labels. MENTOR's
own identity — distinct from COMANDO's green-silver.

## Run locally

Open `index.html` in a browser, or:

```
cd projects/mentor/site
python3 -m http.server 8080   # → http://localhost:8080
```

## Notes

- Contact is a placeholder — `hola@mentor.la`. Set a real address / domain before wide distribution.
- No financial terms, equity, or internal strategy appear here — those stay in the private project docs.
- Source of record for this site lives in the C-OS repo at `projects/mentor/site/`.

---

*COMANDO · Buenos Aires · 2026*
