import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { writeFile, unlink, mkdir } from 'fs/promises';
import { join } from 'path';
import { loadConfig, getDefaultConfig } from '../../../src/utils/config-loader.js';

const TEST_DIR = join(process.cwd(), 'tests', 'fixtures', 'config-test');
const CONFIG_PATH = join(TEST_DIR, '.mem2rc.json');

describe('config-loader', () => {
  beforeEach(async () => {
    await mkdir(TEST_DIR, { recursive: true });
  });

  afterEach(async () => {
    try {
      await unlink(CONFIG_PATH);
    } catch {
      // Ignore errors
    }
  });

  describe('getDefaultConfig', () => {
    it('should return default configuration', () => {
      const config = getDefaultConfig();

      expect(config.import.autoGitignore).toBe('ask');
      expect(config.compile.defaultTargets).toEqual(['AGENTS.md', 'CLAUDE.md']);
      expect(config.compile.expandImportsInAgents).toBe(true);
      expect(config.compile.strictMode).toBe(false);
      expect(config.watch.autoConvert).toBe(true);
      expect(config.watch.onConflict).toBe('ask');
    });
  });

  describe('loadConfig', () => {
    it('should load custom configuration', async () => {
      const customConfig = {
        import: { autoGitignore: 'auto' },
        compile: {
          defaultTargets: ['CLAUDE.md'],
          expandImportsInAgents: false,
          importPosition: 'inline',
          strictMode: true,
        },
        watch: {
          autoConvert: false,
          defaultIgnore: ['custom/**'],
          additionalIgnore: [],
          excludeGitignored: false,
          onConflict: 'pause',
        },
        gitignore: {
          recommendIgnoreCompiled: 'never',
        },
      };

      await writeFile(CONFIG_PATH, JSON.stringify(customConfig));

      const config = await loadConfig(TEST_DIR);

      expect(config.import.autoGitignore).toBe('auto');
      expect(config.compile.defaultTargets).toEqual(['CLAUDE.md']);
      expect(config.compile.expandImportsInAgents).toBe(false);
      expect(config.compile.strictMode).toBe(true);
      expect(config.watch.autoConvert).toBe(false);
      expect(config.watch.onConflict).toBe('pause');
    });

    it('should return default config if file does not exist', async () => {
      const config = await loadConfig(TEST_DIR);

      expect(config.import.autoGitignore).toBe('ask');
      expect(config.compile.defaultTargets).toEqual(['AGENTS.md', 'CLAUDE.md']);
    });

    it('should merge partial config with defaults', async () => {
      const partialConfig = {
        compile: {
          strictMode: true,
        },
      };

      await writeFile(CONFIG_PATH, JSON.stringify(partialConfig));

      const config = await loadConfig(TEST_DIR);

      // Custom value
      expect(config.compile.strictMode).toBe(true);
      // Default values preserved
      expect(config.compile.defaultTargets).toEqual(['AGENTS.md', 'CLAUDE.md']);
      expect(config.import.autoGitignore).toBe('ask');
    });

    it('should handle invalid JSON gracefully', async () => {
      await writeFile(CONFIG_PATH, 'invalid json {');

      const config = await loadConfig(TEST_DIR);

      // Should return defaults
      expect(config.import.autoGitignore).toBe('ask');
    });
  });
});
