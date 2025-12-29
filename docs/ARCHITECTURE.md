# Architecture Overview

This is a JSON-driven CMS with schema validation, CLI authoring tools, and static site deployment.

---

## System Components

### CMS (`cms/`)
Content management infrastructure with validation and automation.

**CLI (`cms/cli/`):**
- `index.js` - Main CLI entry point
- `commands/add-event.js` - Interactive timeline event creation
- `commands/add-collab.js` - Interactive collaboration creation

**Schemas (`cms/schemas/`):**
- `timeline.schema.json` - Timeline event validation rules
- `collaborations.schema.json` - Collaboration validation rules

**Scripts (`cms/scripts/`):**
- `validate.js` - Validates all JSON against schemas
- `generate-stats.js` - Updates metadata counts
- `generate-gaps.js` - Tracks "TBA" fields in collaborations

**Templates (`cms/templates/`):**
- Starter templates for new content

### Website (`website/`)
Static HTML/CSS/JS site with JSON-driven content loading.

**Data (`website/data/`):**
- `timeline.json` - Timeline events (source of truth)
- `collaborations.json` - Community collaborations (source of truth)
- `hero.json`, `community.json`, etc. - Other content

**Assets (`website/assets/`):**
- `js/data-loader.js` - Fetches and renders JSON content
- `js/navigation.js` - Section navigation
- `js/animations.js` - UI animations
- `css/` - Modular stylesheets

**Sections (`website/sections/`):**
- `timeline.html` - Timeline section template
- `hero-zabal.html` - Hero section template

### CI/CD (`.github/workflows/`)
- `validate-content.yml` - Validates JSON on pull requests
- `deploy.yml` - Deploys to Vercel on push to master

---

## Data Flow

```
Author
  ↓
CLI Tool (add-event, add-collab)
  ↓
Schema Validation (ajv)
  ↓
JSON File (timeline.json, collaborations.json)
  ↓
Frontend (data-loader.js)
  ↓
Rendered HTML
  ↓
Vercel Deployment
```

**Key principle:** JSON files are the source of truth. All content flows through schema validation.

---

## Folder Responsibilities

```
cms/
  ├── cli/          → Interactive content authoring
  ├── schemas/      → JSON Schema validation rules
  ├── scripts/      → Automation (validate, stats, gaps)
  └── templates/    → Content templates

website/
  ├── data/         → JSON content files (source of truth)
  ├── assets/       → Frontend code (JS, CSS, images)
  ├── sections/     → HTML component templates
  └── index.html    → Main entry point

.github/workflows/  → CI/CD automation
docs/               → Documentation
```

---

## Key Technologies

**Backend:**
- Node.js (CLI and scripts)
- ajv (JSON Schema validation)
- commander (CLI framework)
- inquirer (interactive prompts)

**Frontend:**
- Vanilla JavaScript (no framework)
- JSON-driven content loading
- Modular CSS architecture

**Deployment:**
- Vercel (static site hosting)
- GitHub Actions (CI/CD validation)

---

## Content Validation

All content must pass schema validation before commit:

1. **CLI tools** validate before writing
2. **Manual edits** require `npm run content:validate`
3. **GitHub Actions** validate on pull requests
4. **Deployment** only occurs after validation passes

**Schema enforcement prevents:**
- Invalid dates
- Missing required fields
- Incorrect enum values
- Malformed URLs
- Inconsistent data structure

---

## Metadata Management

Metadata (counts, last updated) is auto-generated:

```bash
npm run content:stats
```

**Updates:**
- `timeline.json` → `metadata.totalEvents`
- `collaborations.json` → `metadata.totalCommunities`
- Both → `metadata.lastUpdated`

**Never edit metadata manually.** Always use the stats script.

---

## Progressive Disclosure Model

Incomplete information is tracked, not hidden:

- Use "TBA" for unknown fields
- Gap report auto-generates from "TBA" fields
- Collaborations show completion percentage
- Frontend renders "TBA" with visual indicators

**Philosophy:** Show what's known, track what's missing, fill in over time.

---

## Deployment Pipeline

```
Push to master
  ↓
GitHub Actions: validate-content.yml
  ↓
Validation passes
  ↓
Vercel: Build and deploy
  ↓
Live site updated
```

**Deployment URL:** https://zaaltimelinev1-1.vercel.app

---

## Extension Points

**To add new content types:**
1. Create schema in `cms/schemas/`
2. Create CLI command in `cms/cli/commands/`
3. Add validation to `cms/scripts/validate.js`
4. Create frontend renderer in `website/assets/js/`

**To add new sections:**
1. Create HTML template in `website/sections/`
2. Create JSON data file in `website/data/`
3. Add renderer to `data-loader.js`
4. Update section loader in `index.html`

---

**This architecture prioritizes content integrity, contributor experience, and deployment reliability.**
