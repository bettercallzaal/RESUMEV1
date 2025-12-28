# Collaborations Ledger - V1 Ingestion Pass

## What Was Created

### 1. `website/data/collaborations.json`
A comprehensive data file containing **63 community entries** with structured metadata:
- Unique IDs (kebab-case)
- Categories (DAO, NFT, Music, Media, Vendor, Protocol, Event, Artist Collective)
- Relationship types (member, partner, collaborator, vendor, supporter, collector, organizer, platform-user)
- ZABAL connection types (input, alignment, output, legacy, adjacent)
- Collaboration details, evidence links, and notes

### 2. `COLLABORATIONS_QUESTIONNAIRE.md`
A structured questionnaire organized into 9 sections:
1. DAO & Governance Communities (12 communities)
2. Music & Artist Communities (8 communities)
3. NFT Communities (18 communities)
4. Media & Education (3 communities)
5. Events & Festivals (2 communities)
6. Protocols & Infrastructure (3 communities)
7. Vendors & Service Providers (3 communities)
8. Unclear Categories (8 communities needing clarification)
9. Festival Performers & Collaborators (5 placeholder groups)

---

## Current State: V1 Ingestion Pass

### What This Means
- **All communities are represented** in the data structure
- **Most fields are marked "Unknown"** - this is intentional
- **No facts have been invented** - placeholders await user input
- **No timeline bloat** - communities stored separately, referenced as needed

### What's Next
1. **User fills out questionnaire** (asynchronously, at their own pace)
2. **Data gets integrated** into `collaborations.json`
3. **Timeline events reference collaborations** via IDs (not duplicate data)
4. **ZABAL remains the organizing lens** - collaborations show ecosystem context

---

## Design Philosophy

### Why Separate `collaborations.json` from `timeline.json`?

**Problem:** 63+ communities × multiple interactions = timeline bloat

**Solution:** Relational data model
```
timeline.json (events) → references → collaborations.json (communities)
```

**Benefits:**
- Timeline stays focused on key milestones
- Community relationships documented comprehensively
- No duplication of community metadata
- Scalable as ecosystem grows

### Example Usage

**Timeline Event:**
```json
{
  "id": "zao-chella-2024",
  "title": "ZAO-CHELLA Music Festival",
  "collaborators": [
    "ear-candi",
    "ohnahji",
    "metanin",
    "digi-jointz"
  ]
}
```

**Collaborations Ledger:**
```json
{
  "id": "ear-candi",
  "name": "Ear Candi",
  "category": ["Music"],
  "relationshipType": ["collaborator"],
  "zabalConnection": "output",
  "notableCollaborations": ["ZAO-CHELLA 2024", "WaveWarZ battles"]
}
```

---

## Data Integrity Rules

### ✅ What Was Done
- Every community listed is included
- Duplicates normalized (e.g., "OP Fractal" = "Optimism Fractal")
- Unknown information explicitly marked "Unknown"
- Categories inferred only when obvious (e.g., "Hats Protocol" = Protocol)
- Relationship types left as "Unknown" unless stated

### ❌ What Was NOT Done
- No dates invented
- No collaboration depth assumed
- No communities collapsed into summaries
- No timeline.json modifications yet

---

## Questionnaire Structure

### Why 9 Sections?
Organized by **community type** for easier batch completion:
- User can answer all DAO questions together
- Similar communities grouped for pattern recognition
- Unclear categories separated for focused clarification

### Question Format (Consistent Across All)
1. **When did you first collaborate or engage?** (temporal context)
2. **What did you actually do together?** (collaboration type)
3. **How would you describe the relationship?** (relationship depth)
4. **How does this connect to ZABAL?** (strategic alignment)
5. **Any proof or links worth attaching?** (evidence)

### Special Sections
- **Section 8:** Communities needing basic clarification (what is it?)
- **Section 9:** Aggregate groups needing individual breakdowns (performers, artists, vendors)

---

## Next Steps for User

### Immediate (Optional)
- Review `collaborations.json` structure
- Verify community names are correct
- Flag any duplicates or missing communities

### Asynchronous (Fill Out Over Time)
- Complete questionnaire section by section
- Focus on communities with most ZABAL relevance first
- Provide evidence links where available
- Mark uncertain info as "Unknown" or "Approximate"

### After Questionnaire Completion
- Data will be integrated into `collaborations.json`
- Timeline events can reference collaborations by ID
- Collaborations page can be built (optional future feature)
- Ecosystem map can be visualized (optional future feature)

---

## Technical Implementation Notes

### JSON Schema
```json
{
  "id": "kebab-case-unique-id",
  "name": "Display Name",
  "category": ["Type1", "Type2"],
  "relationshipType": ["type1", "type2"],
  "collaborationTypes": ["governance", "events", "NFTs"],
  "firstInteraction": "2023" | "Unknown",
  "yearsActive": "2023-2024" | "Unknown",
  "zabalConnection": "input|alignment|output|legacy|adjacent",
  "notableCollaborations": ["Event 1", "Project 2"],
  "evidenceLinks": [{"label": "...", "url": "..."}],
  "notes": "Additional context"
}
```

### Metadata Tracking
- Total communities: 63
- Categories: 8 types
- Relationship types: 8 types
- ZABAL connection types: 5 types

### Future Enhancements (Not V1)
- Collaboration timeline visualization
- Community network graph
- ZABAL ecosystem map
- Collaboration statistics dashboard

---

## Success Criteria

### This V1 Pass Is Successful If:
- ✅ Every community is represented
- ✅ Missing info is explicit (not guessed)
- ✅ User can answer questions asynchronously
- ✅ No timeline bloat occurs
- ✅ ZABAL remains the organizing lens

### This V1 Pass Is NOT:
- ❌ A complete dataset (intentionally incomplete)
- ❌ A timeline rewrite (separate concern)
- ❌ A storytelling exercise (data scaffolding only)
- ❌ A final product (foundation for iteration)

---

## File Locations

```
/Users/zaalpanthaki/Documents/Zaalresumewebsite/
├── website/data/collaborations.json          # Data file (63 communities)
├── COLLABORATIONS_QUESTIONNAIRE.md           # Questions for user
└── COLLABORATIONS_README.md                  # This file
```

---

## Questions for User (If Needed)

1. **Are there any communities missing from the list?**
2. **Are there any duplicate entries that should be merged?**
3. **Should any communities be removed (not actually collaborations)?**
4. **Which section of the questionnaire would you like to start with?**
5. **Do you want to fill this out all at once or section by section over time?**

---

**Status:** V1 ingestion complete. Awaiting user input via questionnaire.

**Next Action:** User reviews and begins filling out `COLLABORATIONS_QUESTIONNAIRE.md`
