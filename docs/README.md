# Zaal Timeline CMS - Documentation

**Automated Content Management System for Web3 Timeline & Portfolio**

---

## Quick Start

### Install Dependencies
```bash
npm install
```

### Common Commands
```bash
# Validate all content
npm run content:validate

# Add new timeline event (interactive)
npm run content:add-event

# Add new collaboration (interactive)
npm run content:add-collab

# Generate statistics
npm run content:stats

# Generate gap report
npm run content:gaps

# Run local dev server
npm run dev
```

---

## Directory Structure

```
zaaltimelinev1.1/
├── cms/                    # Content Management System
│   ├── schemas/           # JSON Schema validation
│   ├── scripts/           # Automation scripts
│   ├── cli/               # Interactive CLI tools
│   └── templates/         # Content templates
│
├── website/               # Deployable website
│   ├── data/             # All JSON content files
│   ├── assets/           # CSS, JS, images
│   └── sections/         # HTML templates
│
├── docs/                  # Documentation
└── .github/workflows/     # CI/CD automation
```

---

## Content Management

### Adding Content

**Timeline Events:**
```bash
npm run content:add-event
```
Follow the interactive prompts to add a new event.

**Collaborations:**
```bash
npm run content:add-collab
```
Follow the interactive prompts to add a new collaboration.

### Manual Editing

All content is in `website/data/`:
- `timeline.json` - Timeline events, eras, categories
- `collaborations.json` - Community relationships
- `hero.json` - Hero section
- `founder.json` - Founder identity
- `projects.json` - Project cards
- `zabal.json` - ZABAL overview
- `stream.json` - Streaming hub
- `community.json` - Community stats
- `footer.json` - Footer content

**See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for detailed editing instructions.**

---

## Validation & Testing

### Validate Content
```bash
npm run content:validate
```

This checks:
- ✅ JSON syntax is valid
- ✅ Content matches schemas
- ✅ Required fields are present
- ✅ Data types are correct

### Auto-Update Statistics
```bash
npm run content:stats
```

This updates:
- `totalEvents` in timeline.json
- `totalCommunities` in collaborations.json
- `lastUpdated` timestamps

---

## Automation

### GitHub Actions

**On Pull Request:**
- Validates all JSON content
- Checks against schemas
- Blocks merge if validation fails

**On Push to Main:**
- Validates content
- Auto-deploys to Vercel

### Pre-commit Hooks (Optional)

Add to `.git/hooks/pre-commit`:
```bash
#!/bin/bash
npm run content:validate
```

---

## Schemas

JSON schemas define the structure and validation rules for all content types.

**Location:** `cms/schemas/`

**Available schemas:**
- `timeline.schema.json`
- `collaborations.schema.json`

**Benefits:**
- IDE autocomplete
- Real-time validation
- Catch errors before deployment
- Documentation of data structure

**See [SCHEMA_GUIDE.md](./SCHEMA_GUIDE.md) for details.**

---

## Templates

Pre-filled templates for common content types.

**Location:** `cms/templates/`

**Usage:**
1. Copy template
2. Fill in values
3. Add to appropriate JSON file
4. Run validation

---

## Deployment

### Vercel (Automatic)

Push to `main` branch triggers automatic deployment.

### Manual Deploy
```bash
npm run deploy
```

---

## Troubleshooting

### Validation Fails

1. Check error message for specific issue
2. Verify JSON syntax (commas, brackets, quotes)
3. Check against schema requirements
4. Use templates as reference

### CLI Not Working

1. Ensure dependencies are installed: `npm install`
2. Check Node.js version: `node --version` (requires 18+)
3. Try running directly: `node cms/cli/index.js`

### Content Not Updating

1. Clear browser cache
2. Check Vercel deployment logs
3. Verify JSON files are committed and pushed
4. Run validation to check for errors

---

## Contributing

1. Create feature branch
2. Make changes
3. Run `npm run content:validate`
4. Commit and push
5. Create pull request
6. Wait for CI validation
7. Merge when approved

---

## Additional Documentation

- [Content Editing Guide](./CONTENT_GUIDE.md)
- [Schema Documentation](./SCHEMA_GUIDE.md)
- [CLI Usage Guide](./CLI_GUIDE.md)
- [Automation Guide](./AUTOMATION_GUIDE.md)

---

**Questions?** Check the documentation or review existing content for examples.
