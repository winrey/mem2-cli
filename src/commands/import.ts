import { access, stat } from 'fs/promises';
import { join } from 'path';
import chalk from 'chalk';
import ora from 'ora';
import { confirm, success, error, info, formatDate, divider } from '../utils/prompt.js';
import { loadConfig } from '../utils/config-loader.js';
import { GitignoreManager } from '../utils/gitignore-manager.js';
import { convertToMemory, detectFormat } from '../converters/index.js';
import { ImportOptions } from '../types/index.js';

/**
 * Import command - convert CLAUDE.md or AGENTS.md to MEMORY.md
 */
export async function importCommand(options: ImportOptions): Promise<void> {
  const cwd = process.cwd();
  const config = await loadConfig(cwd);

  console.log(chalk.bold('\n📥 Import to MEMORY.md\n'));

  // Resolve source file
  const sourceFile = resolveSourceFile(options.from, cwd);

  // Check if source exists
  if (!(await fileExists(sourceFile))) {
    error(`Source file not found: ${sourceFile}`);
    process.exit(1);
  }

  // Detect source format
  const sourceFormat = detectFormat(sourceFile);
  if (!sourceFormat || sourceFormat === 'MEMORY.md') {
    error('Source must be CLAUDE.md or AGENTS.md');
    process.exit(1);
  }

  const targetFile = join(cwd, 'MEMORY.md');

  // Check if MEMORY.md already exists
  if (await fileExists(targetFile)) {
    const sourceStat = await stat(sourceFile);
    const targetStat = await stat(targetFile);

    console.log(chalk.yellow('⚠️  MEMORY.md already exists:\n'));
    console.log(`  Source (${chalk.cyan(sourceFormat)}):     ${formatDate(sourceStat.mtime)}`);
    console.log(`  Existing ${chalk.cyan('MEMORY.md')}:    ${formatDate(targetStat.mtime)}`);
    console.log();

    const shouldOverwrite = await confirm('Overwrite MEMORY.md?', false);
    if (!shouldOverwrite) {
      info('Import cancelled');
      return;
    }
  }

  // Perform conversion
  const spinner = ora('Converting...').start();

  try {
    await convertToMemory(sourceFile, targetFile, sourceFormat);
    spinner.succeed(`Imported ${chalk.cyan(sourceFormat)} → ${chalk.cyan('MEMORY.md')}`);
  } catch (err) {
    spinner.fail('Import failed');
    error((err as Error).message);
    process.exit(1);
  }

  // Handle .gitignore
  await handleGitignore(config, cwd);

  console.log();
  success('Import complete!');
  console.log();
  info('Next steps:');
  console.log(chalk.dim('  - Edit MEMORY.md as needed'));
  console.log(chalk.dim('  - Run "mem2 compile" to generate target files'));
  console.log(chalk.dim('  - Run "mem2 watch" to auto-sync changes'));
  console.log();
}

/**
 * Resolve source file path
 */
function resolveSourceFile(from: string, cwd: string): string {
  // If it's a full path, use it
  if (from.includes('/') || from.includes('\\')) {
    return from;
  }

  // If it's just a format name, resolve to file
  const normalized = from.toLowerCase();
  if (normalized === 'claude' || normalized === 'claude.md') {
    return join(cwd, 'CLAUDE.md');
  }
  if (normalized === 'agents' || normalized === 'agents.md' || normalized === 'codex' || normalized === 'gemini') {
    return join(cwd, 'AGENTS.md');
  }

  // Otherwise treat as filename
  return join(cwd, from);
}

/**
 * Handle .gitignore configuration
 */
async function handleGitignore(config: any, cwd: string): Promise<void> {
  const gitignoreManager = new GitignoreManager(cwd);
  const recommendedEntries = GitignoreManager.getRecommendedEntries();

  if (!(await gitignoreManager.exists())) {
    // No .gitignore exists
    if (config.import.autoGitignore === 'ask') {
      console.log();
      divider();
      info('No .gitignore found');
      console.log();
      console.log(chalk.dim('  It\'s recommended to ignore compiled files and keep MEMORY.md'));
      console.log(chalk.dim('  as your single source of truth.\n'));
      console.log(chalk.dim('  Files to ignore:'));
      recommendedEntries.forEach((entry) => console.log(chalk.dim(`    - ${entry}`)));
      console.log();

      const shouldCreate = await confirm(
        'Create .gitignore with recommended entries?',
        true
      );

      if (shouldCreate) {
        await gitignoreManager.create(recommendedEntries);
        success('Created .gitignore');
        info('Configure this behavior in .mem2rc.json (import.autoGitignore)');
      }
    } else if (config.import.autoGitignore === 'auto') {
      await gitignoreManager.create(recommendedEntries);
      success('Created .gitignore with recommended entries');
    }
  } else {
    // .gitignore exists
    if (config.gitignore.recommendIgnoreCompiled === 'ask') {
      const missingEntries = [];
      for (const entry of recommendedEntries) {
        if (!(await gitignoreManager.isIgnored(entry))) {
          missingEntries.push(entry);
        }
      }

      if (missingEntries.length > 0) {
        console.log();
        divider();
        info('Recommendation: Add compiled files to .gitignore');
        console.log();
        console.log(chalk.dim('  Missing entries:'));
        missingEntries.forEach((entry) => console.log(chalk.dim(`    - ${entry}`)));
        console.log();

        const shouldAdd = await confirm(
          'Add these entries to .gitignore?',
          true
        );

        if (shouldAdd) {
          await gitignoreManager.addEntries(missingEntries);
          success('Updated .gitignore');
          info('Configure this behavior in .mem2rc.json (gitignore.recommendIgnoreCompiled)');
        }
      }
    } else if (config.gitignore.recommendIgnoreCompiled === 'auto') {
      await gitignoreManager.addEntries(recommendedEntries);
    }
  }
}

/**
 * Check if file exists
 */
async function fileExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
