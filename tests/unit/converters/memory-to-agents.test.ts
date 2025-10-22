import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { writeFile, readFile, unlink, mkdir } from 'fs/promises';
import { join } from 'path';
import { memoryToAgents } from '../../../src/converters/memory-to-agents.js';

const TEST_DIR = join(process.cwd(), 'tests', 'fixtures', 'converter-test');
const MEMORY_PATH = join(TEST_DIR, 'MEMORY.md');
const AGENTS_PATH = join(TEST_DIR, 'AGENTS.md');

describe('memoryToAgents', () => {
  beforeEach(async () => {
    await mkdir(TEST_DIR, { recursive: true });
  });

  afterEach(async () => {
    try {
      await unlink(MEMORY_PATH);
      await unlink(AGENTS_PATH);
    } catch {
      // Ignore errors
    }
  });

  it('should expand imports when expandImportsInAgents is true', async () => {
    const content = '# Test\n\nNo imports here';
    await writeFile(MEMORY_PATH, content, 'utf-8');

    const config = {
      defaultTargets: ['AGENTS.md'],
      expandImportsInAgents: true,
      importPosition: 'append' as const,
      strictMode: false,
    };

    await memoryToAgents(MEMORY_PATH, AGENTS_PATH, config);

    const result = await readFile(AGENTS_PATH, 'utf-8');
    expect(result).toEqual(content);
  });

  it('should not expand imports when expandImportsInAgents is false', async () => {
    const content = '# Test\n@docs/file.md';
    await writeFile(MEMORY_PATH, content);

    const config = {
      defaultTargets: ['AGENTS.md'],
      expandImportsInAgents: false,
      importPosition: 'append' as const,
      strictMode: false,
    };

    await memoryToAgents(MEMORY_PATH, AGENTS_PATH, config);

    const result = await readFile(AGENTS_PATH, 'utf-8');
    expect(result).toContain('@docs/file.md');
  });

  it('should return warnings for missing imports in non-strict mode', async () => {
    const content = '# Test\n@nonexistent.md';
    await writeFile(MEMORY_PATH, content, 'utf-8');

    const config = {
      defaultTargets: ['AGENTS.md'],
      expandImportsInAgents: true,
      importPosition: 'append' as const,
      strictMode: false,
    };

    const result = await memoryToAgents(MEMORY_PATH, AGENTS_PATH, config);

    // In non-strict mode, import statement is preserved when file is missing
    const output = await readFile(AGENTS_PATH, 'utf-8');
    expect(output).toContain('@nonexistent.md');

    // Should have warnings about missing file
    expect(result.warnings.length).toBeGreaterThan(0);
  });

  it('should throw error for missing imports in strict mode', async () => {
    const content = '# Test\n@nonexistent.md';
    await writeFile(MEMORY_PATH, content);

    const config = {
      defaultTargets: ['AGENTS.md'],
      expandImportsInAgents: true,
      importPosition: 'append' as const,
      strictMode: true,
    };

    await expect(memoryToAgents(MEMORY_PATH, AGENTS_PATH, config)).rejects.toThrow();
  });
});
