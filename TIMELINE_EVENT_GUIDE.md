# Timeline Event Authoring Guide

**For:** Daily content authoring  
**CMS Status:** Production-ready  
**Last Updated:** December 29, 2025

---

## Phase 1: The Mental Model

### What Is a Timeline Event?

A timeline event is **a discrete moment when something changed**.

It represents:
- A decision made
- An outcome achieved
- A milestone reached
- A launch completed
- A relationship formed

It does NOT represent:
- Ongoing work ("building a platform")
- Future intentions ("planning to launch")
- Status updates ("still working on X")
- Process descriptions ("how we do governance")

### Events vs Other Content Types

**Timeline Event:**
- "ZAO-CHELLA produced in Miami" (March 2023)
- "WaveWarZ launched on Solana" (specific date)
- "Joined Jackson Laboratory as Building Automation Engineer" (2024)

**Project (not a timeline event):**
- "The ZAO ecosystem" (ongoing, no single moment)
- "ZABAL development" (continuous work)

**Collaboration (not a timeline event):**
- "Optimism Fractal" (relationship, not moment)
- "Base Protocol" (platform used, not event)

**Ongoing Initiative (not a timeline event):**
- "Weekly governance sessions" (recurring, not discrete)
- "Daily newsletter" (continuous practice)

### When to Add a Timeline Event

**Add an event when:**
- Something launched
- A decision was finalized
- An outcome occurred
- A role started or ended
- A milestone was reached
- A significant collaboration began

**Do NOT add an event when:**
- Work is still in progress
- Nothing tangible changed
- You're describing a process
- It's a minor update to existing work
- It duplicates an existing event

### The Core Principle

**One event = one meaningful moment in time.**

If you can't point to a specific date when something changed, it's not ready to be an event yet.

---

## Phase 2: Event Anatomy (Field-by-Field)

### Required Fields

#### `title`
**Purpose:** The headline. What happened?

**How detailed:** 5-10 words maximum. Specific, not generic.

**Good:**
- "ZAO-CHELLA Music Festival (Miami)"
- "WaveWarZ Solana Launch"
- "Joined Jackson Laboratory"

**Bad:**
- "Community Building" (too vague)
- "The ZAO Ecosystem Continues to Grow" (not a moment)
- "Working on ZABAL" (ongoing, not discrete)

**Common mistakes:**
- Using present tense ("Building X" instead of "Built X")
- Being too generic ("Event" instead of "ZAO-CHELLA")
- Including dates in title (date field handles this)

---

#### `date`
**Purpose:** When it happened. Format: `YYYY-MM-DD`

**How detailed:** As precise as possible.

**Rules:**
- Use exact date if known
- Use month start (`2023-03-01`) if only month known
- Use year start (`2023-01-01`) if only year known
- Never guess - use earliest possible date if uncertain

**Good:**
- `2023-03-15` (exact date of ZAO-CHELLA)
- `2024-01-01` (started job in 2024, exact date unknown)

**Bad:**
- `2023-03-00` (invalid format)
- `2023-Q1` (not a date)
- Guessing `2023-03-14` when you only know March 2023

**Impact:** Events sort by this field. Wrong dates break chronology.

---

#### `category`
**Purpose:** What type of event is this?

**Options:**
- `governance` - Fractal governance, Respect Games, democratic coordination
- `tech` - Smart contracts, platforms, technical launches
- `productions` - Events, festivals, IRL activations
- `community` - Spaces, collaborations, community building
- `career` - Jobs, education, professional milestones
- `learning` - Certifications, training, courses
- `milestones` - Personal achievements (Eagle Scout, etc.)

**How to choose:**
1. What was the primary nature of the event?
2. If multiple apply, pick the most significant aspect
3. When in doubt, ask: "What would someone filter for to find this?"

**Good:**
- ZAO-CHELLA → `productions` (it's a festival)
- WaveWarZ launch → `tech` (it's a platform)
- Weekly governance start → `governance` (it's coordination)
- Joined Jackson Lab → `career` (it's employment)

**Bad:**
- ZAO-CHELLA → `community` (yes, but primarily a production)
- Eagle Scout → `career` (no, it's a personal milestone)

**Common mistakes:**
- Overthinking it - pick the obvious category
- Using `community` for everything ZAO-related
- Confusing `tech` (building) with `learning` (education)

---

#### `importance`
**Purpose:** How significant was this event?

**Options:**
- `core` - Major milestone, turning point, or launch
- `supporting` - Important but not transformative
- `optional` - Context or minor milestone

**How to choose:**
- `core`: Would the timeline make sense without this? If no → core
- `supporting`: Does this add important context? If yes → supporting
- `optional`: Is this nice-to-know but not essential? If yes → optional

**Good:**
- ZAO-CHELLA (750 attendees, $5K revenue) → `core`
- First $ZAO Respect token distribution → `core`
- Joined specific Discord community → `supporting`
- Attended a conference → `optional`

**Bad:**
- Everything marked `core` (dilutes meaning)
- Major launches marked `optional` (undersells impact)

**Impact:** Affects visual prominence and filtering.

---

#### `summary`
**Purpose:** One-sentence description for event cards.

**How detailed:** 15-25 words. Outcome-focused.

**Good:**
- "750 attendees, 15+ musicians, $5K revenue. First large-scale IRL activation of ZAO governance model."
- "Solana-based music prediction market. Real-time battles, on-chain settlement, 1.5% fee structure."

**Bad:**
- "A music festival." (too vague)
- "ZAO-CHELLA was an amazing event where we brought together the community and had great performances and everyone had fun and it was successful." (too long, too vague)
- "Planning to do more events like this." (future intention, not outcome)

**Common mistakes:**
- Writing marketing copy instead of facts
- Including too much detail (save for `fullDescription`)
- Using passive voice ("was held" instead of "produced")

---

#### `fullDescription`
**Purpose:** The archival record. Why did this matter?

**How detailed:** 2-4 paragraphs. Context + outcome + significance.

**Structure:**
1. **What happened** (facts, outcomes, metrics)
2. **Why it mattered** (significance, learning, impact)
3. **Context** (optional - what led to this, what came after)

**Good example:**
```
ZAO-CHELLA brought 750 attendees to Miami for a two-day music festival 
produced entirely through community governance. 15+ musicians performed, 
25+ vendors participated, and the event generated $5,000 in revenue with 
a 65% profit margin.

The festival demonstrated that fractal governance could coordinate 
large-scale IRL events. Every decision—from lineup to logistics—was made 
through weekly Respect Game sessions. This proved the model could scale 
beyond digital coordination.

ZAO-CHELLA established the template for ZAO-PALOOZA (2024) and validated 
the community-first production model that would inform ZABAL's design.
```

**Bad example:**
```
ZAO-CHELLA was a music festival. It was really great and everyone loved 
it. We're planning to do more events like this in the future. The 
community is growing and we're excited about what's next.
```

**Common mistakes:**
- Vague language ("great," "amazing," "successful")
- Future intentions instead of past outcomes
- No metrics or specifics
- Marketing tone instead of archival tone
- Forgetting to explain *why* it mattered

---

### Optional Fields

#### `location`
**Purpose:** Where it happened (for IRL events).

**How detailed:** City, State or City, Country.

**Good:**
- "Miami, FL"
- "New York, NY"
- "Rochester, NY"

**Bad:**
- "144 NW 23rd St, Wynwood, Miami, FL 33127" (too specific)
- "The venue in Miami" (too vague)
- "Online" (not a location - omit field)

**When to use:** Only for physical events. Omit for digital launches.

---

#### `featured`
**Purpose:** Highlight this event on homepage or special views.

**How to use:** Set to `true` for 5-10 most significant events only.

**Good candidates:**
- ZAO-CHELLA (major production)
- WaveWarZ launch (major platform)
- First governance session (foundational)

**Bad candidates:**
- Every event (defeats the purpose)
- Minor milestones
- Supporting context events

**Rule:** If more than 20% of events are featured, you're overusing it.

---

#### `seriesType` / `seriesPage`
**Purpose:** Group related events into a series.

**When to use:**
- Multiple events that share a theme
- Recurring initiatives with discrete milestones
- Multi-phase projects with clear stages

**Example:**
```json
{
  "seriesType": "podcast",
  "seriesPage": "/timeline/series/lets-talk-about-web3"
}
```

**When NOT to use:**
- One-off events
- Unrelated events in same category
- Ongoing work without discrete milestones

---

## Phase 3: Exact Step-by-Step Workflow

### Adding an Event via CLI

```bash
npm run content:add-event
```

### Prompt-by-Prompt Guide

**1. Event title:**
- Think: "What happened?" in 5-10 words
- Use past tense or noun form
- Be specific, not generic
- Example: "ZAO-CHELLA Music Festival (Miami)"

**2. Event ID:**
- Auto-generated from title
- Usually correct - just press Enter
- Only change if duplicate ID exists

**3. Era selection:**
- Read the era descriptions
- Pick the one that matches the timeframe
- When in doubt: match the year to era years

**4. Year (YYYY):**
- Four digits only
- Example: `2023`

**5. Date (YYYY-MM-DD):**
- Be as precise as possible
- Use `YYYY-01-01` if only year known
- Use `YYYY-MM-01` if only month known
- Never guess

**6. Category:**
- Read the options
- Pick the primary nature of the event
- Don't overthink it

**7. Importance level:**
- `core` - Major milestone or launch
- `supporting` - Important context
- `optional` - Nice-to-know
- Default to `supporting` if unsure

**8. Summary:**
- One sentence, 15-25 words
- Focus on outcome, not process
- Include key metrics if relevant

**9. Full description:**
- Opens your editor
- Write 2-4 paragraphs
- Structure: What happened → Why it mattered → Context
- Save and close editor when done

**10. Key highlights:**
- 3-5 bullet points
- Specific outcomes or features
- Press Enter on empty line when done

**11. Series information:**
- Usually answer "no"
- Only use for multi-event series

### Post-Add Workflow (REQUIRED)

```bash
# 1. Validate the event
npm run content:validate

# 2. Update metadata
npm run content:stats

# 3. Commit
git add -A
git commit -m "Add timeline event: ZAO-CHELLA Music Festival"
git push origin master
```

### Why Each Step Matters

**Validation:** Catches schema errors before they break the site.

**Stats:** Updates event count and last-updated date. Without this, metadata is stale.

**Commit:** Saves your work and triggers deployment.

**Never skip these steps.** Invalid content breaks the site. Stale metadata confuses readers.

---

## Phase 4: Event Quality Rules

### Hard Rules

**1. One Event = One Moment**
- Each event must represent a discrete point in time
- If you can't identify when it happened, it's not ready

**2. Outcomes Over Intentions**
- "Launched WaveWarZ" ✓
- "Planning to launch WaveWarZ" ✗

**3. No Status Updates**
- "ZAO-CHELLA produced" ✓
- "ZAO-CHELLA planning continues" ✗

**4. No Micro-Events**
- "First governance session" ✓
- "Tweeted about governance" ✗

**5. Descriptions Explain Why**
- Don't just say what happened
- Explain why it mattered
- Include what changed as a result

### Events That Should Be Merged

**Bad (3 separate events):**
- "Started planning ZAO-CHELLA"
- "Announced ZAO-CHELLA lineup"
- "ZAO-CHELLA ticket sales open"

**Good (1 event):**
- "ZAO-CHELLA Music Festival (Miami)" with description covering planning, execution, outcome

**Rule:** If events are phases of the same initiative, merge them into one event at the completion date.

### Events That Should Be Split

**Bad (1 event):**
- "The ZAO Ecosystem" covering 2022-2025

**Good (multiple events):**
- "The ZAO Founded" (2022)
- "First Fractal Governance Session" (2023)
- "ZAO-CHELLA Produced" (2023)
- "Weekly Governance Reaches 77 Weeks" (2024)

**Rule:** If an "event" spans multiple years or has multiple discrete outcomes, split it.

### Events That Belong Elsewhere

**Not timeline events:**
- "Optimism Fractal" → Add to collaborations.json
- "The ZAO platform" → Add to projects.json
- "Weekly governance process" → Mentioned in multiple events, not its own event

**Rule:** Relationships go in collaborations. Ongoing work goes in projects. Events are moments.

---

## Phase 5: Backfilling Historical Events

### Using Approximate Dates

**When you only know the year:**
```json
{
  "date": "2023-01-01",
  "fullDescription": "In 2023, the first fractal governance session..."
}
```

**When you only know the month:**
```json
{
  "date": "2023-03-01",
  "fullDescription": "In March 2023, ZAO-CHELLA brought 750 attendees..."
}
```

**In the description:**
- Be explicit: "In March 2023..." or "In 2023..."
- Don't pretend you know the exact date
- Use language that acknowledges uncertainty

### Avoiding Retroactive Bias

**Bad (written in 2025 about 2023):**
```
ZAO-CHELLA was the first step in what would become the ZABAL ecosystem. 
This event laid the groundwork for everything that followed and proved 
the model that would eventually scale to 50+ communities.
```

**Good:**
```
ZAO-CHELLA brought 750 attendees to Miami for a community-governed music 
festival. The event demonstrated that fractal governance could coordinate 
large-scale IRL productions. This was the first test of the model at 
festival scale.
```

**Rule:** Write from the perspective of what was known *at the time*, not what you know now.

### Marking Uncertainty

**For dates:**
- Use `YYYY-01-01` for year-only precision
- State uncertainty in description: "In early 2023..."

**For details:**
- Use "approximately" or "estimated"
- Example: "Approximately 750 attendees..."
- Don't use "TBA" in timeline events (that's for collaborations)

**For missing information:**
- Omit optional fields rather than guessing
- Example: If you don't know location, leave it blank
- Don't write "Location unknown" in the field

---

## Phase 6: Common Failure Modes

### 1. Wrong Category

**Symptom:** Event doesn't appear in expected filter.

**Example:** ZAO-CHELLA marked as `community` instead of `productions`.

**Fix:** Think about primary nature. A festival is a production, even if it builds community.

### 2. Overusing `featured`

**Symptom:** Homepage cluttered with too many featured events.

**Rule:** Only 5-10 events should be featured. If you're featuring everything, you're featuring nothing.

**Fix:** Reserve `featured` for truly transformative moments.

### 3. Vague Descriptions

**Symptom:** Reader finishes description and still doesn't know what happened.

**Example:** "This was a great event that brought the community together."

**Fix:** Add specifics. How many people? What was produced? What changed?

### 4. Timeline Spam

**Symptom:** 20 events added in one day, all minor updates.

**Example:**
- "Tweeted about ZAO"
- "Updated Discord"
- "Posted newsletter"
- "Replied to community member"

**Fix:** Ask "Would future readers care?" If no, don't add it.

### 5. Forgetting Stats Update

**Symptom:** Event count shows 47 but you added 3 events.

**Fix:** Always run `npm run content:stats` after adding events.

### 6. Future Intentions

**Symptom:** Event describes plans, not outcomes.

**Example:** "Planning to launch ZABAL in 2026"

**Fix:** Wait until it launches. Add the event when the outcome occurs.

### 7. Process Descriptions

**Symptom:** Event describes how something works, not when it happened.

**Example:** "Weekly governance sessions use fractal consensus..."

**Fix:** This belongs in project documentation, not timeline. Timeline events are moments, not processes.

---

## Phase 7: Decision Checklist

### Before Adding an Event, Ask:

**1. Did something change?**
- If yes → might be an event
- If no → not an event

**2. Did a decision get made?**
- If yes → might be an event
- If "we're still deciding" → not ready yet

**3. Did an outcome occur?**
- If yes → might be an event
- If "we're working on it" → not ready yet

**4. Would future readers care?**
- If yes → probably an event
- If "only I care" → probably not an event

**5. Can I point to a specific date?**
- If yes → can be an event
- If "sometime in 2023" → wait for more precision or use approximate date

**6. Is this a moment or a process?**
- Moment → event
- Process → project or documentation

### If All Answers Are "Yes"

Add the event. Follow the workflow. Don't skip validation.

### If Any Answer Is "No"

**Don't add it yet.** Either:
- Wait for the outcome to occur
- Add it to projects.json instead
- Add it to collaborations.json instead
- Document it elsewhere (not timeline)

### When In Doubt

**Ask:** "If I were reading this timeline 5 years from now, would I want to know about this?"

- If yes → add it
- If no → skip it
- If maybe → wait a week and ask again

---

## Quick Reference Card

### Good Event Checklist
- [ ] Title is specific and past-tense
- [ ] Date is as precise as possible
- [ ] Category matches primary nature
- [ ] Importance reflects actual significance
- [ ] Summary is 15-25 words, outcome-focused
- [ ] Description explains why it mattered
- [ ] No future intentions or plans
- [ ] No vague language ("great," "amazing")
- [ ] Ran `npm run content:validate`
- [ ] Ran `npm run content:stats`
- [ ] Committed with clear message

### Red Flags (Don't Add)
- ❌ "Planning to..." or "Working on..."
- ❌ Can't identify specific date
- ❌ Describes ongoing process
- ❌ Minor update or status change
- ❌ Duplicates existing event
- ❌ Only you would care about this

### Daily Workflow
```bash
npm run content:add-event
# Answer prompts carefully
npm run content:validate
npm run content:stats
git add -A
git commit -m "Add timeline event: <title>"
git push origin master
```

---

**The timeline is a historical record, not a status feed. Every event should be worth remembering.**
