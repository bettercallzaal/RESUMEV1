# Zaal Panthaki - Timeline & Portfolio

A JSON-driven CMS and timeline showcasing Web3 governance, community coordination, and technical projects from 2011-2025.

**Live Site:** https://zaaltimelinev1-1.vercel.app

---

## What This Is

This repository contains:
- **47+ timeline events** spanning 2011-2025 across 5 eras
- **64+ community collaborations** with structured relationship data
- **JSON-driven CMS** with schema validation and CLI authoring tools
- **Static site** deployed to Vercel with zero build step

The timeline documents leadership, technical work, and Web3 coordination experiments. All content is schema-validated and maintained through CLI tools.

---

## Quick Start

### View the Timeline

Visit https://zaaltimelinev1-1.vercel.app or run locally:

```bash
cd website
npx serve .
```

### Add Content

Use CLI tools for validated content entry:

```bash
npm install
npm run content:add-event      # Add timeline event
npm run content:add-collab     # Add collaboration
npm run content:validate       # Validate all content
npm run content:stats          # Update metadata
npm run content:gaps           # Generate gap report
```

See [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for detailed workflow.

---

## Repository Structure

```
.
├── cms/                    # Content management system
│   ├── cli/               # Interactive CLI tools
│   ├── schemas/           # JSON Schema validation
│   ├── scripts/           # Automation (validate, stats, gaps)
│   └── templates/         # Content templates
├── website/               # Static site (Vercel output)
│   ├── data/             # JSON content files (source of truth)
│   ├── assets/           # CSS, JS, images
│   ├── sections/         # HTML component templates
│   └── index.html        # Main entry point
├── docs/                  # Documentation
│   ├── CLI_GUIDE.md      # CLI tool usage
│   ├── CONTRIBUTING.md   # Contribution workflow
│   └── ARCHITECTURE.md   # System design
└── .github/workflows/     # CI/CD validation
```

---

## Documentation

- **[Content Editing Guide](CONTENT_EDITING_GUIDE.md)** - How to add and edit content
- **[CLI Guide](docs/CLI_GUIDE.md)** - Using command-line tools
- **[Collaborations Guide](COLLABORATIONS_README.md)** - Managing community relationships
- **[Contributing](docs/CONTRIBUTING.md)** - Contribution workflow and standards
- **[Architecture](docs/ARCHITECTURE.md)** - System design and data flow

---

## Technology Stack

**CMS:**
- JSON Schema validation (ajv)
- Node.js CLI tools (commander, inquirer)
- Automated statistics and gap tracking

**Frontend:**
- Static HTML/CSS/JavaScript
- JSON-driven content loading
- Modular component architecture

**Deployment:**
- Vercel (static site hosting)
- GitHub Actions (CI/CD validation)

---

## Content Status

**Timeline:** 47 events across 5 eras (2011-2025)  
**Collaborations:** 64 communities tracked  
**Validation:** 100% schema-validated content  
**Gap Tracking:** 321 "TBA" fields monitored

---

## Contributing

Contributions welcome. All content must pass schema validation.

**Workflow:**
1. Use CLI tools to add content (recommended)
2. Or edit JSON files directly and run `npm run content:validate`
3. Update metadata with `npm run content:stats`
4. Commit only if validation passes

See [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for complete guidelines.

---

## License

MIT License - See LICENSE for details.

---

## Links

- **Live Site:** https://zaaltimelinev1-1.vercel.app
- **GitHub:** https://github.com/bettercallzaal/RESUMEV1
- **Twitter:** [@bettercallzaal](https://twitter.com/bettercallzaal)
- **Farcaster:** [@zabal](https://warpcast.com/zabal)

---

**Built with transparency. Maintained with discipline. Shared with the community.**
