# BetterCallZaal Portfolio & Timeline v1

**Zaal Panthaki — Creator Economy Architect | Web3 Builder | Automation Engineer**

[![Live Website](https://img.shields.io/badge/Website-Live-brightgreen)](https://resumev-1.vercel.app)
[![Timeline Events](https://img.shields.io/badge/Timeline-47%20Events-blue)](https://resumev-1.vercel.app/#timeline)
[![Zero Exploits](https://img.shields.io/badge/Security-Zero%20Exploits-green)](https://resumev-1.vercel.app)

---

## Overview

This repository contains the complete source code for Zaal Panthaki's professional portfolio website, featuring an **institutional timeline** with 47 documented events spanning 2011–2025.

**Live Site:** https://resumev-1.vercel.app

---

## Repository Structure

```
BCZResume/
├── README.md                    # This file
├── vercel.json                  # Vercel deployment configuration
├── PROJECT_STATUS_AND_GAPS.md   # Project status tracking
├── WEBSITE_CONTENT_GUIDE.md     # Content guidelines
├── WEBSITE_MASTER_CONTENT.md    # Master content reference
│
└── website/                     # Deployable website (Vercel output directory)
    ├── index.html               # Main homepage
    ├── style.css                # Legacy styles
    ├── script.js                # Legacy scripts
    │
    ├── assets/
    │   ├── css/
    │   │   ├── variables.css    # CSS custom properties (colors, spacing)
    │   │   ├── base.css         # Reset and base styles
    │   │   ├── components.css   # Reusable UI components
    │   │   ├── sections.css     # Section-specific styles
    │   │   ├── navigation.css   # Navigation styles
    │   │   └── responsive.css   # Media queries
    │   │
    │   └── js/
    │       ├── main.js          # Application entry point
    │       ├── navigation.js    # Navigation handling
    │       ├── data-loader.js   # JSON data fetching and rendering
    │       ├── animations.js    # Scroll and transition animations
    │       ├── streaming.js     # Twitch/streaming integration
    │       └── utils.js         # Utility functions
    │
    ├── data/
    │   ├── timeline.json        # Timeline data (47 events, 5 eras)
    │   ├── hero.json            # Hero section content
    │   ├── founder.json         # Founder identity content
    │   ├── projects.json        # Projects gallery data
    │   ├── zabal.json           # ZABAL overview content
    │   ├── stream.json          # Streaming hub content
    │   ├── community.json       # Community section content
    │   └── footer.json          # Footer content
    │
    ├── sections/
    │   ├── hero-zabal.html      # Hero section template
    │   ├── founder-identity.html # Founder section template
    │   ├── projects-gallery.html # Projects section template
    │   ├── zabal-overview.html  # ZABAL section template
    │   ├── streaming-hub.html   # Streaming section template
    │   └── timeline.html        # Timeline section template
    │
    └── timeline/
        ├── index.html           # Individual event detail page
        ├── era/
        │   └── index.html       # Era detail page
        └── series/
            └── index.html       # Series detail page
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

## Data Files

| File | Purpose |
|------|---------|
| `timeline.json` | 47 events, 5 eras, milestones, contribution rules |
| `hero.json` | Hero section headline and CTA |
| `founder.json` | Founder identity, story arc, authority markers |
| `projects.json` | Project cards (ZAO, WaveWarZ, ZABAL, etc.) |
| `zabal.json` | ZABAL overview and features |
| `stream.json` | Twitch streaming hub content |
| `community.json` | Community stats and engagement |
| `footer.json` | Footer links and contact info |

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

**Timeline v1 — 47 events | 5 eras | 2011–2025**
