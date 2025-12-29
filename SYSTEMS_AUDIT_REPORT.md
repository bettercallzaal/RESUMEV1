# Systems Audit Report

**Date:** December 28, 2025  
**Auditor Role:** Senior Systems Auditor & DX Engineer  
**Scope:** JSON Schema validation, CLI tools, automation scripts, CI/CD, frontend integration

---

## 1. Executive Summary

**Overall Assessment:** The CMS infrastructure is **functional but contains critical schema-data mismatches** that will cause validation failures and CLI errors. The system has good bones but requires immediate fixes to prevent contributor confusion and data corruption.

**Critical Issues Found:** 5  
**Medium Severity Issues:** 8  
**Low Severity Issues:** 6

**Key Risks:**
1. **CRITICAL:** CLI references non-existent `timeline.eventCategories` field - will crash on first use
2. **CRITICAL:** Schema missing 5+ optional fields that exist in production data
3. **HIGH:** No validation of CLI-generated output before file write
4. **HIGH:** Stats script assumes metadata structure that doesn't exist in timeline.json
5. **MEDIUM:** Empty string validation allows silent data corruption

**Recommendation:** Address all CRITICAL and HIGH severity issues before promoting CLI tools to users.

---

## 2. Schema Audit Findings

### 2.1 Timeline Schema (`cms/schemas/timeline.schema.json`)

#### 🔴 CRITICAL: Schema-Data Structure Mismatch
**Severity:** High  
**File:** `cms/schemas/timeline.schema.json` lines 7, 32  
**Issue:** Schema requires `["eras", "categories", "events"]` but actual data structure uses `categories` as object, not `eventCategories` array.

**Evidence:**
- Schema line 7: `"required": ["eras", "categories", "events"]`
- Actual data has `"categories": { "governance": {...}, "tech": {...} }` (object)
- Schema defines `categories` as `additionalProperties` object (correct)
- But CLI at line 36 references `timeline.eventCategories` which doesn't exist

**Impact:** CLI will crash when trying to read categories for event creation.

**Recommended Fix:**
```javascript
// In add-event.js line 36, change:
const categories = timeline.eventCategories.map(...)
// To:
const categories = Object.entries(timeline.categories).map(([id, cat]) => ({
  name: `${cat.label} ${cat.icon}`,
  value: id
}));
```

---

#### 🔴 CRITICAL: Missing Optional Fields in Schema
**Severity:** High  
**File:** `cms/schemas/timeline.schema.json` lines 58-70  
**Issue:** Schema marks fields as **required** that are actually **optional** in production data.

**Missing Optional Fields:**
- `featured` (boolean) - Used in 6 events
- `location` (string) - Used in 11 events  
- `seriesType` (string) - Used in 4 series root events
- `seriesPage` (string) - Used in 4 series root events

**Evidence from actual data:**
```json
{
  "featured": true,           // Not in schema
  "location": "Miami, FL",    // Not in schema
  "seriesType": "podcast",    // Not in schema
  "seriesPage": "/timeline/series/..." // Not in schema
}
```

**Impact:** 
- Validation will **PASS** for events missing these fields (correct)
- But schema doesn't document these fields exist
- Future contributors won't know these fields are available
- CLI doesn't prompt for these fields

**Recommended Fix:**
```json
// Add to timeline event properties (after line 168):
"featured": {
  "type": "boolean",
  "description": "Highlight this event on homepage"
},
"location": {
  "type": "string",
  "description": "Physical location for in-person events"
},
"seriesType": {
  "type": "string",
  "description": "Type of series (podcast, governance-sessions, etc.)"
},
"seriesPage": {
  "type": "string",
  "description": "URL path to series landing page"
}
```

---

#### ⚠️ MEDIUM: Duplicate Category Values
**Severity:** Medium  
**File:** `cms/schemas/timeline.schema.json` line 97  
**Issue:** Schema allows both `"milestone"` and `"milestones"` as valid categories.

**Evidence:**
```json
"enum": ["education", "career", "project", "governance", 
         "milestone", "milestones", "community", "tech", 
         "productions", "learning"]
```

**Impact:** Inconsistent data. Some events use singular, some plural.

**Recommended Fix:** Choose one canonical form. Based on actual data structure (`"milestones": {...}` in categories object), use plural:
```json
"enum": ["education", "career", "project", "governance", 
         "milestones", "community", "tech", "productions", "learning"]
```

---

#### ⚠️ MEDIUM: Importance Enum Duplication
**Severity:** Medium  
**File:** `cms/schemas/timeline.schema.json` line 101  
**Issue:** Schema has two sets of importance values that overlap semantically.

**Evidence:**
```json
"enum": ["critical", "major", "standard", "optional", "core", "supporting"]
```

**Analysis:**
- Old system: `critical`, `major`, `standard`, `optional`
- New system: `core`, `supporting`
- `core` ≈ `critical`/`major`
- `supporting` ≈ `standard`

**Impact:** Inconsistent importance levels across events. No clear guidance on which to use.

**Recommended Fix:** Document the distinction or consolidate:
```json
// Option 1: Keep both, document in description
"importance": {
  "type": "string",
  "enum": ["core", "supporting", "optional"],
  "description": "Event importance: core (major milestones), supporting (significant), optional (minor details)"
}

// Option 2: Keep legacy for backward compatibility, add deprecation note
"importance": {
  "type": "string",
  "enum": ["critical", "major", "standard", "optional", "core", "supporting"],
  "description": "DEPRECATED: Use 'core', 'supporting', or 'optional' for new events"
}
```

---

#### ⚠️ LOW: Year Pattern Too Restrictive
**Severity:** Low  
**File:** `cms/schemas/timeline.schema.json` line 85  
**Issue:** Pattern allows `YYYY` or `YYYY-YYYY` but CLI only validates `YYYY`.

**Evidence:**
- Schema: `"pattern": "^\\d{4}(-\\d{4})?$"`
- CLI validation (line 68): `/^\d{4}$/` (only single year)

**Impact:** CLI will reject valid year ranges like "2023-2024".

**Recommended Fix:**
```javascript
// In add-event.js line 68, change validation to:
validate: input => /^\d{4}(-\d{4})?$/.test(input) || 'Must be YYYY or YYYY-YYYY'
```

---

#### ✅ CORRECT: TBA Handling
**Status:** Correct  
**File:** `cms/schemas/timeline.schema.json` lines 123-140  

Schema correctly allows:
- `relatedLinks` with `url` as only required field
- `url` as plain string (not URI format) to allow "Unknown" values
- Both `text` and `label` properties for backward compatibility

---

### 2.2 Collaborations Schema (`cms/schemas/collaborations.schema.json`)

#### 🔴 CRITICAL: Metadata Structure Mismatch
**Severity:** High  
**File:** `cms/schemas/collaborations.schema.json` lines 11-46  
**Issue:** Schema requires `metadata.version` but actual data may not have it.

**Evidence:**
- Schema requires: `["version", "lastUpdated", "totalCommunities"]`
- Stats script (generate-stats.js line 52) creates metadata if missing but doesn't set `version`

**Impact:** Stats script will create invalid metadata structure.

**Recommended Fix:**
```javascript
// In generate-stats.js line 52, change:
if (!data.metadata) {
  data.metadata = {};
}
// To:
if (!data.metadata) {
  data.metadata = {
    version: "1.0.0",
    description: "Community collaborations and ecosystem relationships"
  };
}
```

---

#### ⚠️ MEDIUM: TBA Not Allowed in Category Enum
**Severity:** Medium  
**File:** `cms/schemas/collaborations.schema.json` line 79  
**Issue:** `category` enum includes "Unknown" but not "TBA", while `relationshipType` includes "TBA".

**Evidence:**
```json
// category allows:
"enum": ["DAO", "NFT", "Music", "Media", "Vendor", "Protocol", 
         "Event", "Artist Collective", "Unknown"]

// relationshipType allows:
"enum": ["member", "partner", "collaborator", "vendor", "supporter", 
         "collector", "organizer", "platform-user", "TBA"]
```

**Impact:** Inconsistent TBA handling. Category can't use "TBA" but relationshipType can.

**Recommended Fix:**
```json
// Add TBA to category enum:
"enum": ["DAO", "NFT", "Music", "Media", "Vendor", "Protocol", 
         "Event", "Artist Collective", "Unknown", "TBA"]
```

---

#### ⚠️ MEDIUM: URI Format Too Strict for Evidence Links
**Severity:** Medium  
**File:** `cms/schemas/collaborations.schema.json` line 119  
**Issue:** `evidenceLinks` requires `format: "uri"` but should allow empty strings or "TBA".

**Evidence:**
```json
"evidenceLinks": {
  "type": "array",
  "items": {
    "type": "string",
    "format": "uri"  // Too strict
  }
}
```

**Impact:** Can't save collaborations with placeholder evidence links.

**Recommended Fix:**
```json
"evidenceLinks": {
  "type": "array",
  "items": {
    "type": "string"  // Remove format constraint
  }
}
```

---

#### ✅ CORRECT: TBA String Handling
**Status:** Correct  
**File:** `cms/schemas/collaborations.schema.json` lines 97-103  

Schema correctly allows `firstInteraction` and `yearsActive` as plain strings with "TBA" in description.

---

#### ✅ CORRECT: Array Minimum Items
**Status:** Correct  
**File:** `cms/schemas/collaborations.schema.json` lines 81, 89  

Schema correctly requires `minItems: 1` for `category` and `relationshipType` arrays, preventing empty selections.

---

## 3. CLI Tooling Audit

### 3.1 Add Event CLI (`cms/cli/commands/add-event.js`)

#### 🔴 CRITICAL: References Non-Existent Field
**Severity:** High  
**File:** `cms/cli/commands/add-event.js` line 36  
**Issue:** Code references `timeline.eventCategories` which doesn't exist in actual data structure.

**Evidence:**
```javascript
const categories = timeline.eventCategories.map(c => ({ 
  name: `${c.label} ${c.icon}`, 
  value: c.id 
}));
```

**Actual data structure:**
```json
{
  "categories": {
    "governance": { "label": "Governance", "color": "#10b981", "icon": "🏛️" },
    "tech": { "label": "Tech / Products", "color": "#4f9cf9", "icon": "💻" }
  }
}
```

**Impact:** CLI will crash immediately with `Cannot read property 'map' of undefined`.

**Recommended Fix:** See Section 2.1 CRITICAL finding.

---

#### 🔴 HIGH: No Output Validation Before Write
**Severity:** High  
**File:** `cms/cli/commands/add-event.js` lines 154-165  
**Issue:** CLI writes directly to file without validating generated object against schema.

**Evidence:**
```javascript
// Build event object
const newEvent = { ... };

// Add to timeline
timeline.events.push(newEvent);

// Save immediately - NO VALIDATION
fs.writeFileSync(TIMELINE_FILE, JSON.stringify(timeline, null, 2) + '\n');
```

**Impact:** Invalid data can be written to file, bypassing all schema validation.

**Recommended Fix:**
```javascript
// After building newEvent, before adding to timeline:
const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const schema = require('../../schemas/timeline.schema.json');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

// Validate the entire timeline with new event
const testTimeline = JSON.parse(JSON.stringify(timeline));
testTimeline.events.push(newEvent);

if (!validate(testTimeline)) {
  console.error('❌ Generated event failed validation:');
  console.error(validate.errors);
  process.exit(1);
}

// Only write if valid
timeline.events.push(newEvent);
fs.writeFileSync(TIMELINE_FILE, JSON.stringify(timeline, null, 2) + '\n');
```

---

#### ⚠️ MEDIUM: ID Collision Check Timing
**Severity:** Medium  
**File:** `cms/cli/commands/add-event.js` line 54  
**Issue:** ID collision check happens during prompt validation, but user could edit the auto-generated ID to match existing.

**Evidence:**
```javascript
validate: input => {
  if (timeline.events.some(e => e.id === input)) return 'ID already exists';
  return true;
}
```

**Impact:** Low risk but possible race condition if file is edited externally during CLI session.

**Recommended Fix:** Add final collision check before write:
```javascript
// Before line 155
if (timeline.events.some(e => e.id === answers.id)) {
  console.error('❌ ID collision detected. File may have been modified.');
  process.exit(1);
}
```

---

#### ⚠️ MEDIUM: Missing Fields Not Prompted
**Severity:** Medium  
**File:** `cms/cli/commands/add-event.js` lines 39-131  
**Issue:** CLI doesn't prompt for optional fields that exist in production: `featured`, `location`, `seriesType`, `seriesPage`.

**Impact:** Users can't set these fields via CLI, must edit JSON manually.

**Recommended Fix:** Add optional prompts:
```javascript
{
  type: 'confirm',
  name: 'isFeatured',
  message: 'Feature this event on homepage?',
  default: false
},
{
  type: 'input',
  name: 'location',
  message: 'Location (optional, press Enter to skip):',
  default: ''
},
// Add seriesType and seriesPage prompts when addToSeries is true
```

---

#### ⚠️ LOW: Empty Highlights Array Allowed
**Severity:** Low  
**File:** `cms/cli/commands/add-event.js` line 109  
**Issue:** User can skip highlights by pressing Enter, resulting in empty array.

**Evidence:**
```javascript
filter: input => input.split(',').map(s => s.trim()).filter(s => s.length > 0)
// If input is empty, returns []
```

**Impact:** Events with no highlights. Schema allows this but may not be desired.

**Recommended Fix:** Add validation if highlights are required:
```javascript
{
  type: 'input',
  name: 'highlights',
  message: 'Key highlights (comma-separated):',
  validate: input => {
    const items = input.split(',').map(s => s.trim()).filter(s => s.length > 0);
    return items.length > 0 || 'At least one highlight is required';
  },
  filter: input => input.split(',').map(s => s.trim()).filter(s => s.length > 0)
}
```

---

#### ✅ CORRECT: ID Generation
**Status:** Correct  
**File:** `cms/cli/commands/add-event.js` lines 16-23  

ID generation correctly:
- Converts to lowercase
- Removes special characters
- Replaces spaces with hyphens
- Collapses multiple hyphens
- Trims edges

---

### 3.2 Add Collaboration CLI (`cms/cli/commands/add-collab.js`)

#### 🔴 HIGH: No Output Validation Before Write
**Severity:** High  
**File:** `cms/cli/commands/add-collab.js` lines 165-176  
**Issue:** Same as add-event.js - no validation before writing.

**Recommended Fix:** Same pattern as add-event.js validation fix.

---

#### ⚠️ MEDIUM: Empty Array Handling Inconsistency
**Severity:** Medium  
**File:** `cms/cli/commands/add-collab.js` lines 119-131  
**Issue:** Empty input converts to `['TBA']` for some fields but `[]` for evidenceLinks.

**Evidence:**
```javascript
// Lines 119-122: Returns ['TBA']
filter: input => {
  if (!input.trim()) return ['TBA'];
  return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
}

// Lines 137-140: Returns []
filter: input => {
  if (!input.trim()) return [];
  return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
}
```

**Impact:** Inconsistent TBA handling. Some fields get explicit `['TBA']`, others get empty arrays.

**Recommended Fix:** Decide on one pattern:
```javascript
// Option 1: All use ['TBA']
filter: input => {
  if (!input.trim()) return ['TBA'];
  return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
}

// Option 2: All use [] (preferred for evidenceLinks)
filter: input => {
  if (!input.trim()) return [];
  return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
}
```

---

#### ⚠️ LOW: Category Choices Missing "Unknown" and "TBA"
**Severity:** Low  
**File:** `cms/cli/commands/add-collab.js` lines 58-67  
**Issue:** Checkbox choices don't include "Unknown" or "TBA" which are in schema enum.

**Impact:** Can't select these values via CLI.

**Recommended Fix:**
```javascript
choices: [
  'DAO', 'NFT', 'Music', 'Media', 'Vendor', 
  'Protocol', 'Event', 'Artist Collective',
  'Unknown', 'TBA'  // Add these
]
```

---

#### ✅ CORRECT: Checkbox Validation
**Status:** Correct  
**File:** `cms/cli/commands/add-collab.js` lines 68, 84  

Correctly validates that at least one item is selected for category and relationshipType.

---

#### ✅ CORRECT: TBA Default Values
**Status:** Correct  
**File:** `cms/cli/commands/add-collab.js` lines 103, 113  

Correctly defaults `firstInteraction` and `yearsActive` to "TBA".

---

## 4. Automation & CI Audit

### 4.1 Validation Script (`cms/scripts/validate.js`)

#### ⚠️ MEDIUM: Silent Schema Load Failure
**Severity:** Medium  
**File:** `cms/scripts/validate.js` lines 34-45  
**Issue:** If schema file exists but has invalid JSON, error is not caught.

**Evidence:**
```javascript
function loadSchema(schemaName) {
  const schemaPath = path.join(SCHEMAS_DIR, `${schemaName}.schema.json`);
  
  if (!fs.existsSync(schemaPath)) {
    return null;  // Expected - no schema
  }
  
  const schemaContent = fs.readFileSync(schemaPath, 'utf8');
  const schema = JSON.parse(schemaContent);  // Could throw
  
  return ajv.compile(schema);  // Could throw
}
```

**Impact:** Script crashes with unhelpful error instead of showing which schema is invalid.

**Recommended Fix:**
```javascript
function loadSchema(schemaName) {
  const schemaPath = path.join(SCHEMAS_DIR, `${schemaName}.schema.json`);
  
  if (!fs.existsSync(schemaPath)) {
    return null;
  }
  
  try {
    const schemaContent = fs.readFileSync(schemaPath, 'utf8');
    const schema = JSON.parse(schemaContent);
    return ajv.compile(schema);
  } catch (error) {
    console.error(`${colors.red}✗ Schema error in ${schemaName}.schema.json:${colors.reset}`);
    console.error(`  ${error.message}`);
    process.exit(1);
  }
}
```

---

#### ⚠️ LOW: Hardcoded File List
**Severity:** Low  
**File:** `cms/scripts/validate.js` lines 103-113  
**Issue:** Content files are hardcoded. Adding new JSON files requires code change.

**Impact:** New content files won't be validated automatically.

**Recommended Fix:**
```javascript
// Dynamically discover JSON files
const contentFiles = fs.readdirSync(CONTENT_DIR)
  .filter(f => f.endsWith('.json'))
  .map(file => ({
    file,
    schema: file.replace('.json', '')
  }));
```

---

#### ✅ CORRECT: Exit Codes
**Status:** Correct  
**File:** `cms/scripts/validate.js` lines 155-161  

Correctly exits with code 1 on validation failure, code 0 on success. CI will catch failures.

---

#### ✅ CORRECT: Error Formatting
**Status:** Correct  
**File:** `cms/scripts/validate.js` lines 81-93  

Error messages clearly show field path, message, and parameters.

---

### 4.2 Generate Stats Script (`cms/scripts/generate-stats.js`)

#### 🔴 HIGH: Assumes Metadata Exists in Timeline
**Severity:** High  
**File:** `cms/scripts/generate-stats.js` lines 27-35  
**Issue:** Script assumes `timeline.json` has `metadata` object, but actual data structure doesn't.

**Evidence:**
```javascript
const oldCount = data.metadata?.totalEvents || 0;  // Safe
const newCount = data.events?.length || 0;

if (!data.metadata) {
  data.metadata = {};  // Creates metadata
}

data.metadata.totalEvents = newCount;  // Sets field
data.metadata.lastUpdated = new Date().toISOString().split('T')[0];
```

**Actual timeline.json structure:**
```json
{
  "sectionHeader": {...},
  "categories": {...},
  "eras": [...],
  "events": [...]
  // NO metadata object
}
```

**Impact:** Script will add `metadata` object to timeline.json, but schema doesn't require it. This creates schema drift.

**Recommended Fix:**
```javascript
// Option 1: Update schema to allow optional metadata
// In timeline.schema.json:
"metadata": {
  "type": "object",
  "properties": {
    "totalEvents": { "type": "integer" },
    "lastUpdated": { "type": "string", "format": "date" }
  }
}

// Option 2: Don't add metadata to timeline.json
// Remove updateTimelineStats() function entirely
// Timeline event count can be derived from events.length
```

---

#### ⚠️ MEDIUM: No Validation After Modification
**Severity:** Medium  
**File:** `cms/scripts/generate-stats.js` lines 37, 59  
**Issue:** Script modifies JSON and writes without validating.

**Impact:** Could write invalid JSON structure.

**Recommended Fix:** Run validation after stats update:
```javascript
// After writing files
const { execSync } = require('child_process');
try {
  execSync('npm run content:validate', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Stats update created invalid data');
  process.exit(1);
}
```

---

#### ✅ CORRECT: Error Handling
**Status:** Correct  
**File:** `cms/scripts/generate-stats.js` lines 74-84  

Correctly catches errors and continues with other files.

---

### 4.3 Generate Gaps Script (`cms/scripts/generate-gaps.js`)

#### ⚠️ MEDIUM: Empty String Treated as TBA
**Severity:** Medium  
**File:** `cms/scripts/generate-gaps.js` line 26  
**Issue:** Function treats empty strings as TBA, but schema doesn't validate this.

**Evidence:**
```javascript
function isTBA(value) {
  if (typeof value === 'string') {
    return value === 'TBA' || value.trim() === '';  // Empty string = TBA
  }
  // ...
}
```

**Impact:** Empty strings in data will be counted as TBA but may not be intentional.

**Recommended Fix:**
```javascript
// Option 1: Only treat explicit "TBA" as TBA
return value === 'TBA';

// Option 2: Document that empty strings are treated as TBA
// Add to schema description
```

---

#### ⚠️ LOW: Hardcoded Default Values
**Severity:** Low  
**File:** `cms/scripts/generate-gaps.js` line 56  
**Issue:** Defaults `zabalConnection` to 'adjacent' if missing.

**Evidence:**
```javascript
zabalConnection: community.zabalConnection || 'adjacent',
```

**Impact:** Missing field gets default instead of being flagged as error.

**Recommended Fix:** Schema should require this field (it already does), so this is defensive coding. Consider logging a warning:
```javascript
zabalConnection: community.zabalConnection || (() => {
  console.warn(`⚠️  Missing zabalConnection for ${community.name}, defaulting to 'adjacent'`);
  return 'adjacent';
})(),
```

---

#### ✅ CORRECT: TBA Detection Logic
**Status:** Correct  
**File:** `cms/scripts/generate-gaps.js` lines 24-32  

Correctly handles both string "TBA" and array `['TBA']` or empty arrays.

---

### 4.4 GitHub Actions Workflow (`.github/workflows/validate-content.yml`)

#### ⚠️ MEDIUM: Stats Generation in CI Creates Dirty State
**Severity:** Medium  
**File:** `.github/workflows/validate-content.yml` lines 43-52  
**Issue:** CI runs `generate-stats` which modifies files, then fails if files are modified.

**Evidence:**
```yaml
- name: Generate statistics
  run: npm run content:stats

- name: Check for uncommitted changes
  run: |
    if [[ -n $(git status --porcelain) ]]; then
      echo "⚠️  Metadata was auto-updated. Please commit these changes:"
      git diff
      exit 1
    fi
```

**Impact:** If user forgets to run stats locally, CI will fail and ask them to commit changes. This is correct behavior but could be confusing.

**Recommended Fix:** Add to documentation:
```markdown
## Pre-commit Checklist

Before pushing:
1. Run `npm run content:validate`
2. Run `npm run content:stats`
3. Commit any metadata changes
4. Push
```

Or auto-commit in CI (not recommended for transparency).

---

#### ⚠️ LOW: No Link Checking in CI
**Severity:** Low  
**File:** `.github/workflows/validate-content.yml`  
**Issue:** Workflow doesn't run `content:check-links` script.

**Impact:** Broken links won't be caught by CI.

**Recommended Fix:**
```yaml
- name: Check external links
  run: npm run content:check-links
  continue-on-error: true  # Don't fail build on broken links
```

---

#### ✅ CORRECT: Path Filtering
**Status:** Correct  
**File:** `.github/workflows/validate-content.yml` lines 4-13  

Correctly triggers only on changes to JSON files in `website/data/` or schemas.

---

#### ✅ CORRECT: Validation Before Deploy
**Status:** Correct  
**File:** `.github/workflows/deploy.yml` lines 40-41  

Deploy workflow runs validation before deploying to Vercel.

---

## 5. Frontend Risk Findings

### 5.1 TBA Handler (`website/assets/js/tba-handler.js`)

#### ⚠️ MEDIUM: Assumes TBA Fields Exist
**Severity:** Medium  
**File:** `website/assets/js/tba-handler.js` lines 67-84  
**Issue:** `countTBAFields` function assumes specific fields exist on collaboration object.

**Evidence:**
```javascript
const fields = [
  'firstInteraction',
  'yearsActive',
  'relationshipType',
  'collaborationTypes',
  'notableCollaborations'
];

fields.forEach(field => {
  if (isTBA(collaboration[field])) {  // Assumes field exists
    count++;
  }
});
```

**Impact:** If schema changes and field is removed, function won't error but will silently skip it.

**Recommended Fix:** Add field existence check:
```javascript
fields.forEach(field => {
  if (collaboration.hasOwnProperty(field) && isTBA(collaboration[field])) {
    count++;
  }
});
```

---

#### ⚠️ LOW: XSS Protection Relies on Browser
**Severity:** Low  
**File:** `website/assets/js/tba-handler.js` lines 58-62  
**Issue:** XSS protection uses `textContent` which is correct, but could be bypassed if code is modified.

**Evidence:**
```javascript
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;  // Safe
  return div.innerHTML;
}
```

**Impact:** Low risk since this is correct implementation, but future contributor might not understand why.

**Recommended Fix:** Add comment:
```javascript
/**
 * Escape HTML to prevent XSS
 * Uses textContent to ensure browser escapes all special characters
 * DO NOT use innerHTML here - it would allow script injection
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
```

---

#### ✅ CORRECT: TBA Detection Matches Backend
**Status:** Correct  
**File:** `website/assets/js/tba-handler.js` lines 13-21  

Frontend `isTBA()` function matches backend logic in `generate-gaps.js`.

---

### 5.2 Data Loader Expectations

#### ⚠️ MEDIUM: No Runtime Validation
**Severity:** Medium  
**Issue:** Frontend assumes JSON structure is valid but has no runtime checks.

**Impact:** If invalid data reaches production, frontend could crash or display incorrectly.

**Recommended Fix:** Add basic runtime validation:
```javascript
// In data-loader.js after fetching JSON:
function validateTimelineData(data) {
  if (!data.events || !Array.isArray(data.events)) {
    console.error('Invalid timeline data: missing events array');
    return false;
  }
  if (!data.categories || typeof data.categories !== 'object') {
    console.error('Invalid timeline data: missing categories object');
    return false;
  }
  return true;
}
```

---

## 6. Edge Case & Future Contributor Analysis

### 6.1 Confusing Patterns

#### 🔧 Documentation: Schema vs Data Structure Terminology
**Issue:** Schema uses `categories` but contributors might expect `eventCategories` based on semantic meaning.

**Risk:** Future contributor might "fix" the data structure to match their mental model.

**Recommended Fix:** Add to schema documentation:
```json
{
  "$comment": "IMPORTANT: 'categories' is an object mapping category IDs to metadata, NOT an array of event categories. Do not rename to 'eventCategories'."
}
```

---

#### 🔧 Documentation: TBA vs Unknown vs Empty String
**Issue:** Three different ways to represent missing data:
- `"TBA"` (explicit placeholder)
- `"Unknown"` (legacy)
- `""` (empty string)

**Risk:** Contributor might consolidate these without understanding the distinction.

**Recommended Fix:** Document in `CONTENT_EDITING_GUIDE.md`:
```markdown
## Missing Data Conventions

- **"TBA"** - Information will be added later (working ledger)
- **"Unknown"** - Information is genuinely unknown/lost (legacy events)
- **Empty string** - Treated as TBA by gap analysis
- **Empty array `[]`** - No items (different from `["TBA"]`)
```

---

### 6.2 Schema-Docs Drift Risks

#### 🔧 Warning: Optional Fields Not in CLI
**Issue:** Fields like `featured`, `location`, `seriesType` exist in data but aren't in CLI prompts.

**Risk:** Contributor might think these fields are deprecated and remove them.

**Recommended Fix:** Add to CLI help text:
```javascript
console.log('\n📝 Add New Timeline Event');
console.log('Note: Additional optional fields (featured, location, seriesType) can be added by editing JSON directly.\n');
```

---

#### 🔧 Warning: Importance Enum Evolution
**Issue:** Two sets of importance values suggest system is evolving.

**Risk:** Contributor might "clean up" by removing old values, breaking existing events.

**Recommended Fix:** Add migration guide:
```markdown
## Importance Value Migration

**Current values:** `core`, `supporting`, `optional`  
**Legacy values:** `critical`, `major`, `standard` (kept for backward compatibility)

When editing existing events, you may update legacy values:
- `critical` → `core`
- `major` → `core`
- `standard` → `supporting`

Do NOT remove legacy values from schema until all events are migrated.
```

---

## 7. Top 5 Risks (Ranked)

### 🔴 #1: CLI Crashes on First Use (CRITICAL)
**File:** `cms/cli/commands/add-event.js:36`  
**Issue:** References non-existent `timeline.eventCategories`  
**Impact:** CLI completely broken, unusable  
**Fix Priority:** IMMEDIATE  
**Estimated Fix Time:** 5 minutes

---

### 🔴 #2: CLI Writes Invalid Data (HIGH)
**Files:** `cms/cli/commands/add-event.js:165`, `add-collab.js:176`  
**Issue:** No validation before writing to file  
**Impact:** Bypass all schema validation, corrupt data  
**Fix Priority:** IMMEDIATE  
**Estimated Fix Time:** 15 minutes

---

### 🔴 #3: Stats Script Creates Invalid Metadata (HIGH)
**File:** `cms/scripts/generate-stats.js:30-35`  
**Issue:** Adds `metadata` object to timeline.json that schema doesn't expect  
**Impact:** Schema drift, validation confusion  
**Fix Priority:** HIGH  
**Estimated Fix Time:** 10 minutes

---

### ⚠️ #4: Schema Missing Production Fields (MEDIUM)
**File:** `cms/schemas/timeline.schema.json`  
**Issue:** `featured`, `location`, `seriesType`, `seriesPage` not documented  
**Impact:** Incomplete documentation, contributor confusion  
**Fix Priority:** MEDIUM  
**Estimated Fix Time:** 10 minutes

---

### ⚠️ #5: Inconsistent TBA Handling (MEDIUM)
**Files:** Multiple  
**Issue:** TBA, Unknown, empty string all mean "missing data"  
**Impact:** Confusion, inconsistent gap reporting  
**Fix Priority:** MEDIUM  
**Estimated Fix Time:** 30 minutes (documentation + standardization)

---

## 8. Recommended Fixes (Prioritized)

### Priority 1: CRITICAL - Must Fix Before Use

#### Fix 1.1: CLI Category Reference
**File:** `cms/cli/commands/add-event.js`  
**Line:** 36  
**Change:**
```javascript
// BEFORE:
const categories = timeline.eventCategories.map(c => ({ 
  name: `${c.label} ${c.icon}`, 
  value: c.id 
}));

// AFTER:
const categories = Object.entries(timeline.categories).map(([id, cat]) => ({
  name: `${cat.label} ${cat.icon}`,
  value: id
}));
```

---

#### Fix 1.2: Add CLI Output Validation
**Files:** `cms/cli/commands/add-event.js`, `add-collab.js`  
**Location:** Before `fs.writeFileSync()`  
**Add:**
```javascript
// Validate before writing
const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const schema = require('../../schemas/timeline.schema.json'); // or collaborations

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

const testData = JSON.parse(JSON.stringify(timeline)); // or data
testData.events.push(newEvent); // or communities.push(newCollab)

if (!validate(testData)) {
  console.error('\n❌ Generated data failed validation:');
  validate.errors.forEach(err => {
    console.error(`  - ${err.instancePath}: ${err.message}`);
  });
  console.error('\nData was NOT saved. Please report this as a bug.\n');
  process.exit(1);
}
```

---

### Priority 2: HIGH - Fix Before Production

#### Fix 2.1: Remove Timeline Metadata from Stats Script
**File:** `cms/scripts/generate-stats.js`  
**Action:** Remove `updateTimelineStats()` function entirely  
**Rationale:** Timeline doesn't have metadata object, event count can be derived from `events.length`

**Alternative:** Update timeline schema to allow optional metadata:
```json
{
  "properties": {
    "metadata": {
      "type": "object",
      "properties": {
        "totalEvents": { "type": "integer" },
        "lastUpdated": { "type": "string", "format": "date" }
      }
    }
  }
}
```

---

#### Fix 2.2: Add Schema Error Handling
**File:** `cms/scripts/validate.js`  
**Function:** `loadSchema()`  
**Wrap in try-catch:** See Section 4.1 finding.

---

### Priority 3: MEDIUM - Improve Robustness

#### Fix 3.1: Add Missing Schema Fields
**File:** `cms/schemas/timeline.schema.json`  
**Add to event properties:**
```json
"featured": {
  "type": "boolean",
  "description": "Highlight this event on homepage"
},
"location": {
  "type": "string",
  "description": "Physical location for in-person events"
},
"seriesType": {
  "type": "string",
  "description": "Type of series (podcast, governance-sessions, spaces, collaborations)"
},
"seriesPage": {
  "type": "string",
  "description": "URL path to series landing page"
}
```

---

#### Fix 3.2: Standardize Category Enum
**File:** `cms/schemas/timeline.schema.json`  
**Line:** 97  
**Remove:** `"milestone"` (keep only `"milestones"`)

---

#### Fix 3.3: Document Importance Values
**File:** `cms/schemas/timeline.schema.json`  
**Line:** 99-102  
**Add description:**
```json
"importance": {
  "type": "string",
  "enum": ["critical", "major", "standard", "optional", "core", "supporting"],
  "description": "Event importance. Prefer: 'core' (major milestones), 'supporting' (significant), 'optional' (minor). Legacy values (critical, major, standard) maintained for backward compatibility."
}
```

---

#### Fix 3.4: Add TBA to Category Enum
**File:** `cms/schemas/collaborations.schema.json`  
**Line:** 79  
**Add:** `"TBA"` to enum

---

#### Fix 3.5: Remove URI Format from Evidence Links
**File:** `cms/schemas/collaborations.schema.json`  
**Line:** 119  
**Remove:** `"format": "uri"`

---

### Priority 4: LOW - Nice to Have

#### Fix 4.1: Dynamic File Discovery in Validation
**File:** `cms/scripts/validate.js`  
**Replace hardcoded list with:**
```javascript
const contentFiles = fs.readdirSync(CONTENT_DIR)
  .filter(f => f.endsWith('.json'))
  .map(file => ({
    file,
    schema: file.replace('.json', '')
  }));
```

---

#### Fix 4.2: Add Link Checking to CI
**File:** `.github/workflows/validate-content.yml`  
**Add step:**
```yaml
- name: Check external links
  run: npm run content:check-links
  continue-on-error: true
```

---

#### Fix 4.3: Add CLI Prompts for Optional Fields
**File:** `cms/cli/commands/add-event.js`  
**Add prompts for:** `featured`, `location`, `seriesType`, `seriesPage`

---

## 9. Optional Nice-to-Have Improvements (Non-Blocking)

### 9.1 Enhanced CLI Features

#### Improvement: Preview Before Save
Add confirmation step showing generated JSON before writing:
```javascript
console.log('\n📋 Preview of event to be added:\n');
console.log(JSON.stringify(newEvent, null, 2));

const { confirmed } = await inquirer.prompt([{
  type: 'confirm',
  name: 'confirmed',
  message: 'Add this event to timeline?',
  default: true
}]);

if (!confirmed) {
  console.log('❌ Cancelled');
  process.exit(0);
}
```

---

#### Improvement: Edit Existing Events
Add CLI command to edit existing events by ID:
```bash
npm run content:edit-event <event-id>
```

---

### 9.2 Enhanced Validation

#### Improvement: Validate Date Chronology
Check that event dates are chronologically consistent with year field:
```javascript
// In validate.js
const eventYear = parseInt(event.year.split('-')[0]);
const dateYear = new Date(event.date).getFullYear();
if (eventYear !== dateYear) {
  warnings.push(`Event ${event.id}: year ${event.year} doesn't match date ${event.date}`);
}
```

---

#### Improvement: Validate Era References
Check that event `era` field references valid era ID:
```javascript
const validEras = timeline.eras.map(e => e.id);
timeline.events.forEach(event => {
  if (!validEras.includes(event.era)) {
    errors.push(`Event ${event.id}: invalid era "${event.era}"`);
  }
});
```

---

### 9.3 Documentation Improvements

#### Improvement: Schema Documentation Generator
Auto-generate markdown documentation from schemas:
```bash
npm run docs:generate-schema-docs
```

Output: `docs/SCHEMA_REFERENCE.md` with all fields, types, and descriptions.

---

#### Improvement: Interactive Schema Explorer
Web-based tool to browse schema structure and see examples.

---

### 9.4 Developer Experience

#### Improvement: Pre-commit Hook
Auto-run validation and stats before commit:
```bash
# .git/hooks/pre-commit
#!/bin/bash
npm run content:validate || exit 1
npm run content:stats
git add website/data/*.json
```

---

#### Improvement: VS Code Schema Integration
Add `.vscode/settings.json`:
```json
{
  "json.schemas": [
    {
      "fileMatch": ["website/data/timeline.json"],
      "url": "./cms/schemas/timeline.schema.json"
    },
    {
      "fileMatch": ["website/data/collaborations.json"],
      "url": "./cms/schemas/collaborations.schema.json"
    }
  ]
}
```

Provides autocomplete and inline validation in VS Code.

---

## 10. Summary & Next Steps

### Audit Conclusion

The CMS infrastructure has **solid architectural foundations** but contains **critical implementation gaps** that prevent immediate use. The schema-data mismatches and lack of CLI validation create significant risk of data corruption.

### Immediate Actions Required

1. **Fix CLI category reference** (5 min) - BLOCKS ALL CLI USAGE
2. **Add CLI output validation** (15 min) - PREVENTS DATA CORRUPTION
3. **Fix stats script metadata handling** (10 min) - PREVENTS SCHEMA DRIFT

**Total time to production-ready:** ~30 minutes of focused fixes.

### Recommended Workflow

```bash
# 1. Apply Priority 1 fixes
# 2. Test CLI tools
npm run content:add-event  # Should work without crashing

# 3. Apply Priority 2 fixes
# 4. Run full validation
npm run content:validate  # Should pass

# 5. Apply Priority 3 fixes (documentation)
# 6. Update CONTENT_EDITING_GUIDE.md with TBA conventions

# 7. Test full workflow
npm run content:add-event
npm run content:validate
npm run content:stats
git status  # Check for metadata changes
```

### Long-term Recommendations

1. **Create schema test suite** - Validate that schemas match actual data structure
2. **Add integration tests** - Test CLI → validation → stats pipeline
3. **Document migration path** - How to evolve schemas without breaking data
4. **Consider schema versioning** - Track schema changes over time

---

**End of Audit Report**
