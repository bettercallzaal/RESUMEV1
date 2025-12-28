# Content Editing Guide

**How to update website content without touching code**

All website content is stored in JSON files in the `website/data/` directory. This guide shows you exactly what to edit to change what appears on the website.

---

## Quick Reference Table

| What You Want to Change | File to Edit | Parameter/Field |
|-------------------------|--------------|-----------------|
| Your name/title in hero | `hero.json` | `name`, `title` |
| Location badge | `hero.json` | `subtitle.locationBadge` |
| Main tagline | `hero.json` | `subtitle.highlight`, `subtitle.description` |
| Metrics (77+ weeks, etc.) | `hero.json` | `metrics[]` array |
| "Watch Stream" button | `hero.json` | `ctas[]` array |
| Chain badges (Base, Solana) | `hero.json` | `chainBadges.chains[]` |
| Timeline events | `timeline.json` | `events[]` array |
| Timeline eras | `timeline.json` | `eras[]` array |
| Project cards (ZAO, WaveWarZ) | `projects.json` | `projectCards[]` array |
| ZABAL overview text | `zabal.json` | `intro`, `evolution`, `benefits` |
| ZABAL roadmap | `zabal.json` | `roadmap.phases[]` |
| Founder journey/story | `founder.json` | `journey.steps[]` |
| Philosophy quote | `founder.json` | `philosophy.quote` |
| Streaming schedule | `stream.json` | `schedule.items[]` |
| Twitch/platform links | `stream.json` | `platforms.links[]` |
| Community collaborations | `collaborations.json` | `communities[]` array |
| Footer social links | `footer.json` | `social.links[]` |
| Footer navigation | `footer.json` | `navigation.sections[]` |

---

## Using TBA for Progressive Completion

### What is TBA?

**TBA** stands for **"To Be Added"** and is used throughout `collaborations.json` to mark fields that are intentionally incomplete.

### TBA vs Unknown

| Value | Meaning | When to Use |
|-------|---------|-------------|
| **"TBA"** | Information exists but hasn't been added yet | Use when you plan to fill this in later |
| **"Unknown"** | Information is genuinely uncertain or lost to time | Use when you don't know and may never know |

### Why TBA?

This website is a **working ledger**, not a finished resume. TBA allows you to:
- ✅ Publish incomplete data without hiding communities
- ✅ Iterate progressively as you gather information
- ✅ See at a glance what needs follow-up
- ✅ Maintain transparency about data completeness

### How TBA Appears on the Website

Fields marked as "TBA" will render with a visual indicator:
- 📝 Icon showing the field needs information
- Yellow/amber styling to draw attention
- Hover tooltip: "Information to be added"
- Badge showing total TBA fields per collaboration

### Updating TBA Fields

To fill in a TBA field:

1. Open `website/data/collaborations.json`
2. Find the community by `id`
3. Replace `"TBA"` with actual information
4. Save and deploy

**Example:**
```json
{
  "id": "optimism-fractal",
  "firstInteraction": "TBA"  // ← Change this
}
```

Becomes:
```json
{
  "id": "optimism-fractal",
  "firstInteraction": "2023"  // ← To this
}
```

### TBA in Arrays

For array fields like `notableCollaborations`:

**Before:**
```json
{
  "notableCollaborations": ["TBA"]
}
```

**After:**
```json
{
  "notableCollaborations": [
    "Cross-DAO governance coordination",
    "Respect Game design collaboration"
  ]
}
```

### Working Ledger Philosophy

- **This is encouraged**: Ship with TBA fields and fill them in over time
- **This is normal**: Having 50+ TBA fields across 64 communities
- **This is the goal**: Accuracy over completeness
- **This is the workflow**: Publish → Review → Update → Repeat

### Priority for Filling TBA

Focus on communities with the most ZABAL relevance first:
1. Communities with `zabalConnection: "input"` (influenced ZABAL)
2. Communities with `zabalConnection: "output"` (use ZABAL)
3. Communities with `zabalConnection: "alignment"` (shared mission)
4. Communities with `zabalConnection: "legacy"` (historical)
5. Communities with `zabalConnection: "adjacent"` (related)

See `COLLABORATIONS_GAP_REPORT.md` for a prioritized list.

---

## File-by-File Editing Guide

### 1. `hero.json` - Hero Section

**What it controls:** The top section of your homepage

#### Change your name and title
```json
{
  "name": "Zaal Panthaki",
  "title": "Web3 Founder & Builder"
}
```

#### Change location and tagline
```json
{
  "subtitle": {
    "locationBadge": "Maine-based",
    "highlight": "ZABAL",
    "description": "the coordination layer for independent creators"
  }
}
```

#### Update metrics
```json
{
  "metrics": [
    {
      "number": "77+",
      "label": "Governance Weeks"
    },
    {
      "number": "50+",
      "label": "Communities"
    }
  ]
}
```
**Add more metrics** by adding objects to the array. **Remove metrics** by deleting objects.

#### Update call-to-action buttons
```json
{
  "ctas": [
    {
      "href": "https://twitch.tv/bettercallzaal",
      "class": "btn btn-primary",
      "icon": "🎥",
      "text": "Watch the Stream",
      "liveIndicator": true
    }
  ]
}
```

#### Update chain badges
```json
{
  "chainBadges": {
    "chains": [
      {
        "name": "Base",
        "icon": "🔵",
        "purpose": "Governance",
        "class": "chain-base"
      }
    ]
  }
}
```

---

### 2. `timeline.json` - Timeline Events

**What it controls:** All 47 timeline events and 5 eras

#### Add a new event
```json
{
  "events": [
    {
      "id": "unique-event-id",
      "slug": "url-friendly-slug",
      "era": "zabal-synthesis",
      "year": "2025",
      "date": "2025-01-15",
      "title": "Event Title",
      "location": "Portland, Maine",
      "category": "governance",
      "importance": "core",
      "summary": "One-line summary for timeline card",
      "fullDescription": "Full description with paragraphs separated by \\n\\n",
      "highlights": [
        "Key achievement 1",
        "Key achievement 2"
      ],
      "relatedLinks": [
        {
          "label": "Link text",
          "url": "https://example.com"
        }
      ],
      "media": [],
      "contributors": ["Person 1", "Person 2"],
      "mediaNeeded": false
    }
  ]
}
```

#### Event categories
- `governance` - Fractal governance, Respect Games
- `tech` - Smart contracts, platforms, infrastructure
- `productions` - Events, festivals, IRL activations
- `community` - Spaces, collaborations, community building
- `career` - Professional employment and education
- `learning` - Certifications, training, educational milestones
- `milestones` - Personal achievements (Eagle Scout, etc.)

#### Event importance levels
- `core` - Essential events (5-7 most important)
- `supporting` - Important but not essential
- `optional` - Context and learning moments

#### Update era information
```json
{
  "eras": [
    {
      "id": "zabal-synthesis",
      "title": "ZABAL Synthesis",
      "years": "2025–Present",
      "description": "Everything converges. ZABAL becomes explicit.",
      "eraSummary": "Detailed era description..."
    }
  ]
}
```

---

### 3. `projects.json` - Project Cards

**What it controls:** Project gallery section (ZAO, WaveWarZ, ZABAL, etc.)

#### Add or edit a project
```json
{
  "projectCards": [
    {
      "id": "zao-ecosystem",
      "title": "The ZAO",
      "tagline": "Creator Economy Coordination Layer",
      "description": "Multi-platform ecosystem for independent creators...",
      "icon": "🎯",
      "status": {
        "text": "Live",
        "class": "badge-success"
      },
      "featured": true,
      "metrics": [
        {
          "number": "1,000+",
          "label": "Participants"
        }
      ],
      "tech": [
        {
          "text": "Base",
          "class": "badge-chain-base"
        }
      ],
      "actions": [
        {
          "text": "Visit Site",
          "href": "https://thezao.com",
          "class": "btn btn-primary",
          "external": true
        }
      ]
    }
  ]
}
```

#### Project status options
- `"text": "Live", "class": "badge-success"` - Active project
- `"text": "Paused", "class": "badge-secondary"` - On hold
- `"text": "Beta", "class": "badge-warning"` - In testing

---

### 4. `zabal.json` - ZABAL Overview

**What it controls:** ZABAL section content

#### Update intro text
```json
{
  "intro": {
    "title": "What is ZABAL?",
    "paragraphs": [
      "First paragraph...",
      "Second paragraph..."
    ]
  }
}
```

#### Update evolution timeline
```json
{
  "evolution": {
    "steps": [
      {
        "id": "step-1",
        "icon": "🎯",
        "title": "The ZAO (2023)",
        "description": "Started with governance...",
        "insight": "Key learning from this phase",
        "status": "completed"
      }
    ]
  }
}
```

#### Update roadmap
```json
{
  "roadmap": {
    "phases": [
      {
        "label": "Phase 1",
        "title": "Foundation",
        "status": "Shipped",
        "statusClass": "badge-success",
        "phaseClass": "phase-completed",
        "items": [
          "Item 1",
          "Item 2"
        ]
      }
    ]
  }
}
```

---

### 5. `founder.json` - Founder Identity

**What it controls:** Your personal story and journey

#### Update journey steps
```json
{
  "journey": {
    "steps": [
      {
        "id": "maine",
        "locationIcon": "🌲",
        "locationName": "Portland, Maine",
        "duration": "2022–Present",
        "company": "ZABAL / The ZAO",
        "description": "Building coordination tools...",
        "current": true,
        "badges": [
          {
            "text": "Web3",
            "class": "badge-primary"
          }
        ]
      }
    ]
  }
}
```

#### Update philosophy quote
```json
{
  "philosophy": {
    "quote": "Your philosophy quote here",
    "attribution": "Your name or source"
  }
}
```

#### Update philosophy pillars
```json
{
  "philosophy": {
    "pillars": [
      {
        "icon": "🎯",
        "title": "Pillar Title",
        "description": "Description of this principle"
      }
    ]
  }
}
```

---

### 6. `stream.json` - Streaming Hub

**What it controls:** Twitch streaming section

#### Update streaming schedule
```json
{
  "schedule": {
    "items": [
      {
        "day": "Monday",
        "time": "7:00 PM ET",
        "topic": "Governance & Coordination",
        "description": "Weekly ZAO governance meeting",
        "featured": true,
        "hasReminder": true
      }
    ]
  }
}
```

#### Update platform links
```json
{
  "platforms": {
    "links": [
      {
        "name": "Twitch",
        "description": "Live streams & VODs",
        "href": "https://twitch.tv/bettercallzaal",
        "icon": "📺",
        "class": "twitch",
        "showLive": true
      }
    ]
  }
}
```

---

### 7. `collaborations.json` - Community Relationships

**What it controls:** 63+ community collaborations

#### Add or update a collaboration
```json
{
  "communities": [
    {
      "id": "optimism-fractal",
      "name": "OP Fractal",
      "category": ["DAO"],
      "relationshipType": ["collaborator"],
      "collaborationTypes": ["governance", "events"],
      "firstInteraction": "2023",
      "yearsActive": "2023-2024",
      "zabalConnection": "input",
      "notableCollaborations": [
        "Cross-DAO governance coordination",
        "Respect Game design collaboration"
      ],
      "evidenceLinks": [
        {
          "label": "OP Fractal Website",
          "url": "https://optimismfractal.com"
        }
      ],
      "notes": "Additional context"
    }
  ]
}
```

#### Categories
- `DAO` - Decentralized autonomous organizations
- `NFT` - NFT projects and collector communities
- `Music` - Music-focused communities
- `Media` - Podcasts, content creation
- `Vendor` - Service providers
- `Protocol` - Blockchain protocols
- `Event` - Event organizers
- `Artist Collective` - Creative communities

#### Relationship types
- `member` - Active community member
- `partner` - Formal partnership
- `collaborator` - Worked together on projects
- `vendor` - Provided/received services
- `supporter` - Mutual support
- `collector` - NFT collection holder
- `organizer` - Co-organized events
- `platform-user` - User of platform/tooling

#### ZABAL connection types
- `input` - Influenced ZABAL development
- `alignment` - Shared values/mission
- `output` - Benefits from ZABAL systems
- `legacy` - Historical collaboration
- `adjacent` - Related but not integrated

---

### 8. `footer.json` - Footer Content

**What it controls:** Footer links and contact info

#### Update social links
```json
{
  "social": {
    "links": [
      {
        "platform": "Twitter",
        "url": "https://x.com/bettercallzaal",
        "icon": "𝕏",
        "handle": "@bettercallzaal"
      }
    ]
  }
}
```

#### Update footer navigation
```json
{
  "navigation": {
    "sections": [
      {
        "title": "Projects",
        "links": [
          {
            "text": "The ZAO",
            "url": "https://thezao.com"
          }
        ]
      }
    ]
  }
}
```

---

## Common Editing Tasks

### Update a metric number
1. Open `hero.json`
2. Find the `metrics` array
3. Update the `number` field
4. Save and deploy

### Add a new timeline event
1. Open `timeline.json`
2. Copy an existing event object
3. Update all fields with new information
4. Add to the `events` array
5. Save and deploy

### Change project status
1. Open `projects.json`
2. Find the project in `projectCards` array
3. Update `status.text` and `status.class`
4. Save and deploy

### Update streaming schedule
1. Open `stream.json`
2. Find `schedule.items` array
3. Update day, time, topic, description
4. Save and deploy

### Add a community collaboration
1. Fill out `COLLABORATIONS_QUESTIONNAIRE.md` first
2. Open `collaborations.json`
3. Add new object to `communities` array
4. Save and deploy

---

## Important Rules

### ❌ DO NOT
- Invent facts or dates
- Use marketing language (keep it factual)
- Delete the entire file structure
- Change IDs of existing items (breaks links)

### ✅ DO
- Use "Unknown" for uncertain information
- Keep tone neutral and archival
- Verify dates and facts before adding
- Test locally before deploying

---

## Deployment

After editing JSON files:

1. **Test locally** (optional):
   ```bash
   cd website
   npx serve .
   ```

2. **Commit changes**:
   ```bash
   git add website/data/*.json
   git commit -m "Update content: [describe changes]"
   git push
   ```

3. **Vercel auto-deploys** - Changes appear in ~1 minute

---

## Troubleshooting

### Changes not appearing?
- Check JSON syntax (use a validator)
- Clear browser cache
- Wait 1-2 minutes for Vercel deployment

### JSON syntax error?
- Check for missing commas
- Check for trailing commas (not allowed)
- Verify all quotes are closed
- Use a JSON validator tool

### Need help?
- Check existing examples in the same file
- Refer to the schema in README.md
- Test with a small change first

---

## JSON Syntax Quick Reference

```json
{
  "string": "text value",
  "number": 123,
  "boolean": true,
  "array": ["item1", "item2"],
  "object": {
    "nested": "value"
  }
}
```

**Common mistakes:**
- ❌ Trailing comma: `["item1", "item2",]`
- ❌ Single quotes: `{'key': 'value'}`
- ❌ Unquoted keys: `{key: "value"}`
- ✅ Correct: `{"key": "value"}`

---

**Questions?** See the main [README.md](README.md) or check existing examples in the JSON files.
