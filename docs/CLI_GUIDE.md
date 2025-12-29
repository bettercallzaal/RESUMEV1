# CLI Usage Guide

Interactive command-line tools for managing content.

---

## Installation

```bash
npm install
```

---

## Commands

### Add Timeline Event

```bash
npm run content:add-event
```

**Interactive prompts:**
1. Event title
2. Event ID (auto-generated from title)
3. Era selection
4. Year (YYYY)
5. Date (YYYY-MM-DD)
6. Category
7. Importance level
8. Summary
9. Full description (opens editor)
10. Key highlights
11. Series information (optional)

**Output:**
- Event added to `timeline.json`
- Metadata auto-updated
- Events sorted by date

---

### Add Collaboration

```bash
npm run content:add-collab
```

**Interactive prompts:**
1. Community name
2. ID (auto-generated)
3. Categories (multi-select)
4. Relationship types (multi-select)
5. ZABAL connection
6. First interaction year
7. Years active
8. Collaboration types
9. Notable collaborations
10. Evidence links
11. Notes

**Output:**
- Collaboration added to `collaborations.json`
- Metadata auto-updated
- Communities sorted alphabetically

---

### Validate Content

```bash
npm run content:validate
```

**Checks:**
- JSON syntax validity
- Schema compliance
- Required fields
- Data types
- Format patterns

**Output:**
- ✅ Success: All files valid
- ❌ Failure: Detailed error messages

**Exit codes:**
- `0` - All valid
- `1` - Validation failed

---

### Generate Statistics

```bash
npm run content:stats
```

**Updates:**
- `totalEvents` in timeline.json
- `totalCommunities` in collaborations.json
- `lastUpdated` timestamps

**Output:**
- Shows old vs new values
- Highlights changes

---

### Generate Gap Report

```bash
npm run content:gaps
```

**Analyzes:**
- TBA fields per community
- Missing information
- Priority by ZABAL connection

**Output:**
- Markdown report saved to `COLLABORATIONS_GAP_REPORT.md`
- Summary statistics
- Top 10 highest-gap communities
- Field-by-field analysis

---

## Tips

### Auto-complete IDs

When adding content, the CLI auto-generates kebab-case IDs from titles/names. You can accept the default or customize.

### Using the Editor

For long descriptions, the CLI opens your default editor. Save and close to continue.

**Set your editor:**
```bash
export EDITOR=nano  # or vim, code, etc.
```

### Batch Operations

For bulk updates, edit JSON files directly and run validation:
```bash
npm run content:validate
npm run content:stats
```

### Validation in CI/CD

Validation runs automatically on pull requests. Fix errors before merging.

---

## Examples

### Adding a Timeline Event

```bash
$ npm run content:add-event

📝 Add New Timeline Event

? Event title: Launch of WaveWarZ
? Event ID (kebab-case): launch-wavewarz
? Era: Live Governance (2023–2025)
? Year (YYYY): 2024
? Date (YYYY-MM-DD): 2024-03-15
? Category: 🎮 Project
? Importance: 🟠 Major - Significant event
? Brief summary: Launched WaveWarZ music battle game
? Full description: [opens editor]
? Key highlights: Music battles, NFT integration, Community voting
? Is this part of an event series? No

✅ Event added successfully!
   ID: launch-wavewarz
   Total events: 48
```

### Adding a Collaboration

```bash
$ npm run content:add-collab

🤝 Add New Collaboration

? Community/Organization name: Optimism Fractal
? ID (kebab-case): optimism-fractal
? Category: DAO
? Relationship type: collaborator
? ZABAL connection: Input - Influenced ZABAL development
? First interaction year: 2023
? Years active: 2023-2024
? Collaboration types: Governance, Respect Game
? Notable collaborations: Cross-DAO coordination
? Evidence links: https://optimismfractal.com
? Additional notes: Key influence on governance design

✅ Collaboration added successfully!
   ID: optimism-fractal
   Total communities: 65
```

---

## Troubleshooting

### Command Not Found

```bash
npm install
```

### Permission Denied

```bash
chmod +x cms/cli/index.js
```

### Editor Not Opening

Set your preferred editor:
```bash
export EDITOR=nano
```

Or edit the file manually after the CLI exits.

---

## Advanced Usage

### Direct Script Execution

```bash
node cms/cli/index.js add-event
node cms/scripts/validate.js
node cms/scripts/generate-stats.js
```

### Custom Validation

```bash
node cms/scripts/validate.js --verbose
```

---

**Next:** [Automation Guide](./AUTOMATION_GUIDE.md)
