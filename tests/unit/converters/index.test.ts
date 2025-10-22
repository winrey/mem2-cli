import { describe, it, expect } from 'vitest';
import { normalizeTargetFormat, getOutputFilename, detectFormat } from '../../../src/converters/index.js';

describe('converters/index', () => {
  describe('normalizeTargetFormat', () => {
    it('should normalize CLAUDE.md variants', () => {
      expect(normalizeTargetFormat('CLAUDE.md')).toBe('CLAUDE.md');
      expect(normalizeTargetFormat('claude')).toBe('CLAUDE.md');
      expect(normalizeTargetFormat('claude.md')).toBe('CLAUDE.md');
    });

    it('should normalize AGENTS.md variants', () => {
      expect(normalizeTargetFormat('AGENTS.md')).toBe('AGENTS.md');
      expect(normalizeTargetFormat('agents')).toBe('AGENTS.md');
      expect(normalizeTargetFormat('agents.md')).toBe('AGENTS.md');
    });

    it('should map codex and gemini to AGENTS.md', () => {
      expect(normalizeTargetFormat('codex')).toBe('AGENTS.md');
      expect(normalizeTargetFormat('gemini')).toBe('AGENTS.md');
    });

    it('should throw error for unknown format', () => {
      expect(() => normalizeTargetFormat('unknown' as any)).toThrow('Unknown format');
    });
  });

  describe('getOutputFilename', () => {
    it('should return correct output filename', () => {
      expect(getOutputFilename('claude')).toBe('CLAUDE.md');
      expect(getOutputFilename('agents')).toBe('AGENTS.md');
      expect(getOutputFilename('codex')).toBe('AGENTS.md');
      expect(getOutputFilename('gemini')).toBe('AGENTS.md');
    });
  });

  describe('detectFormat', () => {
    it('should detect MEMORY.md', () => {
      expect(detectFormat('MEMORY.md')).toBe('MEMORY.md');
      expect(detectFormat('memory.md')).toBe('MEMORY.md');
    });

    it('should detect CLAUDE.md', () => {
      expect(detectFormat('CLAUDE.md')).toBe('CLAUDE.md');
      expect(detectFormat('claude.md')).toBe('CLAUDE.md');
    });

    it('should detect AGENTS.md', () => {
      expect(detectFormat('AGENTS.md')).toBe('AGENTS.md');
      expect(detectFormat('agents.md')).toBe('AGENTS.md');
    });

    it('should return null for unknown format', () => {
      expect(detectFormat('unknown.md')).toBeNull();
      expect(detectFormat('README.md')).toBeNull();
    });
  });
});
