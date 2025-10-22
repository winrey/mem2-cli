import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdir, unlink } from 'fs/promises';
import { join } from 'path';
import { GitignoreManager } from '../../../src/utils/gitignore-manager.js';

const TEST_DIR = join(process.cwd(), 'tests', 'fixtures', 'gitignore-test');

describe('GitignoreManager', () => {
  let manager: GitignoreManager;

  beforeEach(async () => {
    await mkdir(TEST_DIR, { recursive: true });
    manager = new GitignoreManager(TEST_DIR);
  });

  afterEach(async () => {
    try {
      await unlink(join(TEST_DIR, '.gitignore'));
    } catch {
      // Ignore errors
    }
  });

  describe('exists', () => {
    it('should return false when .gitignore does not exist', async () => {
      const exists = await manager.exists();
      expect(exists).toBe(false);
    });

    it('should return true when .gitignore exists', async () => {
      await manager.create(['test']);
      const exists = await manager.exists();
      expect(exists).toBe(true);
    });
  });

  describe('create', () => {
    it('should create .gitignore with entries', async () => {
      await manager.create(['AGENTS.md', 'CLAUDE.md']);

      const content = await manager.read();
      expect(content).toContain('AGENTS.md');
      expect(content).toContain('CLAUDE.md');
      expect(content).toContain('# AI Agent Memory Files');
    });
  });

  describe('addEntries', () => {
    it('should add new entries to existing .gitignore', async () => {
      await manager.create(['file1.md']);

      await manager.addEntries(['file2.md', 'file3.md']);

      const content = await manager.read();
      expect(content).toContain('file1.md');
      expect(content).toContain('file2.md');
      expect(content).toContain('file3.md');
    });

    it('should not add duplicate entries', async () => {
      await manager.create(['AGENTS.md']);

      await manager.addEntries(['AGENTS.md', 'CLAUDE.md']);

      const content = await manager.read();
      const matches = content.match(/AGENTS\.md/g);
      expect(matches?.length).toBe(1); // Should appear only once
      expect(content).toContain('CLAUDE.md');
    });
  });

  describe('isIgnored', () => {
    it('should return true for ignored files', async () => {
      await manager.create(['AGENTS.md']);

      const isIgnored = await manager.isIgnored('AGENTS.md');
      expect(isIgnored).toBe(true);
    });

    it('should return false for non-ignored files', async () => {
      await manager.create(['AGENTS.md']);

      const isIgnored = await manager.isIgnored('MEMORY.md');
      expect(isIgnored).toBe(false);
    });
  });

  describe('getRecommendedEntries', () => {
    it('should return recommended entries', () => {
      const entries = GitignoreManager.getRecommendedEntries();

      expect(entries).toContain('AGENTS.md');
      expect(entries).toContain('CLAUDE.md');
      expect(entries.length).toBe(2);
    });
  });
});
