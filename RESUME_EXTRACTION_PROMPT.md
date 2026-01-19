# Resume Data Extraction Prompt

Use this prompt with an LLM that has access to your resume data to extract timeline events.

---

## PROMPT FOR LLM:

You have been provided with resume information. Your task is to extract **discrete timeline events** from this resume and format them according to the specification below.

### CRITICAL RULES:

1. **One Event = One Moment in Time**
   - Each event must represent a discrete point when something changed
   - Extract: job starts, graduations, certifications earned, projects launched, milestones reached
   - DO NOT extract: ongoing responsibilities, general skills, or processes

2. **Outcomes Over Processes**
   - "Joined Company X as Engineer" ✓
   - "Responsible for engineering tasks" ✗

3. **Date Precision**
   - Use exact dates if known: `YYYY-MM-DD`
   - If only month/year known: `YYYY-MM-01`
   - If only year known: `YYYY-01-01`
   - Never guess dates

---

## OUTPUT FORMAT:

For each event, provide a JSON object with the following structure:

```json
{
  "id": "kebab-case-event-id",
  "slug": "kebab-case-event-id",
  "era": "TBD",
  "year": "YYYY",
  "date": "YYYY-MM-DD",
  "title": "Event Title (5-10 words, specific, past tense)",
  "category": "career|learning|milestones|tech|productions|community|governance",
  "importance": "core|supporting|optional",
  "location": "City, State (optional, only for physical events)",
  "featured": false,
  "summary": "One sentence, 15-25 words, outcome-focused with key metrics if available.",
  "fullDescription": "2-4 paragraphs explaining: (1) What happened with facts/metrics, (2) Why it mattered, (3) Context/impact.",
  "highlights": [
    "Key achievement or responsibility 1",
    "Key achievement or responsibility 2",
    "Key achievement or responsibility 3"
  ],
  "relatedLinks": [],
  "media": [],
  "contributors": [],
  "mediaNeeded": false
}
```

---

## FIELD SPECIFICATIONS:

### Required Fields:

**id & slug**: Lowercase, hyphenated version of title (e.g., "joined-jackson-laboratory")

**era**: Leave as "TBD" - will be filled in later

**year**: Four-digit year as string (e.g., "2024")

**date**: ISO format YYYY-MM-DD. Use first day of month/year if exact date unknown.

**title**: 
- 5-10 words maximum
- Specific and concrete
- Past tense or noun form
- Examples: "Joined Jackson Laboratory as Building Automation Engineer", "Graduated from University of Rochester", "Eagle Scout Award Earned"

**category**: Choose ONE that best fits:
- `career` - Jobs, employment, professional roles
- `learning` - Certifications, courses, training programs
- `milestones` - Personal achievements (Eagle Scout, awards, recognitions)
- `tech` - Technical projects launched, platforms built
- `productions` - Events produced, festivals, IRL activations
- `community` - Community building, collaborations started
- `governance` - Governance initiatives, democratic coordination

**importance**: 
- `core` - Major milestone, career turning point, significant achievement
- `supporting` - Important but not transformative
- `optional` - Context or minor milestone

**summary**: 
- Exactly one sentence
- 15-25 words
- Focus on outcomes and metrics
- Example: "Building Automation Engineer role managing HVAC systems, energy optimization, and facility controls for research laboratory."

**fullDescription**: 
- 2-4 paragraphs
- Structure:
  1. What happened (facts, dates, specifics)
  2. Why it mattered (significance, impact, learning)
  3. Context (what led to this, what came after - optional)
- Use specific metrics and outcomes
- Avoid vague language ("great", "amazing")
- Write from perspective of what was known at the time

**highlights**: 
- Array of 3-5 strings
- Specific achievements, responsibilities, or outcomes
- Bullet-point style
- Example: "Managed building automation systems for 500,000 sq ft facility"

### Optional Fields:

**location**: Only for physical events. Format: "City, State" or "City, Country"

**featured**: Set to `true` only for 5-10 most significant life events. Default: `false`

**relatedLinks**: Leave as empty array `[]` unless you have specific URLs

**media**: Leave as empty array `[]`

**contributors**: Leave as empty array `[]`

**mediaNeeded**: Leave as `false`

---

## EXTRACTION GUIDELINES:

### Events to Extract:

✓ **Employment Start Dates**
- Title: "Joined [Company] as [Role]"
- Category: `career`
- Include: start date, role, company, location

✓ **Education Milestones**
- Graduations, degree completions
- Title: "Graduated from [School]" or "Bachelor's Degree in [Field]"
- Category: `learning`

✓ **Certifications & Training**
- Title: "[Certification Name] Certification Earned"
- Category: `learning`
- Include: issuing organization, date earned

✓ **Major Projects Launched**
- Title: "[Project Name] Launched" or "[Project Name] Completed"
- Category: `tech` or `productions`
- Only if there's a discrete launch/completion date

✓ **Awards & Recognitions**
- Title: "[Award Name] Earned" or "[Award Name] Awarded"
- Category: `milestones`
- Include: date received, issuing organization

✓ **Significant Collaborations Started**
- Title: "Joined [Organization/Community]"
- Category: `community` or `governance`
- Only if there's a specific start date

### Events NOT to Extract:

✗ Ongoing responsibilities ("Responsible for X")
✗ General skills ("Proficient in Python")
✗ Job duties without dates ("Managed team")
✗ Future plans ("Planning to launch")
✗ Process descriptions ("How I approach problems")

---

## EXAMPLE OUTPUT:

```json
[
  {
    "id": "joined-jackson-laboratory",
    "slug": "joined-jackson-laboratory",
    "era": "TBD",
    "year": "2024",
    "date": "2024-01-01",
    "title": "Joined Jackson Laboratory as Building Automation Engineer",
    "category": "career",
    "importance": "core",
    "location": "Bar Harbor, ME",
    "featured": true,
    "summary": "Building Automation Engineer managing HVAC systems, energy optimization, and facility controls for world-renowned research laboratory.",
    "fullDescription": "Joined The Jackson Laboratory in Bar Harbor, Maine as a Building Automation Engineer in 2024. Responsible for managing building automation systems across the research campus, including HVAC controls, energy management, and facility monitoring systems.\n\nThis role represents a significant step in building automation and controls engineering, working with cutting-edge laboratory facilities that require precise environmental controls for genetic research. The position combines technical expertise in control systems with the mission-critical nature of supporting biomedical research.\n\nThe role builds on previous experience in engineering and technical systems, applying automation and controls knowledge to a world-class research environment.",
    "highlights": [
      "Manage building automation systems for research laboratory campus",
      "Optimize HVAC and energy management systems",
      "Ensure precise environmental controls for genetic research facilities",
      "Support mission-critical laboratory operations"
    ],
    "relatedLinks": [],
    "media": [],
    "contributors": [],
    "mediaNeeded": false
  },
  {
    "id": "eagle-scout-award",
    "slug": "eagle-scout-award",
    "era": "TBD",
    "year": "2018",
    "date": "2018-06-01",
    "title": "Eagle Scout Award Earned",
    "category": "milestones",
    "importance": "core",
    "featured": false,
    "summary": "Achieved Eagle Scout rank, the highest achievement in Boy Scouts, requiring leadership project and extensive community service.",
    "fullDescription": "Earned the Eagle Scout Award in June 2018, the highest rank achievable in the Boy Scouts of America. This achievement required completion of a significant leadership service project, earning 21+ merit badges, and demonstrating leadership and citizenship.\n\nThe Eagle Scout rank is earned by only 4% of all Scouts and represents years of dedication to leadership development, outdoor skills, and community service. The award demonstrates commitment to personal growth and service to others.\n\nThis milestone established a foundation for leadership and project management skills that would inform future work in community building and collaborative projects.",
    "highlights": [
      "Highest rank in Boy Scouts of America (earned by only 4% of Scouts)",
      "Completed major community service leadership project",
      "Earned 21+ merit badges across diverse skill areas",
      "Demonstrated leadership and citizenship over multiple years"
    ],
    "relatedLinks": [],
    "media": [],
    "contributors": [],
    "mediaNeeded": false
  }
]
```

---

## YOUR TASK:

Extract ALL discrete timeline events from the resume data you have access to. Format each event according to the specification above. Return a valid JSON array containing all events.

**Remember:**
- Be specific with titles
- Use exact dates when available
- Focus on outcomes, not processes
- Include metrics and specifics in descriptions
- Only extract events with identifiable dates
- Leave `era` as "TBD" for all events

Return the complete JSON array of events.
