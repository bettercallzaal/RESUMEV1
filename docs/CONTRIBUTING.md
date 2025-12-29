# Contributing to Zaal Timeline

This repository maintains a JSON-driven CMS for timeline events and community collaborations. All content is schema-validated before commit.

---

## Setup

```bash
git clone https://github.com/bettercallzaal/RESUMEV1.git
cd RESUMEV1
npm install
```

Verify setup:
```bash
npm run content:validate
```

---

## Adding Content

### CLI Tools (Recommended)

**Add Timeline Event:**
```bash
npm run content:add-event
```
Follow prompts. The CLI validates against schema before writing.

**Add Collaboration:**
```bash
npm run content:add-collab
```
Follow prompts. Use "TBA" for unknown fields.

**Validate All Content:**
```bash
npm run content:validate
```

**Update Metadata:**
```bash
npm run content:stats
```

**Generate Gap Report:**
```bash
npm run content:gaps
```

---

## Manual Editing (Fallback)

If editing JSON files directly:

1. Edit `website/data/timeline.json` or `website/data/collaborations.json`
2. Run `npm run content:validate` to check schema compliance
3. Run `npm run content:stats` to update metadata
4. Commit only if validation passes

**Schema locations:**
- `cms/schemas/timeline.schema.json`
- `cms/schemas/collaborations.schema.json`

---

## Content Discipline

**Required:**
- All content must pass schema validation
- Metadata must be updated via `npm run content:stats`
- Use CLI tools when possible to avoid schema errors

**Progressive Disclosure:**
- Use "TBA" for incomplete fields
- Gap report tracks all "TBA" fields automatically
- Fill in details as they become available

**Commit Checklist:**
- [ ] Content validates (`npm run content:validate`)
- [ ] Metadata updated (`npm run content:stats`)
- [ ] No uncommitted schema changes
- [ ] Descriptive commit message

---

## Development

**Run locally:**
```bash
npm run dev
```

**Test validation:**
```bash
npm run content:validate
```

**Check for gaps:**
```bash
npm run content:gaps
```

---

## Code Standards

- JSON files are source of truth
- Schema validation is enforced
- CLI tools prevent invalid data
- Automation scripts maintain metadata
- No manual metadata editing

---

## Questions?

- Check `CONTENT_EDITING_GUIDE.md` for detailed content guidelines
- Check `docs/CLI_GUIDE.md` for CLI usage details
- Check `COLLABORATIONS_README.md` for collaboration workflow
- Open an issue for bugs or feature requests

---

**Contributions are validated automatically via GitHub Actions on pull requests.**
