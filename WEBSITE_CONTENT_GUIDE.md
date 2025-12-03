# ZABAL Website Content Guide

## Overview

The ZABAL website is now **JSON-driven**. All main content is editable via JSON files in `/website/data/`. You don't need to touch HTML or JavaScript for normal content updates.

### How It Works

1. **JSON files** in `/website/data/` contain all editable content
2. **data-loader.js** fetches JSON and injects content into the page
3. **No build step required** — edit JSON, refresh browser (local) or push to GitHub (production)

### File Structure

```
/website/
├── index.html          # Main entry point
├── data/               # ← EDIT CONTENT HERE
│   ├── hero.json
│   ├── zabal.json
│   ├── projects.json
│   ├── founder.json
│   ├── timeline.json
│   ├── stream.json
│   ├── community.json
│   └── footer.json
├── sections/           # HTML templates (rarely need editing)
├── assets/
│   ├── css/           # Styles
│   └── js/            # Scripts
```

---

## JSON File Reference

### 1. `hero.json` — Hero Section

Controls the main hero banner at the top of the page.

| Field | Description |
|-------|-------------|
| `name` | Your display name |
| `title` | Primary title/role |
| `subtitle` | Secondary tagline |
| `metrics` | Array of stat cards (label, value, icon) |
| `ctas` | Call-to-action buttons (text, href, style) |
| `chainBadges` | Multi-chain architecture badges |
| `liveStatus` | Live streaming indicator text |

**Example: Update a metric**
```json
{
  "metrics": [
    { "label": "Projects Shipped", "value": "15+", "icon": "rocket" },
    { "label": "Community Members", "value": "5K+", "icon": "users" }
  ]
}
```

---

### 2. `zabal.json` — ZABAL Ecosystem Section

Controls the ZABAL overview, evolution timeline, benefits, and roadmap.

| Field | Description |
|-------|-------------|
| `sectionHeader` | Title and subtitle for the section |
| `intro` | Introduction paragraph |
| `evolution` | Header for evolution timeline |
| `evolutionSteps` | Array of timeline steps (year, title, description) |
| `benefits` | Header for benefits section |
| `benefitCards` | Array of benefit cards (icon, title, description) |
| `roadmap` | Header for roadmap |
| `phases` | Array of roadmap phases (quarter, title, items, status) |

**Example: Add a roadmap phase**
```json
{
  "phases": [
    {
      "quarter": "Q1 2025",
      "title": "Foundation",
      "items": ["Launch MVP", "Onboard creators"],
      "status": "completed"
    },
    {
      "quarter": "Q2 2025",
      "title": "Growth",
      "items": ["Token launch", "Partnerships"],
      "status": "in-progress"
    }
  ]
}
```

---

### 3. `projects.json` — Projects Gallery

Controls the project showcase cards.

| Field | Description |
|-------|-------------|
| `sectionHeader` | Title and subtitle |
| `featured` | Array of featured project cards |
| `projects` | Array of all project cards |

**Each project card:**
| Field | Description |
|-------|-------------|
| `id` | Unique identifier |
| `title` | Project name |
| `role` | Your role in the project |
| `tagline` | Short description |
| `description` | Full description |
| `status` | "active", "completed", "building" |
| `metrics` | Array of stats (label, value) |
| `techBadges` | Technology tags |
| `ctas` | Action buttons (text, href, style) |
| `image` | Optional image URL |

**Example: Add a new project**
```json
{
  "id": "new-project",
  "title": "New Project Name",
  "role": "Founder & Lead",
  "tagline": "Short catchy tagline",
  "description": "Full description of the project...",
  "status": "building",
  "metrics": [
    { "label": "Users", "value": "1K+" }
  ],
  "techBadges": ["Web3", "React", "Solidity"],
  "ctas": [
    { "text": "Learn More", "href": "https://...", "style": "primary" }
  ]
}
```

---

### 4. `founder.json` — Founder Identity Section

Controls the founder story, journey, and philosophy.

| Field | Description |
|-------|-------------|
| `sectionHeader` | Title and subtitle |
| `journey` | Geographic journey header |
| `journeySteps` | Array of location steps (location, years, description) |
| `foundation` | Foundation section header |
| `foundationBlocks` | Array of foundation pillars (title, description) |
| `philosophy` | Philosophy section header |
| `philosophyPoints` | Array of philosophy points |
| `quote` | Featured quote (text, attribution) |
| `currentMission` | Current mission statement |

**Example: Update the quote**
```json
{
  "quote": {
    "text": "Build tools that empower creators, not platforms that exploit them.",
    "attribution": "— Zaal Panthaki"
  }
}
```

---

### 5. `timeline.json` — Career Timeline

Controls the career/milestone timeline.

| Field | Description |
|-------|-------------|
| `sectionHeader` | Title and subtitle |
| `events` | Array of timeline events |

**Each event:**
| Field | Description |
|-------|-------------|
| `year` | Year of the event |
| `title` | Event title |
| `location` | Location (optional) |
| `description` | Event description |
| `tags` | Category tags |
| `highlight` | Boolean for featured events |

**Example: Add a timeline event**
```json
{
  "year": "2025",
  "title": "ZABAL Token Launch",
  "location": "Global",
  "description": "Launched the ZABAL governance token...",
  "tags": ["Web3", "Launch"],
  "highlight": true
}
```

---

### 6. `stream.json` — Streaming Hub

Controls the streaming section content.

| Field | Description |
|-------|-------------|
| `sectionHeader` | Title and subtitle |
| `mainTagline` | Primary streaming tagline |
| `schedule` | Array of scheduled streams |
| `platforms` | Array of platform links (name, url, icon) |
| `highlights` | Array of recent stream highlights |

**Each schedule item:**
| Field | Description |
|-------|-------------|
| `day` | Day of the week |
| `time` | Time slot |
| `title` | Stream title |
| `description` | Stream description |

**Example: Update stream schedule**
```json
{
  "schedule": [
    {
      "day": "Monday",
      "time": "7PM EST",
      "title": "Builder Sessions",
      "description": "Live coding and project updates"
    }
  ]
}
```

---

### 7. `community.json` — Community & Contact

Controls community links and contact information.

| Field | Description |
|-------|-------------|
| `sectionHeader` | Title and subtitle |
| `socialLinks` | Array of social media links |
| `connectCtas` | Call-to-action buttons for connecting |
| `email` | Contact email |
| `contactInfo` | Additional contact details |

**Example: Add a social link**
```json
{
  "socialLinks": [
    { "platform": "Twitter", "url": "https://twitter.com/...", "icon": "twitter" },
    { "platform": "Farcaster", "url": "https://warpcast.com/...", "icon": "farcaster" }
  ]
}
```

---

### 8. `footer.json` — Footer

Controls the site footer.

| Field | Description |
|-------|-------------|
| `brandLine` | Brand tagline |
| `copyright` | Copyright text |
| `navLinks` | Footer navigation links |
| `socialLinks` | Social media icons |

---

## Editing Instructions

### Safe Editing Practices

1. **Always use valid JSON syntax:**
   - Use double quotes `"` for strings (not single quotes)
   - Add commas between array items and object properties
   - Don't add trailing commas after the last item

2. **Don't change top-level structure** unless you know what you're doing:
   - Keep existing field names
   - Maintain array vs object types
   - Add new items to existing arrays

3. **Test locally before pushing:**
   - Run `python -m http.server 8080` in `/website`
   - Open `http://localhost:8080` and verify changes
   - Check browser console for JSON errors

### Validate Your JSON

Use a JSON validator before saving:
- [JSONLint](https://jsonlint.com/)
- VS Code built-in JSON validation
- `python -m json.tool < file.json`

### Deployment

- **Local**: Just refresh the browser after editing JSON
- **Production**: Commit and push to GitHub → Vercel auto-deploys

```bash
git add website/data/
git commit -m "Content: Update [section] content"
git push origin master
```

---

## Content Update Checklist

When a new project or event drops, use this checklist:

### New Project Launch
- [ ] Add project card to `projects.json`
- [ ] Add timeline event to `timeline.json`
- [ ] Update hero metrics if significant
- [ ] Update ZABAL roadmap if milestone reached

### Stream Schedule Change
- [ ] Update `stream.json` schedule array
- [ ] Update platforms if new channel added

### Major Milestone
- [ ] Add to `timeline.json`
- [ ] Update `zabal.json` roadmap phase status
- [ ] Update hero metrics
- [ ] Consider updating founder quote/mission

### Content Refresh
- [ ] Review hero tagline and CTAs
- [ ] Update project statuses (building → active → completed)
- [ ] Refresh stream highlights
- [ ] Update community links if new platforms

---

## Quick Reference

| What to Update | File | Key Field |
|----------------|------|-----------|
| Hero title/subtitle | `hero.json` | `title`, `subtitle` |
| Hero metrics | `hero.json` | `metrics` |
| Add project | `projects.json` | `projects` array |
| Update project status | `projects.json` | `status` field |
| Add timeline event | `timeline.json` | `events` array |
| Update roadmap | `zabal.json` | `phases` array |
| Stream schedule | `stream.json` | `schedule` array |
| Social links | `community.json` | `socialLinks` |
| Founder quote | `founder.json` | `quote` |
| Footer text | `footer.json` | `brandLine`, `copyright` |

---

## Troubleshooting

### Content not updating?
1. Hard refresh browser (Ctrl+Shift+R)
2. Check browser console for JSON parse errors
3. Validate JSON syntax
4. Verify file was saved

### 404 errors on JSON files?
1. Check file exists in `/website/data/`
2. Verify filename matches exactly (case-sensitive)
3. Check browser Network tab for actual URL being requested

### Styling looks wrong?
- JSON only controls content, not styling
- For style changes, edit `/website/assets/css/` files
- For layout changes, edit `/website/sections/` HTML files

---

*Last updated: December 2024*
