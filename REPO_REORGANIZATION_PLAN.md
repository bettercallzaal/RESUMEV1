# Repository Reorganization Plan

**Goal:** Transform the repository into an automated, scalable, easy-to-update content management system.

## Current Pain Points

1. **No validation** - JSON files can break without warning
2. **Manual content management** - No CLI tools or helpers
3. **Scattered documentation** - Multiple README files, unclear structure
4. **No automation** - Manual testing, no CI/CD validation
5. **Difficult to scale** - Adding new content types requires code changes
6. **No templates** - Creating new content requires copying existing entries
7. **No content relationships** - Hard to track dependencies between data files

## Proposed New Structure

```
zaaltimelinev1.1/
├── .github/
│   └── workflows/
│       ├── validate-content.yml      # Auto-validate JSON on PR
│       └── deploy.yml                # Auto-deploy to Vercel
│
├── cms/                              # Content Management System
│   ├── schemas/                      # JSON Schema definitions
│   │   ├── timeline.schema.json
│   │   ├── collaborations.schema.json
│   │   ├── hero.schema.json
│   │   └── [all other schemas]
│   │
│   ├── templates/                    # Content templates
│   │   ├── timeline-event.json
│   │   ├── collaboration.json
│   │   └── [other templates]
│   │
│   ├── scripts/                      # Automation scripts
│   │   ├── validate.js               # Validate all JSON against schemas
│   │   ├── generate-stats.js         # Auto-generate statistics
│   │   ├── check-links.js            # Verify external links
│   │   └── migrate.js                # Content migration helper
│   │
│   ├── cli/                          # CLI tools
│   │   ├── index.js                  # Main CLI entry
│   │   ├── commands/
│   │   │   ├── add-event.js          # Add timeline event
│   │   │   ├── add-collab.js         # Add collaboration
│   │   │   ├── validate.js           # Validate content
│   │   │   └── stats.js              # Show content stats
│   │   └── utils/
│   │       ├── prompt.js             # Interactive prompts
│   │       └── formatter.js          # JSON formatting
│   │
│   └── tests/                        # Automated tests
│       ├── schemas.test.js           # Schema validation tests
│       ├── content.test.js           # Content integrity tests
│       └── links.test.js             # Link checking tests
│
├── content/                          # All content (renamed from website/data)
│   ├── timeline.json
│   ├── collaborations.json
│   ├── hero.json
│   └── [all other JSON files]
│
├── website/                          # Deployable site
│   ├── index.html
│   ├── assets/
│   │   ├── css/
│   │   └── js/
│   ├── sections/
│   └── timeline/
│
├── docs/                             # Consolidated documentation
│   ├── README.md                     # Main documentation
│   ├── CONTENT_GUIDE.md              # How to edit content
│   ├── CLI_GUIDE.md                  # CLI tool usage
│   ├── SCHEMA_GUIDE.md               # Schema documentation
│   └── AUTOMATION_GUIDE.md           # Automation setup
│
├── package.json                      # Node.js dependencies
├── .gitignore
└── vercel.json                       # Vercel config

```

## Key Improvements

### 1. JSON Schema Validation
- Define schemas for every content type
- Automatic validation on save
- IDE autocomplete support
- Catch errors before deployment

### 2. CLI Content Management
```bash
# Add new timeline event interactively
npm run content:add-event

# Add new collaboration
npm run content:add-collab

# Validate all content
npm run content:validate

# Show content statistics
npm run content:stats

# Generate gap report
npm run content:gaps
```

### 3. Automation Scripts
- **validate.js** - Validate all JSON against schemas
- **generate-stats.js** - Auto-update metadata (totalCommunities, event counts)
- **check-links.js** - Verify all external URLs are valid
- **migrate.js** - Helper for content migrations

### 4. GitHub Actions CI/CD
- Auto-validate content on every PR
- Block merges if validation fails
- Auto-deploy to Vercel on merge to main
- Run link checks weekly

### 5. Content Templates
- Pre-filled templates for common content types
- Reduce copy-paste errors
- Enforce consistent structure

### 6. Consolidated Documentation
- Single source of truth in `docs/`
- Clear separation: user docs vs developer docs
- Automated documentation generation from schemas

## Implementation Phases

### Phase 1: Foundation (Current)
- [x] Create reorganization plan
- [ ] Create package.json with dependencies
- [ ] Set up directory structure
- [ ] Move existing content to new locations

### Phase 2: Schemas & Validation
- [ ] Create JSON schemas for all content types
- [ ] Build validation script
- [ ] Add pre-commit hooks
- [ ] Set up GitHub Actions

### Phase 3: CLI Tools
- [ ] Build interactive CLI for adding content
- [ ] Add validation commands
- [ ] Add statistics commands
- [ ] Add migration helpers

### Phase 4: Automation
- [ ] Auto-generate metadata
- [ ] Link checking automation
- [ ] Gap report generation
- [ ] CI/CD pipeline

### Phase 5: Documentation
- [ ] Consolidate all docs into docs/
- [ ] Generate schema documentation
- [ ] Create video tutorials
- [ ] Add troubleshooting guides

## Benefits

### For Content Updates
- ✅ **Faster** - CLI tools guide you through adding content
- ✅ **Safer** - Validation catches errors before deployment
- ✅ **Easier** - Templates provide starting points
- ✅ **Automated** - Statistics and metadata auto-generated

### For Development
- ✅ **Scalable** - Easy to add new content types
- ✅ **Maintainable** - Clear structure and documentation
- ✅ **Testable** - Automated tests catch regressions
- ✅ **Collaborative** - CI/CD enables team contributions

### For Deployment
- ✅ **Reliable** - Content validated before going live
- ✅ **Fast** - Automated deployment pipeline
- ✅ **Traceable** - Git history tracks all changes
- ✅ **Recoverable** - Easy rollbacks if needed

## Migration Strategy

1. **Create new structure** without breaking existing site
2. **Copy content** to new locations (keep originals)
3. **Update references** in HTML/JS to new paths
4. **Test thoroughly** before removing old structure
5. **Document changes** for future reference

## Next Steps

1. Get user approval on this plan
2. Create package.json and install dependencies
3. Build directory structure
4. Start with Phase 1 implementation

---

**This is a living document. Update as we discover better patterns.**
