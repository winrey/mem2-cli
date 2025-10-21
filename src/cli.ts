import { Command } from 'commander';
import chalk from 'chalk';
import { initCommand } from './commands/init.js';
import { importCommand } from './commands/import.js';
import { compileCommand } from './commands/compile.js';
import { watchCommand } from './commands/watch.js';

const program = new Command();

program
  .name('mem2')
  .description(chalk.cyan('Sync AI agent memories across platforms'))
  .version('0.1.0');

// Init command
program
  .command('init')
  .description('Initialize mem2 configuration')
  .option('-f, --force', 'Overwrite existing configuration')
  .action(async (options) => {
    try {
      await initCommand(options);
    } catch (error) {
      console.error(chalk.red('Error:'), (error as Error).message);
      process.exit(1);
    }
  });

// Import command
program
  .command('import')
  .description('Import CLAUDE.md or AGENTS.md to MEMORY.md')
  .requiredOption('--from <source>', 'Source file (CLAUDE.md, AGENTS.md, codex, gemini)')
  .action(async (options) => {
    try {
      await importCommand(options);
    } catch (error) {
      console.error(chalk.red('Error:'), (error as Error).message);
      process.exit(1);
    }
  });

// Compile command
program
  .command('compile')
  .description('Compile MEMORY.md to target format(s)')
  .option('--to <targets...>', 'Target formats (CLAUDE.md, AGENTS.md, codex, gemini)')
  .action(async (options) => {
    try {
      await compileCommand(options);
    } catch (error) {
      console.error(chalk.red('Error:'), (error as Error).message);
      process.exit(1);
    }
  });

// Watch command
program
  .command('watch')
  .description('Watch and auto-sync memory files')
  .argument('[directory]', 'Directory to watch (defaults to current directory)')
  .action(async (directory) => {
    try {
      await watchCommand({ directory });
    } catch (error) {
      console.error(chalk.red('Error:'), (error as Error).message);
      process.exit(1);
    }
  });

// Parse arguments
program.parse();
