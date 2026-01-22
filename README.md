# Zaal Panthaki - Portfolio & Timeline

A personal portfolio website with a JSON-driven CMS, showcasing Web3 governance, community coordination, and technical projects.

**Live Site:** [zaaltimelinev1-1.vercel.app](https://zaaltimelinev1-1.vercel.app)

---

## Overview

This is a **static portfolio website** with a custom content management system. Content is stored in JSON files, validated against schemas, and rendered dynamically on the frontend.

**Key Features:**
- JSON-driven content (no database required)
- Schema validation for all content
- CLI tools for adding content
- Zero-build deployment to Vercel
- Modular CSS/JS architecture

---

## Quick Start

### Run Locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`

### Add Content

```bash
npm run content:add-event      # Add timeline event (interactive)
npm run content:add-collab     # Add collaboration (interactive)
npm run content:validate       # Validate all JSON files
npm run content:stats          # Update metadata counts
```

---

## Project Structure

```
├── website/                 # Frontend (deployed to Vercel)
│   ├── index.html          # Main entry point
│   ├── data/               # JSON content files (source of truth)
│   │   ├── hero.json       # Hero section content
│   │   ├── zabal.json      # ZABAL overview section
│   │   ├── projects.json   # Projects gallery
│   │   ├── founder.json    # Founder identity section
│   │   ├── timeline.json   # Timeline events
│   │   ├── stream.json     # Streaming hub section
│   │   ├── community.json  # Community section
│   │   ├── collaborations.json  # Community collaborations
│   │   └── footer.json     # Footer content
│   ├── assets/
│   │   ├── css/            # Modular stylesheets
│   │   └── js/             # Frontend JavaScript
│   │       └── data-loader.js  # Fetches JSON and renders sections
│   └── sections/           # HTML templates for each section
│
├── cms/                     # Content Management System
│   ├── cli/                # Interactive CLI tools
│   │   └── commands/       # add-event, add-collab commands
│   ├── schemas/            # JSON Schema validation rules
│   └── scripts/            # Automation scripts
│       ├── validate.js     # Validates JSON against schemas
│       ├── generate-stats.js   # Updates metadata counts
│       └── generate-gaps.js    # Tracks incomplete fields
│
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md     # System design overview
│   ├── CLI_GUIDE.md        # CLI tool usage
│   └── CONTRIBUTING.md     # Contribution guidelines
│
└── vercel.json             # Vercel deployment config
```

---

## How It Works

### Data Flow

```
1. Author edits JSON files (or uses CLI tools)
         ↓
2. Schema validation (ajv) ensures data integrity
         ↓
3. JSON files committed to repo
         ↓
4. Push to GitHub triggers Vercel deployment
         ↓
5. Frontend (data-loader.js) fetches JSON at runtime
         ↓
6. Content rendered dynamically in browser
```

### Content Files

All content lives in `website/data/` as JSON files:

| File | Section | Description |
|------|---------|-------------|
| `hero.json` | Hero | Name, title, metrics, CTAs |
| `zabal.json` | ZABAL Overview | Project intro, roadmap, benefits |
| `projects.json` | Projects Gallery | Project cards with metrics |
| `founder.json` | Founder Identity | Journey, philosophy, mission |
| `timeline.json` | Timeline | Career/project events |
| `stream.json` | Streaming Hub | Schedule, platforms |
| `collaborations.json` | — | Community relationships |

### Validation

All content is validated against JSON Schemas in `cms/schemas/`. Run validation:

```bash
npm run content:validate
```

---

## Deployment

The site deploys automatically to **Vercel** on push to `main`.

- **No build step** — static HTML/CSS/JS served directly
- **Output directory:** `website/`
- **Headers configured** for JSON caching and CORS

Manual deploy:
```bash
npm run deploy
```

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vanilla HTML/CSS/JavaScript |
| Content | JSON files with schema validation |
| Validation | ajv (JSON Schema) |
| CLI | Node.js, Commander, Inquirer |
| Hosting | Vercel (static) |
| CI/CD | GitHub Actions |

---

## NPM Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server |
| `npm run deploy` | Deploy to Vercel |
| `npm run content:validate` | Validate all JSON files |
| `npm run content:add-event` | Add timeline event (CLI) |
| `npm run content:add-collab` | Add collaboration (CLI) |
| `npm run content:stats` | Update metadata counts |
| `npm run content:gaps` | Generate gap report |

---

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — System design and data flow
- [CLI Guide](docs/CLI_GUIDE.md) — Using command-line tools
- [Contributing](docs/CONTRIBUTING.md) — How to contribute

---

## Links

- **Live Site:** [zaaltimelinev1-1.vercel.app](https://zaaltimelinev1-1.vercel.app)
- **GitHub:** [github.com/bettercallzaal/RESUMEV1](https://github.com/bettercallzaal/RESUMEV1)
- **Twitter:** [@bettercallzaal](https://twitter.com/bettercallzaal)
- **Farcaster:** [@zabal](https://warpcast.com/zabal)

---

## License

MIT
