import { describe, it, expect } from 'vitest';
import { ImportResolver } from '../../../src/utils/import-resolver.js';

describe('ImportResolver', () => {
  describe('hasImports', () => {
    it('should detect @import statements', () => {
      const content = `
# Test
@docs/file.md
`;
      expect(ImportResolver.hasImports(content)).toBe(true);
    });

    it('should return false for content without imports', () => {
      const content = `
# Test
No imports here
`;
      expect(ImportResolver.hasImports(content)).toBe(false);
    });

    it('should ignore imports in code blocks', () => {
      const content = `
# Test
\`\`\`
@docs/file.md
\`\`\`
`;
      expect(ImportResolver.hasImports(content)).toBe(false);
    });

    it('should ignore imports in inline code', () => {
      const content = 'This is not an import: `@docs/file.md`';
      expect(ImportResolver.hasImports(content)).toBe(false);
    });
  });

  describe('extractImports', () => {
    it('should extract import paths', () => {
      const content = `
# Test
@docs/file1.md
Some content
@docs/file2.md
`;
      const imports = ImportResolver.extractImports(content);
      expect(imports).toEqual(['docs/file1.md', 'docs/file2.md']);
    });

    it('should return empty array for no imports', () => {
      const content = 'No imports here';
      const imports = ImportResolver.extractImports(content);
      expect(imports).toEqual([]);
    });

    it('should ignore imports in code blocks', () => {
      const content = `
@docs/real-import.md
\`\`\`
@docs/fake-import.md
\`\`\`
`;
      const imports = ImportResolver.extractImports(content);
      expect(imports).toEqual(['docs/real-import.md']);
    });

    it('should trim whitespace from import paths', () => {
      const content = '@  docs/file.md  ';
      const imports = ImportResolver.extractImports(content);
      expect(imports).toEqual(['docs/file.md']);
    });
  });
});
