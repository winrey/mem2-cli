# @mem2/cli Project Memory

## Overview

**@mem2/cli** is a command-line tool for synchronizing AI agent memory files across different platforms (Claude Code, Cursor, Codex, Gemini, etc.).

## Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript 5+
- **CLI Framework**: Commander.js
- **File Watching**: chokidar
- **Markdown**: unified/remark
- **Testing**: Vitest
- **Build**: tsup

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm, pnpm, or yarn

### Installation

```bash
git clone https://github.com/mem2/cli.git
cd cli
npm install
```

### Development Commands

```bash
# Build
npm run build

# Development mode (watch)
npm run dev

# Run tests
npm test

# Type checking
npm run typecheck

# Linting
npm run lint

# Format code
npm run format
```

## Project Structure

```
src/
├── cli.ts                 # CLI entry point
├── index.ts               # Programmatic API exports
├── commands/              # CLI commands
│   ├── init.ts
│   ├── import.ts
│   ├── compile.ts
│   └── watch.ts
├── core/                  # Core functionality
│   ├── watcher.ts         # File watching logic
│   ├── compiler.ts
│   ├── parser.ts
│   └── merger.ts
├── converters/            # Format converters
│   ├── memory-to-claude.ts
│   ├── memory-to-agents.ts
│   ├── claude-to-memory.ts
│   ├── agents-to-memory.ts
│   └── index.ts
├── utils/                 # Utilities
│   ├── file-hash.ts
│   ├── import-resolver.ts
│   ├── ignore-matcher.ts
│   ├── gitignore-manager.ts
│   ├── config-loader.ts
│   └── prompt.ts
└── types/                 # TypeScript types
    └── index.ts
```

## Architecture

### Core Concepts

1. **MEMORY.md**: Intermediate format with @import support
2. **CLAUDE.md**: Claude Code memory format (supports @import natively)
3. **AGENTS.md**: Standard format for Cursor, Codex, Gemini (no native @import)

### Conversion Flow

```
CLAUDE.md ──┐
            ├──> MEMORY.md ──┬──> CLAUDE.md
AGENTS.md ──┘                └──> AGENTS.md
```

### Watch Mode

1. Scan directories for MEMORY.md, CLAUDE.md, AGENTS.md
2. Calculate SHA-256 hash for each file
3. Store hashes in memory (Map<path, hash>)
4. Watch for file changes
5. On change, compare new hash with stored hash
6. If different, sync to other formats
7. Detect conflicts (multiple files changed simultaneously)

### Import Resolution

- Parse @import statements (regex: `/^@(.+)$/gm`)
- Skip imports in code blocks and inline code
- Recursively resolve up to 5 levels deep
- Handle circular imports
- Two modes: strict (fail on error) vs loose (warn and continue)

## Code Style

- Use TypeScript for all code
- Follow ESLint + Prettier rules
- Prefer async/await over callbacks
- Use descriptive variable names
- Write JSDoc comments for public APIs
- All comments in code should be in English

## Testing

### Test Structure

```
tests/
├── unit/
│   ├── utils/
│   ├── converters/
│   └── core/
├── integration/
└── fixtures/
```

### Running Tests

```bash
npm test                # Run all tests
npm test -- file.test.ts # Run specific test
npm run test:coverage   # Generate coverage
```

## CLI Commands

### mem2 init

Creates `.mem2rc.json` and optionally helps import existing files.

### mem2 import --from <source>

Converts CLAUDE.md or AGENTS.md to MEMORY.md.

**Flow**:

1. Check source exists
2. Detect format
3. Check if MEMORY.md exists (show timestamps if yes)
4. Convert using appropriate converter
5. Optionally add to .gitignore

### mem2 compile [--to <targets...>]

Compiles MEMORY.md to target formats.

**Flow**:

1. Check MEMORY.md exists
2. Determine targets (from options or config)
3. Deduplicate targets (codex/gemini both → AGENTS.md)
4. Compile to each target
5. Show warnings/errors

### mem2 watch [directory]

Watch mode for auto-syncing.

**Flow**:

1. Load config
2. Initialize ignore matcher
3. Scan and auto-complete files
4. Start chokidar watcher
5. Handle change events with debouncing
6. Detect and resolve conflicts

## Configuration

See `.mem2rc.json` for all options.

Key settings:

- `compile.expandImportsInAgents`: Expand @import in AGENTS.md
- `compile.strictMode`: Fail on import errors
- `watch.autoConvert`: Auto-convert on init
- `watch.onConflict`: Conflict resolution strategy

## Ignore System

Priority:

1. `.mem2ignore` (highest)
2. `.gitignore` (if `excludeGitignored: true`)
3. Config default ignore list

Special: MEMORY.md, CLAUDE.md, AGENTS.md are never ignored (even if in .gitignore).

## Release Process

1. Update version in `package.json`
2. Update CHANGELOG.md
3. Run tests: `npm test`
4. Build: `npm run build`
5. Commit changes
6. Tag: `git tag v0.1.0`
7. Push: `git push --tags`
8. Publish: `npm publish --access public`

## Common Issues

### Import resolution fails

- Check file paths are relative to MEMORY.md
- Ensure imported files exist
- Check for circular imports
- Enable strictMode for debugging

### Watch not detecting changes

- Check ignore patterns
- Verify files aren't in .gitignore (if excludeGitignored: true)
- Check file permissions

### Compilation errors

- Validate MEMORY.md syntax
- Check @import paths
- Review error messages for specific issues

## Resources

- [MEMORY.md Specification](./docs/MEMORY_SPEC.md)
- [agents.md Standard](https://agents.md/)
- [Claude Code Memory Docs](https://docs.claude.com/en/docs/claude-code/memory)
- [Commander.js Docs](https://github.com/tj/commander.js)
- [chokidar Docs](https://github.com/paulmillr/chokidar)
