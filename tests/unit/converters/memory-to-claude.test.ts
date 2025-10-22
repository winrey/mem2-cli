import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { writeFile, readFile, unlink, mkdir } from 'fs/promises';
import { join } from 'path';
import { memoryToClaude } from '../../../src/converters/memory-to-claude.js';

const TEST_DIR = join(process.cwd(), 'tests', 'fixtures', 'converter-test');
const MEMORY_PATH = join(TEST_DIR, 'MEMORY.md');
const CLAUDE_PATH = join(TEST_DIR, 'CLAUDE.md');

describe('memoryToClaude', () => {
  beforeEach(async () => {
    await mkdir(TEST_DIR, { recursive: true });
  });

  afterEach(async () => {
    try {
      await unlink(MEMORY_PATH);
      await unlink(CLAUDE_PATH);
    } catch {
      // Ignore errors
    }
  });

  it('should copy MEMORY.md to CLAUDE.md', async () => {
    const content = '# Test Memory\n\nSome content';
    await writeFile(MEMORY_PATH, content, 'utf-8');

    await memoryToClaude(MEMORY_PATH, CLAUDE_PATH);

    const result = await readFile(CLAUDE_PATH, 'utf-8');
    expect(result).toEqual(content);
  });

  it('should preserve @import statements', async () => {
    const content = '# Test\n@docs/file.md\nMore content';
    await writeFile(MEMORY_PATH, content);

    await memoryToClaude(MEMORY_PATH, CLAUDE_PATH);

    const result = await readFile(CLAUDE_PATH, 'utf-8');
    expect(result).toContain('@docs/file.md');
  });

  it('should handle empty files', async () => {
    const emptyMem = join(TEST_DIR, 'empty-memory.md');
    const emptyClaude = join(TEST_DIR, 'empty-claude.md');

    await writeFile(emptyMem, '');
    await memoryToClaude(emptyMem, emptyClaude);

    const result = await readFile(emptyClaude, 'utf-8');
    expect(result).toBe('');

    // Cleanup
    await unlink(emptyMem);
    await unlink(emptyClaude);
  });

  it('should throw error if source file does not exist', async () => {
    await expect(memoryToClaude('nonexistent.md', CLAUDE_PATH)).rejects.toThrow();
  });
});
