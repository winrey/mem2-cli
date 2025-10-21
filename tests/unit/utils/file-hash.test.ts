import { describe, it, expect } from 'vitest';
import { calculateStringHash, compareHashes } from '../../../src/utils/file-hash.js';

describe('file-hash', () => {
  describe('calculateStringHash', () => {
    it('should calculate SHA-256 hash of a string', () => {
      const content = 'Hello, World!';
      const hash = calculateStringHash(content);

      expect(hash).toBe('dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f');
    });

    it('should produce different hashes for different strings', () => {
      const hash1 = calculateStringHash('content1');
      const hash2 = calculateStringHash('content2');

      expect(hash1).not.toBe(hash2);
    });

    it('should produce same hash for identical strings', () => {
      const content = 'test content';
      const hash1 = calculateStringHash(content);
      const hash2 = calculateStringHash(content);

      expect(hash1).toBe(hash2);
    });

    it('should handle empty string', () => {
      const hash = calculateStringHash('');
      expect(hash).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    });
  });

  describe('compareHashes', () => {
    it('should return true for identical hashes', () => {
      const hash = calculateStringHash('test');
      expect(compareHashes(hash, hash)).toBe(true);
    });

    it('should return false for different hashes', () => {
      const hash1 = calculateStringHash('content1');
      const hash2 = calculateStringHash('content2');
      expect(compareHashes(hash1, hash2)).toBe(false);
    });
  });
});
