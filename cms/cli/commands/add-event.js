/**
 * Add Timeline Event Command
 * Interactive CLI for adding new timeline events
 */

const fs = require('fs');
const path = require('path');
const inquirer = require('inquirer');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const CONTENT_DIR = path.join(__dirname, '../../../website/data');
const TIMELINE_FILE = path.join(CONTENT_DIR, 'timeline.json');

/**
 * Generate kebab-case ID from title
 */
function generateId(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Main add event function
 */
async function addEvent() {
  console.log('\n📝 Add New Timeline Event\n');
  
  // Load existing timeline
  const timeline = JSON.parse(fs.readFileSync(TIMELINE_FILE, 'utf8'));
  
  // Get available eras and categories
  const eras = timeline.eras.map(e => ({ name: `${e.title} (${e.years})`, value: e.id }));
  // Map from categories object (not eventCategories array)
  const categories = Object.entries(timeline.categories).map(([id, cat]) => ({
    name: `${cat.label} ${cat.icon}`,
    value: id
  }));
  
  // Interactive prompts
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'title',
      message: 'Event title:',
      validate: input => input.length > 0 || 'Title is required'
    },
    {
      type: 'input',
      name: 'id',
      message: 'Event ID (kebab-case):',
      default: answers => generateId(answers.title),
      validate: input => {
        if (!input) return 'ID is required';
        if (!/^[a-z0-9-]+$/.test(input)) return 'ID must be kebab-case (lowercase, hyphens only)';
        if (timeline.events.some(e => e.id === input)) return 'ID already exists';
        return true;
      }
    },
    {
      type: 'list',
      name: 'era',
      message: 'Era:',
      choices: eras
    },
    {
      type: 'input',
      name: 'year',
      message: 'Year (YYYY):',
      validate: input => /^\d{4}$/.test(input) || 'Must be a 4-digit year'
    },
    {
      type: 'input',
      name: 'date',
      message: 'Date (YYYY-MM-DD):',
      validate: input => /^\d{4}-\d{2}-\d{2}$/.test(input) || 'Must be YYYY-MM-DD format'
    },
    {
      type: 'list',
      name: 'category',
      message: 'Category:',
      choices: categories
    },
    {
      type: 'list',
      name: 'importance',
      message: 'Importance:',
      choices: [
        { name: '🔴 Critical - Major milestone', value: 'critical' },
        { name: '🟠 Major - Significant event', value: 'major' },
        { name: '🟡 Standard - Regular event', value: 'standard' },
        { name: '⚪ Optional - Minor detail', value: 'optional' }
      ]
    },
    {
      type: 'input',
      name: 'summary',
      message: 'Brief summary (1-2 sentences):',
      validate: input => input.length > 0 || 'Summary is required'
    },
    {
      type: 'editor',
      name: 'fullDescription',
      message: 'Full description (press Enter to open editor):',
      default: answers => answers.summary
    },
    {
      type: 'input',
      name: 'highlights',
      message: 'Key highlights (comma-separated):',
      filter: input => input.split(',').map(s => s.trim()).filter(s => s.length > 0)
    },
    {
      type: 'confirm',
      name: 'addToSeries',
      message: 'Is this part of an event series?',
      default: false
    },
    {
      type: 'input',
      name: 'seriesId',
      message: 'Series ID:',
      when: answers => answers.addToSeries,
      validate: input => input.length > 0 || 'Series ID is required'
    },
    {
      type: 'confirm',
      name: 'isSeriesRoot',
      message: 'Is this the root/first event in the series?',
      when: answers => answers.addToSeries,
      default: false
    }
  ]);
  
  // Build event object
  const newEvent = {
    id: answers.id,
    slug: answers.id,
    era: answers.era,
    year: answers.year,
    date: answers.date,
    title: answers.title,
    category: answers.category,
    importance: answers.importance,
    seriesId: answers.addToSeries ? answers.seriesId : null,
    isSeriesRoot: answers.addToSeries ? answers.isSeriesRoot : false,
    summary: answers.summary,
    fullDescription: answers.fullDescription,
    highlights: answers.highlights,
    relatedLinks: [],
    media: [],
    contributors: [],
    mediaNeeded: false
  };
  
  // Validate before writing
  const schemaPath = path.join(__dirname, '../../schemas/timeline.schema.json');
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
  const ajv = new Ajv({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  
  // Create test timeline with new event
  const testTimeline = JSON.parse(JSON.stringify(timeline));
  testTimeline.events.push(newEvent);
  
  if (!validate(testTimeline)) {
    console.error('\n❌ Generated event failed validation:');
    validate.errors.forEach(err => {
      const fieldPath = err.instancePath || 'root';
      console.error(`  - ${fieldPath}: ${err.message}`);
    });
    console.error('\nEvent was NOT saved. Please report this as a bug.\n');
    process.exit(1);
  }
  
  // Add to timeline
  timeline.events.push(newEvent);
  
  // Update metadata
  timeline.metadata.totalEvents = timeline.events.length;
  timeline.metadata.lastUpdated = new Date().toISOString().split('T')[0];
  
  // Sort events by date
  timeline.events.sort((a, b) => new Date(a.date) - new Date(b.date));
  
  // Save
  fs.writeFileSync(TIMELINE_FILE, JSON.stringify(timeline, null, 2) + '\n');
  
  console.log('\n✅ Event added successfully!');
  console.log(`   ID: ${newEvent.id}`);
  console.log(`   Total events: ${timeline.events.length}\n`);
}

module.exports = { addEvent };
