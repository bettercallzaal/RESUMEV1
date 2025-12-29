/**
 * Add Collaboration Command
 * Interactive CLI for adding new collaborations
 */

const fs = require('fs');
const path = require('path');
const inquirer = require('inquirer');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const CONTENT_DIR = path.join(__dirname, '../../../website/data');
const COLLAB_FILE = path.join(CONTENT_DIR, 'collaborations.json');

/**
 * Generate kebab-case ID from name
 */
function generateId(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Main add collaboration function
 */
async function addCollaboration() {
  console.log('\n🤝 Add New Collaboration\n');
  
  // Load existing collaborations
  const data = JSON.parse(fs.readFileSync(COLLAB_FILE, 'utf8'));
  
  // Interactive prompts
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'Community/Organization name:',
      validate: input => input.length > 0 || 'Name is required'
    },
    {
      type: 'input',
      name: 'id',
      message: 'ID (kebab-case):',
      default: answers => generateId(answers.name),
      validate: input => {
        if (!input) return 'ID is required';
        if (!/^[a-z0-9-]+$/.test(input)) return 'ID must be kebab-case';
        if (data.communities.some(c => c.id === input)) return 'ID already exists';
        return true;
      }
    },
    {
      type: 'checkbox',
      name: 'category',
      message: 'Category (select all that apply):',
      choices: [
        'DAO',
        'NFT',
        'Music',
        'Media',
        'Vendor',
        'Protocol',
        'Event',
        'Artist Collective'
      ],
      validate: input => input.length > 0 || 'Select at least one category'
    },
    {
      type: 'checkbox',
      name: 'relationshipType',
      message: 'Relationship type (select all that apply):',
      choices: [
        'member',
        'partner',
        'collaborator',
        'vendor',
        'supporter',
        'collector',
        'organizer',
        'platform-user'
      ],
      validate: input => input.length > 0 || 'Select at least one type'
    },
    {
      type: 'list',
      name: 'zabalConnection',
      message: 'ZABAL connection:',
      choices: [
        { name: 'Input - Influenced ZABAL development', value: 'input' },
        { name: 'Alignment - Shared values/mission', value: 'alignment' },
        { name: 'Output - Benefits from ZABAL', value: 'output' },
        { name: 'Legacy - Historical collaboration', value: 'legacy' },
        { name: 'Adjacent - Related but not integrated', value: 'adjacent' }
      ],
      default: 'adjacent'
    },
    {
      type: 'input',
      name: 'firstInteraction',
      message: 'First interaction year (or TBA):',
      default: 'TBA',
      validate: input => {
        if (input === 'TBA') return true;
        return /^\d{4}$/.test(input) || 'Must be YYYY or TBA';
      }
    },
    {
      type: 'input',
      name: 'yearsActive',
      message: 'Years active (e.g., "2023-2024" or TBA):',
      default: 'TBA'
    },
    {
      type: 'input',
      name: 'collaborationTypes',
      message: 'Collaboration types (comma-separated, or leave empty for TBA):',
      filter: input => {
        if (!input.trim()) return ['TBA'];
        return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
      }
    },
    {
      type: 'input',
      name: 'notableCollaborations',
      message: 'Notable collaborations (comma-separated, or leave empty for TBA):',
      filter: input => {
        if (!input.trim()) return ['TBA'];
        return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
      }
    },
    {
      type: 'input',
      name: 'evidenceLinks',
      message: 'Evidence links (comma-separated URLs, or leave empty):',
      filter: input => {
        if (!input.trim()) return [];
        return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
      }
    },
    {
      type: 'input',
      name: 'notes',
      message: 'Additional notes:',
      default: 'Details to be filled in via site review'
    }
  ]);
  
  // Build collaboration object
  const newCollab = {
    id: answers.id,
    name: answers.name,
    category: answers.category,
    relationshipType: answers.relationshipType,
    collaborationTypes: answers.collaborationTypes,
    firstInteraction: answers.firstInteraction,
    yearsActive: answers.yearsActive,
    zabalConnection: answers.zabalConnection,
    notableCollaborations: answers.notableCollaborations,
    evidenceLinks: answers.evidenceLinks,
    notes: answers.notes
  };
  
  // Validate before writing
  const schemaPath = path.join(__dirname, '../../schemas/collaborations.schema.json');
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
  const ajv = new Ajv({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  
  // Create test data with new collaboration
  const testData = JSON.parse(JSON.stringify(data));
  testData.communities.push(newCollab);
  
  if (!validate(testData)) {
    console.error('\n❌ Generated collaboration failed validation:');
    validate.errors.forEach(err => {
      const fieldPath = err.instancePath || 'root';
      console.error(`  - ${fieldPath}: ${err.message}`);
    });
    console.error('\nCollaboration was NOT saved. Please report this as a bug.\n');
    process.exit(1);
  }
  
  // Add to communities
  data.communities.push(newCollab);
  
  // Update metadata
  data.metadata.totalCommunities = data.communities.length;
  data.metadata.lastUpdated = new Date().toISOString().split('T')[0];
  
  // Sort by name
  data.communities.sort((a, b) => a.name.localeCompare(b.name));
  
  // Save
  fs.writeFileSync(COLLAB_FILE, JSON.stringify(data, null, 2) + '\n');
  
  console.log('\n✅ Collaboration added successfully!');
  console.log(`   ID: ${newCollab.id}`);
  console.log(`   Total communities: ${data.communities.length}\n`);
}

module.exports = { addCollaboration };
