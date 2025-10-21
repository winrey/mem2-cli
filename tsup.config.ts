import { defineConfig } from 'tsup';

export default defineConfig([
  // CLI entry with shebang
  {
    entry: ['src/cli.ts'],
    format: ['esm'],
    dts: false,
    clean: true,
    shims: true,
    splitting: false,
    treeshake: true,
    minify: false,
    sourcemap: true,
    target: 'node18',
    outDir: 'dist',
    banner: {
      js: '#!/usr/bin/env node',
    },
  },
  // Library entry without shebang
  {
    entry: ['src/index.ts'],
    format: ['esm'],
    dts: true,
    clean: false,
    shims: true,
    splitting: false,
    treeshake: true,
    minify: false,
    sourcemap: true,
    target: 'node18',
    outDir: 'dist',
  },
]);
