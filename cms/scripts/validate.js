#!/usr/bin/env node

/**
 * Content Validation Script
 * Validates all JSON content files against their schemas
 */

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

// Initialize AJV with formats
const ajv = new Ajv({ allErrors: true, verbose: true });
addFormats(ajv);

// Paths
const SCHEMAS_DIR = path.join(__dirname, '../schemas');
const CONTENT_DIR = path.join(__dirname, '../../website/data');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  gray: '\x1b[90m'
};

/**
 * Load and compile schema
 */
function loadSchema(schemaName) {
  const schemaPath = path.join(SCHEMAS_DIR, `${schemaName}.schema.json`);
  
  if (!fs.existsSync(schemaPath)) {
    return null;
  }
  
  const schemaContent = fs.readFileSync(schemaPath, 'utf8');
  const schema = JSON.parse(schemaContent);
  
  return ajv.compile(schema);
}

/**
 * Validate a single content file
 */
function validateFile(filename, validate) {
  const filePath = path.join(CONTENT_DIR, filename);
  
  if (!fs.existsSync(filePath)) {
    return {
      valid: false,
      errors: [`File not found: ${filename}`]
    };
  }
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    const valid = validate(data);
    
    return {
      valid,
      errors: valid ? [] : validate.errors
    };
  } catch (error) {
    return {
      valid: false,
      errors: [`Parse error: ${error.message}`]
    };
  }
}

/**
 * Format validation errors for display
 */
function formatErrors(errors) {
  return errors.map(err => {
    if (typeof err === 'string') {
      return `  ${colors.red}✗${colors.reset} ${err}`;
    }
    
    const path = err.instancePath || err.dataPath || 'root';
    const message = err.message || 'Unknown error';
    const params = err.params ? ` (${JSON.stringify(err.params)})` : '';
    
    return `  ${colors.red}✗${colors.reset} ${path}: ${message}${params}`;
  }).join('\n');
}

/**
 * Main validation function
 */
async function validateAll() {
  console.log(`${colors.blue}╔════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.blue}║   Content Validation                   ║${colors.reset}`);
  console.log(`${colors.blue}╚════════════════════════════════════════╝${colors.reset}\n`);
  
  const contentFiles = [
    { file: 'timeline.json', schema: 'timeline' },
    { file: 'collaborations.json', schema: 'collaborations' },
    { file: 'hero.json', schema: 'hero' },
    { file: 'founder.json', schema: 'founder' },
    { file: 'projects.json', schema: 'projects' },
    { file: 'zabal.json', schema: 'zabal' },
    { file: 'stream.json', schema: 'stream' },
    { file: 'community.json', schema: 'community' },
    { file: 'footer.json', schema: 'footer' }
  ];
  
  let totalFiles = 0;
  let validFiles = 0;
  let invalidFiles = 0;
  let skippedFiles = 0;
  
  for (const { file, schema } of contentFiles) {
    totalFiles++;
    process.stdout.write(`${colors.gray}Validating ${file}...${colors.reset} `);
    
    const validate = loadSchema(schema);
    
    if (!validate) {
      console.log(`${colors.yellow}⚠ SKIPPED${colors.reset} (no schema)`);
      skippedFiles++;
      continue;
    }
    
    const result = validateFile(file, validate);
    
    if (result.valid) {
      console.log(`${colors.green}✓ VALID${colors.reset}`);
      validFiles++;
    } else {
      console.log(`${colors.red}✗ INVALID${colors.reset}`);
      console.log(formatErrors(result.errors));
      console.log('');
      invalidFiles++;
    }
  }
  
  // Summary
  console.log(`\n${colors.blue}═══════════════════════════════════════${colors.reset}`);
  console.log(`${colors.blue}Summary${colors.reset}\n`);
  console.log(`  Total files:   ${totalFiles}`);
  console.log(`  ${colors.green}Valid:${colors.reset}         ${validFiles}`);
  console.log(`  ${colors.red}Invalid:${colors.reset}       ${invalidFiles}`);
  console.log(`  ${colors.yellow}Skipped:${colors.reset}      ${skippedFiles}`);
  console.log(`${colors.blue}═══════════════════════════════════════${colors.reset}\n`);
  
  // Exit code
  if (invalidFiles > 0) {
    console.log(`${colors.red}❌ Validation failed${colors.reset}\n`);
    process.exit(1);
  } else {
    console.log(`${colors.green}✅ All content is valid${colors.reset}\n`);
    process.exit(0);
  }
}

// Run validation
validateAll().catch(error => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error);
  process.exit(1);
});
