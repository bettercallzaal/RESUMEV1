#!/usr/bin/env node

/**
 * Generate Gap Report Script
 * Analyzes TBA fields and generates prioritized report
 */

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(__dirname, '../../website/data');
const OUTPUT_FILE = path.join(__dirname, '../../COLLABORATIONS_GAP_REPORT.md');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m'
};

/**
 * Check if value is TBA
 */
function isTBA(value) {
  if (typeof value === 'string') {
    return value === 'TBA' || value.trim() === '';
  }
  if (Array.isArray(value)) {
    return value.length === 0 || (value.length === 1 && value[0] === 'TBA');
  }
  return false;
}

/**
 * Analyze gaps in collaborations
 */
function analyzeGaps() {
  const filePath = path.join(CONTENT_DIR, 'collaborations.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  const gaps = [];
  
  for (const community of data.communities) {
    const tbaFields = [];
    
    if (isTBA(community.firstInteraction)) tbaFields.push('firstInteraction');
    if (isTBA(community.yearsActive)) tbaFields.push('yearsActive');
    if (isTBA(community.relationshipType)) tbaFields.push('relationshipType');
    if (isTBA(community.collaborationTypes)) tbaFields.push('collaborationTypes');
    if (isTBA(community.notableCollaborations)) tbaFields.push('notableCollaborations');
    if (community.category?.includes('Unknown')) tbaFields.push('category');
    
    gaps.push({
      id: community.id,
      name: community.name,
      zabalConnection: community.zabalConnection || 'adjacent',
      category: community.category || ['Unknown'],
      tbaCount: tbaFields.length,
      tbaFields: tbaFields,
      hasNotes: !!(community.notes && community.notes !== 'Details to be filled in via site review')
    });
  }
  
  // Sort by TBA count (desc), then by ZABAL priority
  const priorityOrder = { input: 0, output: 1, alignment: 2, legacy: 3, adjacent: 4 };
  gaps.sort((a, b) => {
    if (a.tbaCount !== b.tbaCount) return b.tbaCount - a.tbaCount;
    return (priorityOrder[a.zabalConnection] || 5) - (priorityOrder[b.zabalConnection] || 5);
  });
  
  return { gaps, totalCommunities: data.communities.length };
}

/**
 * Generate markdown report
 */
function generateReport(gaps, totalCommunities) {
  const lines = [];
  const today = new Date().toISOString().split('T')[0];
  
  lines.push('# Collaborations Gap Report');
  lines.push('');
  lines.push(`**Generated:** ${today}`);
  lines.push(`**Total Communities:** ${totalCommunities}`);
  lines.push('');
  
  // Summary
  const totalTBA = gaps.reduce((sum, g) => sum + g.tbaCount, 0);
  const communitiesWithGaps = gaps.filter(g => g.tbaCount > 0).length;
  const complete = totalCommunities - communitiesWithGaps;
  
  lines.push('## Summary');
  lines.push('');
  lines.push(`- **Total TBA fields across all communities:** ${totalTBA}`);
  lines.push(`- **Communities with gaps:** ${communitiesWithGaps}`);
  lines.push(`- **Complete communities:** ${complete}`);
  lines.push(`- **Average TBA fields per community:** ${(totalTBA / totalCommunities).toFixed(1)}`);
  lines.push('');
  
  // Top 10
  lines.push('## Top 10 Communities Needing Most Information');
  lines.push('');
  lines.push('| Rank | Community | TBA Fields | Missing Data | ZABAL Connection | Category |');
  lines.push('|------|-----------|------------|--------------|------------------|----------|');
  
  gaps.slice(0, 10).forEach((gap, i) => {
    const fields = gap.tbaFields.join(', ') || 'None';
    const cats = gap.category.join(', ');
    lines.push(`| ${i + 1} | ${gap.name} | ${gap.tbaCount} | ${fields} | ${gap.zabalConnection} | ${cats} |`);
  });
  
  lines.push('');
  lines.push('## All Communities by Gap Count');
  lines.push('');
  
  // Group by TBA count
  const maxGaps = Math.max(...gaps.map(g => g.tbaCount));
  for (let count = maxGaps; count >= 0; count--) {
    const communitiesAtCount = gaps.filter(g => g.tbaCount === count);
    if (communitiesAtCount.length === 0) continue;
    
    lines.push(`### ${count} TBA Fields (${communitiesAtCount.length} communities)`);
    lines.push('');
    
    communitiesAtCount.forEach(gap => {
      const fieldsStr = gap.tbaFields.join(', ') || 'Complete';
      lines.push(`- **${gap.name}** (${gap.zabalConnection}) - Missing: ${fieldsStr}`);
    });
    
    lines.push('');
  }
  
  // Field analysis
  lines.push('## Fields Needing Most Attention');
  lines.push('');
  
  const fieldCounts = {};
  gaps.forEach(gap => {
    gap.tbaFields.forEach(field => {
      fieldCounts[field] = (fieldCounts[field] || 0) + 1;
    });
  });
  
  const sortedFields = Object.entries(fieldCounts).sort((a, b) => b[1] - a[1]);
  
  lines.push('| Field | Communities Missing This |');
  lines.push('|-------|-------------------------|');
  sortedFields.forEach(([field, count]) => {
    lines.push(`| ${field} | ${count} |`);
  });
  
  lines.push('');
  lines.push('## Recommended Next Steps');
  lines.push('');
  lines.push('1. **Start with high ZABAL connection communities** (input, output, alignment)');
  lines.push('2. **Focus on communities with most complete data first** (fewer TBA fields)');
  lines.push('3. **Use COLLABORATIONS_QUESTIONNAIRE.md** to gather information systematically');
  lines.push('4. **Update collaborations.json directly** for quick fixes');
  lines.push('5. **Prioritize notableCollaborations** - this tells the story');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('**Note:** This is a working ledger. TBA fields are expected and encouraged.');
  lines.push('The goal is accuracy over completeness. Fill in data as you gather it.');
  lines.push('');
  
  return lines.join('\n');
}

/**
 * Main function
 */
async function generateGaps() {
  console.log(`${colors.blue}╔════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.blue}║   Generate Gap Report                  ║${colors.reset}`);
  console.log(`${colors.blue}╚════════════════════════════════════════╝${colors.reset}\n`);
  
  const { gaps, totalCommunities } = analyzeGaps();
  const report = generateReport(gaps, totalCommunities);
  
  fs.writeFileSync(OUTPUT_FILE, report);
  
  const totalTBA = gaps.reduce((sum, g) => sum + g.tbaCount, 0);
  const communitiesWithGaps = gaps.filter(g => g.tbaCount > 0).length;
  
  console.log(`  Total communities: ${totalCommunities}`);
  console.log(`  Communities with gaps: ${communitiesWithGaps}`);
  console.log(`  Total TBA fields: ${totalTBA}`);
  console.log(`\n  Report saved to: ${colors.green}${path.basename(OUTPUT_FILE)}${colors.reset}`);
  console.log(`\n${colors.green}✅ Gap report generated${colors.reset}\n`);
}

// Run
generateGaps().catch(error => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error);
  process.exit(1);
});
