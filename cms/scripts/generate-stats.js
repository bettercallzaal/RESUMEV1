#!/usr/bin/env node

/**
 * Generate Statistics Script
 * Auto-updates metadata counts in JSON files
 */

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(__dirname, '../../website/data');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m'
};

/**
 * Update timeline.json metadata
 */
function updateTimelineStats() {
  const filePath = path.join(CONTENT_DIR, 'timeline.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  const oldCount = data.metadata?.totalEvents || 0;
  const newCount = data.events?.length || 0;
  
  if (!data.metadata) {
    data.metadata = {};
  }
  
  data.metadata.totalEvents = newCount;
  data.metadata.lastUpdated = new Date().toISOString().split('T')[0];
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
  
  return { file: 'timeline.json', field: 'totalEvents', old: oldCount, new: newCount };
}

/**
 * Update collaborations.json metadata
 */
function updateCollaborationsStats() {
  const filePath = path.join(CONTENT_DIR, 'collaborations.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  const oldCount = data.metadata?.totalCommunities || 0;
  const newCount = data.communities?.length || 0;
  
  if (!data.metadata) {
    data.metadata = {};
  }
  
  data.metadata.totalCommunities = newCount;
  data.metadata.lastUpdated = new Date().toISOString().split('T')[0];
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
  
  return { file: 'collaborations.json', field: 'totalCommunities', old: oldCount, new: newCount };
}

/**
 * Main function
 */
async function generateStats() {
  console.log(`${colors.blue}╔════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.blue}║   Generate Statistics                  ║${colors.reset}`);
  console.log(`${colors.blue}╚════════════════════════════════════════╝${colors.reset}\n`);
  
  const updates = [];
  
  try {
    updates.push(updateTimelineStats());
  } catch (error) {
    console.log(`${colors.yellow}⚠ Could not update timeline.json: ${error.message}${colors.reset}`);
  }
  
  try {
    updates.push(updateCollaborationsStats());
  } catch (error) {
    console.log(`${colors.yellow}⚠ Could not update collaborations.json: ${error.message}${colors.reset}`);
  }
  
  // Display results
  console.log('Updated metadata:\n');
  updates.forEach(({ file, field, old, new: newVal }) => {
    const changed = old !== newVal;
    const symbol = changed ? '→' : '=';
    const color = changed ? colors.green : colors.reset;
    
    console.log(`  ${color}${file}${colors.reset}`);
    console.log(`    ${field}: ${old} ${symbol} ${newVal}`);
  });
  
  console.log(`\n${colors.green}✅ Statistics updated${colors.reset}\n`);
}

// Run
generateStats().catch(error => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error);
  process.exit(1);
});
