import { access } from 'fs/promises';
import { join } from 'path';
import chalk from 'chalk';
import ora from 'ora';
import { success, error, warning, info } from '../utils/prompt.js';
import { loadConfig } from '../utils/config-loader.js';
import { convertFromMemory, normalizeTargetFormat } from '../converters/index.js';
import { CompileOptions, TargetFormat } from '../types/index.js';

/**
 * Compile command - convert MEMORY.md to target format(s)
 */
export async function compileCommand(options: CompileOptions): Promise<void> {
  const cwd = process.cwd();
  const config = await loadConfig(cwd);

  console.log(chalk.bold('\n⚙️  Compile MEMORY.md\n'));

  // Check if MEMORY.md exists
  const memoryPath = join(cwd, 'MEMORY.md');
  if (!(await fileExists(memoryPath))) {
    error('MEMORY.md not found');
    info('Run "mem2 import --from <file>" to create MEMORY.md first');
    process.exit(1);
  }

  // Determine targets
  let targets: string[];
  if (options.to && options.to.length > 0) {
    targets = options.to;
  } else {
    targets = config.compile.defaultTargets;
  }

  // Remove duplicates and normalize
  const uniqueTargets = deduplicateTargets(targets);

  console.log(chalk.dim(`Targets: ${uniqueTargets.join(', ')}\n`));

  // Compile to each target
  let hasWarnings = false;
  let hasErrors = false;

  for (const target of uniqueTargets) {
    const spinner = ora(`Compiling to ${chalk.cyan(target)}...`).start();

    try {
      const outputFile = join(cwd, target);
      const result = await convertFromMemory(
        memoryPath,
        outputFile,
        target as TargetFormat,
        config.compile
      );

      spinner.succeed(`Compiled to ${chalk.cyan(target)}`);

      // Show warnings
      if (result.warnings.length > 0) {
        hasWarnings = true;
        result.warnings.forEach((warn) => {
          warning(`  ${warn}`);
        });
      }

      // Show errors (in non-strict mode)
      if (result.errors.length > 0) {
        hasErrors = true;
        result.errors.forEach((err) => {
          error(`  ${err}`);
        });
      }
    } catch (err) {
      spinner.fail(`Failed to compile to ${chalk.cyan(target)}`);
      error(`  ${(err as Error).message}`);
      hasErrors = true;
    }
  }

  console.log();

  if (hasErrors && config.compile.strictMode) {
    error('Compilation failed with errors');
    info('Set compile.strictMode to false in .mem2rc.json to ignore import errors');
    process.exit(1);
  } else if (hasWarnings || hasErrors) {
    warning('Compilation completed with warnings');
  } else {
    success('Compilation complete!');
  }

  console.log();
}

/**
 * Deduplicate targets (e.g., "codex" and "gemini" both map to AGENTS.md)
 */
function deduplicateTargets(targets: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const target of targets) {
    try {
      const normalized = normalizeTargetFormat(target as TargetFormat);
      if (!seen.has(normalized)) {
        seen.add(normalized);
        result.push(normalized);
      }
    } catch (err) {
      // Invalid format, skip
      warning(`Unknown target format: ${target}`);
    }
  }

  return result;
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
