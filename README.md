# Zaal Panthaki - Web3 Timeline & Portfolio

**Creator Economy Architect | Web3 Builder | Governance Innovator**

[![Live Website](https://img.shields.io/badge/Website-Live-brightgreen)](https://resumev-1.vercel.app)
[![Timeline Events](https://img.shields.io/badge/Timeline-47%20Events-blue)](https://resumev-1.vercel.app/#timeline)
[![Communities](https://img.shields.io/badge/Communities-63%2B-purple)](https://resumev-1.vercel.app)
[![Zero Exploits](https://img.shields.io/badge/Security-Zero%20Exploits-green)](https://resumev-1.vercel.app)

---

## Overview

This repository contains the complete source code for Zaal Panthaki's professional portfolio website, featuring:
- **47 documented timeline events** spanning 2011–2025
- **63+ community collaborations** across the Web3 ecosystem
- **JSON-driven CMS** for easy content updates
- **Zero-build static site** optimized for Vercel deployment

**Live Site:** https://resumev-1.vercel.app

**Quick Links:**
- [Content Editing Guide](#content-editing-guide) - How to update website content
- [Local Development](#local-development) - Run the site locally
- [Deployment](#vercel-deployment) - Deploy to Vercel
- [Timeline System](#timeline-system) - Understanding the timeline structure
- [Collaborations Ledger](#collaborations-ledger) - Community relationships

---

## Repository Structure

```
zaaltimelinev1.1/
├── README.md                           # This file - main documentation
├── CONTENT_EDITING_GUIDE.md            # How to update website content
├── COLLABORATIONS_QUESTIONNAIRE.md     # Community data collection form
├── vercel.json                         # Vercel deployment configuration
│
└── website/                            # Deployable website (Vercel output directory)
    ├── index.html                      # Main homepage
    │
    ├── data/                           # JSON content files (EDIT THESE)
    │   ├── timeline.json               # 47 events, 5 eras, milestones
    │   ├── collaborations.json         # 63+ community relationships
    │   ├── hero.json                   # Hero section content
    │   ├── founder.json                # Founder identity & journey
    │   ├── projects.json               # Project cards & metrics
    │   ├── zabal.json                  # ZABAL overview & roadmap
    │   ├── stream.json                 # Streaming hub content
    │   ├── community.json              # Community stats
    │   └── footer.json                 # Footer links & contact
    │
    ├── assets/
    │   ├── css/                        # Modular stylesheets
    │   │   ├── variables.css           # Colors, spacing, fonts
    │   │   ├── base.css                # Reset & base styles
    │   │   ├── components.css          # Reusable UI components
    │   │   ├── sections.css            # Section-specific styles
    │   │   ├── navigation.css          # Navigation styles
    │   │   └── responsive.css          # Media queries
    │   │
    │   └── js/                         # JavaScript modules
    │       ├── main.js                 # Application entry point
    │       ├── navigation.js           # Navigation handling
    │       ├── data-loader.js          # JSON data fetching & rendering
    │       ├── animations.js           # Scroll & transition animations
    │       ├── streaming.js            # Twitch integration
    │       └── utils.js                # Utility functions
    │
    ├── sections/                       # HTML section templates
    │   ├── hero-zabal.html
    │   ├── founder-identity.html
    │   ├── projects-gallery.html
    │   ├── zabal-overview.html
    │   ├── streaming-hub.html
    │   └── timeline.html
    │
    └── timeline/                       # Timeline detail pages
        ├── index.html                  # Event detail page
        ├── era/index.html              # Era detail page
        └── series/index.html           # Series detail page
```

---

## Timeline System

### Eras (5 total)

| Era ID | Title | Years | Events |
|--------|-------|-------|--------|
| `zabal-synthesis` | ZABAL Synthesis | 2025–Present | 7 |
| `live-governance` | Live Governance & Community Building | 2023–2024 | 25 |
| `web3-awakening` | Web3 Awakening & Experimentation | 2022 | 4 |
| `early-career` | Early Career & Technical Foundation | 2017–2021 | 8 |
| `foundations` | Foundations & Early Formation | 2011–2017 | 3 |

### Event Categories

- **governance** — Fractal governance, Respect Games, democratic coordination
- **tech** — Smart contracts, platforms, technical infrastructure
- **productions** — Events, festivals, IRL activations
- **community** — Spaces, collaborations, community building
- **career** — Professional employment and education
- **learning** — Certifications, training, educational milestones
- **milestones** — Personal achievements (Eagle Scout, etc.)

### Key Metrics (from `timeline.json`)

```json
{
  "communities": "50+",
  "festivalAttendees": "1,000+",
  "governanceParticipants": "100+",
  "weeklyActiveGovernance": "10–20",
  "volume": "$50K+ (unverified)",
  "exploits": "0",
  "governanceWeeks": "77+",
  "respectGames": "20+",
  "podcastEpisodes": "19",
  "newsletterSubscribers": "500+"
}
```

---

## Local Development

### Prerequisites

- Any static file server (Node.js, Python, or VS Code Live Server)

### Running Locally

```bash
# Option 1: Node.js
cd website
npx serve .

# Option 2: Python
cd website
python -m http.server 8000

# Option 3: VS Code
# Install "Live Server" extension, right-click index.html → "Open with Live Server"
```

### Important Notes

- Timeline event pages (`/timeline/:slug`) require URL rewriting
- Local servers won't handle rewrites — use Vercel for full functionality
- Or test at the live URL: https://resumev-1.vercel.app

---

## Vercel Deployment

### Configuration (`vercel.json`)

```json
{
  "buildCommand": "echo 'Static site - no build needed'",
  "outputDirectory": "website",
  "installCommand": "echo 'No dependencies to install'",
  "framework": null,
  "rewrites": [
    { "source": "/timeline/series/:slug", "destination": "/timeline/series/index.html" },
    { "source": "/timeline/era/:slug", "destination": "/timeline/era/index.html" },
    { "source": "/timeline/:slug", "destination": "/timeline/index.html" }
  ],
  "cleanUrls": false,
  "trailingSlash": false
}
```

### Deploy Steps

1. **Fork/Clone** this repository
2. **Connect to Vercel** at [vercel.com](https://vercel.com)
3. **Import** the repository
4. **Configure**:
   - Framework Preset: `Other`
   - Root Directory: `.` (repository root)
   - Build Command: leave empty
   - Output Directory: leave empty
5. **Deploy** — Vercel reads `vercel.json` automatically

### URL Structure

| URL Pattern | Serves | Purpose |
|-------------|--------|---------|
| `/` | `website/index.html` | Homepage |
| `/timeline/:slug` | `website/timeline/index.html` | Event detail page |
| `/timeline/era/:slug` | `website/timeline/era/index.html` | Era detail page |
| `/timeline/series/:slug` | `website/timeline/series/index.html` | Series detail page |

---

## Adding Timeline Events

### Event Schema

```json
{
  "id": "unique-event-id",
  "slug": "url-friendly-slug",
  "era": "era-id",
  "year": "2024",
  "date": "2024-01-15",
  "title": "Event Title",
  "location": "City, State (optional)",
  "category": "governance|tech|productions|community|career|learning|milestones",
  "importance": "core|supporting|optional",
  "summary": "One-line summary for cards",
  "fullDescription": "Full archival description with paragraphs separated by \\n\\n",
  "highlights": ["Highlight 1", "Highlight 2"],
  "relatedLinks": [
    { "label": "Link Label", "url": "https://..." }
  ],
  "media": [],
  "contributors": ["Name 1", "Name 2"],
  "mediaNeeded": false
}
```

### Guidelines

1. **No invented facts** — Use "Unknown" or "Approximate" for uncertain data
2. **Archival tone** — Neutral, factual, no marketing language
3. **Prefer aggregation** — Group related events into series rather than individual entries
4. **Chronological order** — Events are sorted by `date` field (newest first)

---

## Content Editing Guide

**See [CONTENT_EDITING_GUIDE.md](CONTENT_EDITING_GUIDE.md) for detailed instructions.**

All website content is stored in JSON files in `website/data/`. No code changes needed to update content.

### Quick Reference

| File | Purpose |
|------|---------|
| `timeline.json` | 47 events, 5 eras, milestones, contribution rules |
| `collaborations.json` | 63+ community relationships (NEW) |
| `hero.json` | Hero section headline and CTA |
| `founder.json` | Founder identity, story arc, authority markers |
| `projects.json` | Project cards (ZAO, WaveWarZ, ZABAL, etc.) |
| `zabal.json` | ZABAL overview and features |
| `stream.json` | Twitch streaming hub content |
| `community.json` | Community stats and engagement |
| `footer.json` | Footer links and contact info |

**To update content:** Edit the JSON files directly. Changes appear immediately after deployment.

---

## Key Features

### Timeline
- **Search** — Filter events by title, summary, category, era
- **Category filters** — Click to filter by event type
- **Era grouping** — Events grouped by historical era
- **Year markers** — Visual timeline markers
- **Event detail pages** — Full descriptions with highlights and links

### Homepage Sections
- **Hero** — Primary CTA ("Watch the stream")
- **Founder Identity** — Story arc and authority markers
- **Projects Gallery** — Live production systems
- **ZABAL Overview** — Current focus project
- **Streaming Hub** — Twitch integration
- **Timeline** — Institutional memory ledger

---

## Contributing

### Timeline Contributions

Community members holding $ZAO may propose additions or corrections. See `timeline.json` → `communityContribution` for rules:

1. Submissions must reference verifiable sources
2. Dates marked "Approximate" or "Unknown" should remain so unless new evidence is provided
3. No promotional language
4. Contributors may not submit entries about themselves without independent corroboration

### Evidence Standards

**Accepted:**
- On-chain transaction records
- Archived social media posts with timestamps
- Event documentation (Eventbrite, Partiful, Luma)
- Newsletter or blog posts published at the time
- Video or audio recordings with verifiable dates

**Not Accepted:**
- Unverifiable personal recollection
- Screenshots without source links
- Secondhand accounts without primary source

---

## Collaborations Ledger

The `website/data/collaborations.json` file contains structured data for 63+ community collaborations.

### Structure
- **Categories:** DAO, NFT, Music, Media, Vendor, Protocol, Event, Artist Collective
- **Relationship Types:** member, partner, collaborator, vendor, supporter, collector, organizer, platform-user
- **ZABAL Connections:** input, alignment, output, legacy, adjacent

### Adding Collaborations

1. Fill out `COLLABORATIONS_QUESTIONNAIRE.md` with community details
2. Update `collaborations.json` with the information
3. Reference collaborations in timeline events by ID

**Example:**
```json
{
  "id": "optimism-fractal",
  "name": "OP Fractal",
  "category": ["DAO"],
  "relationshipType": ["collaborator"],
  "zabalConnection": "input",
  "firstInteraction": "2023",
  "notableCollaborations": ["Cross-DAO governance", "Respect Game design"]
}
```

---

## Architecture & Design

### JSON-Driven CMS
- All content stored in JSON files
- JavaScript dynamically renders content
- No build step required
- Easy content updates without code changes

### Performance Optimizations
- Modular CSS loaded asynchronously
- Critical CSS inlined
- JSON files preloaded
- Lazy loading for non-critical assets

### Relational Data Model
- Timeline events reference collaborations by ID
- Prevents data duplication
- Scalable as ecosystem grows
- Maintains single source of truth

---

## Contact

**Zaal Panthaki (BetterCallZaal)**
- Email: zaalp99@gmail.com
- Twitter/X: [@bettercallzaal](https://x.com/bettercallzaal)
- Farcaster: [@zaal](https://warpcast.com/zaal)
- LinkedIn: [linkedin.com/in/zaalp](https://linkedin.com/in/zaalp)
- GitHub: [github.com/bettercallzaal](https://github.com/bettercallzaal)
- Twitch: [twitch.tv/bettercallzaal](https://twitch.tv/bettercallzaal)

---

## License

This portfolio is public for reference and inspiration. Please do not copy content verbatim for your own portfolio.

---

**Timeline v1.1 — 47 events | 5 eras | 63+ collaborations | 2011–2025**
