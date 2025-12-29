#!/usr/bin/env node

/**
 * Content Management CLI
 * Interactive tools for managing timeline and collaboration content
 */

const { program } = require('commander');
const packageJson = require('../../package.json');

program
  .name('content-cli')
  .description('CLI tools for managing Zaal Timeline content')
  .version(packageJson.version);

program
  .command('add-event')
  .description('Add a new timeline event interactively')
  .action(async () => {
    const { addEvent } = require('./commands/add-event');
    await addEvent();
  });

program
  .command('add-collab')
  .description('Add a new collaboration interactively')
  .action(async () => {
    const { addCollaboration } = require('./commands/add-collab');
    await addCollaboration();
  });

program
  .command('validate')
  .description('Validate all content files')
  .action(async () => {
    require('../scripts/validate');
  });

program
  .command('stats')
  .description('Generate and update statistics')
  .action(async () => {
    require('../scripts/generate-stats');
  });

program
  .command('gaps')
  .description('Generate gap report for collaborations')
  .action(async () => {
    require('../scripts/generate-gaps');
  });

program.parse();
