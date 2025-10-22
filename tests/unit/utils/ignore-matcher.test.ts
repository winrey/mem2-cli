import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdir, writeFile, unlink } from 'fs/promises';
import { join } from 'path';
import { IgnoreMatcher } from '../../../src/utils/ignore-matcher.js';
import { getDefaultConfig } from '../../../src/utils/config-loader.js';

const TEST_DIR = join(process.cwd(), 'tests', 'fixtures', 'ignore-test');

describe('IgnoreMatcher', () => {
  beforeEach(async () => {
    await mkdir(TEST_DIR, { recursive: true });
  });

  afterEach(async () => {
    try {
      await unlink(join(TEST_DIR, '.gitignore'));
      await unlink(join(TEST_DIR, '.mem2ignore'));
    } catch {
      // Ignore errors
    }
  });

  describe('initialization', () => {
    it('should initialize with default ignore patterns', async () => {
      const config = getDefaultConfig();
      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      // Should ignore node_modules by default
      expect(matcher.shouldIgnore('node_modules/package.json')).toBe(true);
      expect(matcher.shouldIgnore('.git/config')).toBe(true);
    });

    it('should load .mem2ignore patterns', async () => {
      await writeFile(join(TEST_DIR, '.mem2ignore'), 'custom-dir/\n*.tmp');

      const config = getDefaultConfig();
      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      expect(matcher.shouldIgnore('custom-dir/file.txt')).toBe(true);
      expect(matcher.shouldIgnore('test.tmp')).toBe(true);
    });

    it('should load .gitignore patterns when enabled', async () => {
      await writeFile(join(TEST_DIR, '.gitignore'), 'dist/\nbuild/');

      const config = getDefaultConfig();
      config.watch.excludeGitignored = true;

      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      expect(matcher.shouldIgnore('dist/file.js')).toBe(true);
      expect(matcher.shouldIgnore('build/output.js')).toBe(true);
    });

    it('should not load .gitignore when disabled', async () => {
      await writeFile(join(TEST_DIR, '.gitignore'), 'custom-ignore/');

      const config = getDefaultConfig();
      config.watch.excludeGitignored = false;
      config.watch.defaultIgnore = []; // Clear default ignore

      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      // custom-ignore/ should not be ignored since we disabled gitignore
      expect(matcher.shouldIgnore('custom-ignore/file.js')).toBe(false);
    });
  });

  describe('shouldIgnore', () => {
    it('should never ignore memory files even if in .gitignore', async () => {
      await writeFile(join(TEST_DIR, '.gitignore'), 'AGENTS.md\nCLAUDE.md');

      const config = getDefaultConfig();
      config.watch.excludeGitignored = true;

      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      // Memory files should never be ignored
      expect(matcher.shouldIgnore('MEMORY.md')).toBe(false);
      expect(matcher.shouldIgnore('CLAUDE.md')).toBe(false);
      expect(matcher.shouldIgnore('AGENTS.md')).toBe(false);
    });

    it('should handle nested paths', async () => {
      const config = getDefaultConfig();
      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      // node_modules/** pattern should match nested paths
      expect(matcher.shouldIgnore('node_modules/package/file.js')).toBe(true);
      // But not paths that just contain the word "node_modules" in the middle
      expect(matcher.shouldIgnore('src/file.js')).toBe(false);
    });
  });

  describe('filter', () => {
    it('should filter array of paths', async () => {
      const config = getDefaultConfig();
      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      const paths = [
        'src/index.ts',
        'node_modules/package/index.js',
        'dist/bundle.js',
        'MEMORY.md',
      ];

      const filtered = matcher.filter(paths);

      expect(filtered).toContain('src/index.ts');
      expect(filtered).toContain('MEMORY.md');
      expect(filtered).not.toContain('node_modules/package/index.js');
      expect(filtered).not.toContain('dist/bundle.js');
    });

    it('should return empty array when all paths are ignored', async () => {
      const config = getDefaultConfig();
      const matcher = new IgnoreMatcher(TEST_DIR, config);
      await matcher.initialize();

      const paths = ['node_modules/test.js', 'dist/output.js'];
      const filtered = matcher.filter(paths);

      expect(filtered).toEqual([]);
    });
  });
});
