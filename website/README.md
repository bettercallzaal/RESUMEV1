# Website Directory

This is the deployable website directory for the BetterCallZaal portfolio.

**Live Site:** https://resumev-1.vercel.app

---

## Directory Structure

```
website/
├── index.html               # Main homepage
├── style.css                # Legacy styles (kept for compatibility)
├── script.js                # Legacy scripts (kept for compatibility)
│
├── assets/
│   ├── css/
│   │   ├── variables.css    # CSS custom properties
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

## How It Works

### Data-Driven Architecture

The website uses a **JSON-first architecture**:

1. **HTML templates** in `sections/` define structure
2. **JSON files** in `data/` provide content
3. **JavaScript** in `assets/js/` fetches and renders

This separation allows content updates without touching HTML.

### Timeline System

The timeline (`data/timeline.json`) contains:
- **47 events** spanning 2011–2025
- **5 eras** grouping events by period
- **7 categories** for filtering
- **Milestones** for key metrics
- **Contribution rules** for community additions

### URL Routing

Timeline detail pages use Vercel rewrites:

| URL | Serves |
|-----|--------|
| `/timeline/zabal-development` | `timeline/index.html` |
| `/timeline/era/foundations` | `timeline/era/index.html` |
| `/timeline/series/live-spaces` | `timeline/series/index.html` |

The JavaScript on each page reads the URL slug and fetches the corresponding data from `timeline.json`.

---

## Local Development

```bash
# From this directory
npx serve .

# Or Python
python -m http.server 8000
```

**Note:** Timeline detail pages (`/timeline/:slug`) won't work locally without URL rewriting. Test on Vercel or use the homepage timeline section.

---

## Editing Content

### To update timeline events:
Edit `data/timeline.json`

### To update homepage sections:
Edit the corresponding JSON file in `data/`

### To change styles:
Edit files in `assets/css/`

### To modify behavior:
Edit files in `assets/js/`

---

## Brand Colors

```css
--navy-900: #141e27;      /* Primary dark background */
--cream-100: #e0ddaa;     /* Primary light/accent */
--zabal-primary: #10b981; /* Green accent */
```

---

See the main [README.md](../README.md) for full documentation.
