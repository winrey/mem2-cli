# MEMORY.md Specification v1.0

## Overview

**MEMORY.md** is an intermediate format for AI agent memory that enables seamless conversion between different AI platform-specific formats (CLAUDE.md, AGENTS.md, etc.).

## Goals

1. **Interoperability**: Seamlessly convert between different AI platforms
2. **Simplicity**: Easy to read and write for humans
3. **Extensibility**: Support platform-specific features via @import syntax

## Format

MEMORY.md is standard Markdown with optional `@import` syntax for modular content organization.

### Basic Structure

```markdown
# Project Title

## Overview
Brief project description and context...

## Development Setup
Instructions for setting up the development environment...

## Code Style
Style guidelines and conventions...

## Testing
Testing guidelines and commands...
```

### @import Syntax

Import external files using `@path/to/file` syntax:

```markdown
# Project Memory

## Development Setup
@docs/setup.md

## API Documentation
@docs/api/endpoints.md

## Architecture
@docs/architecture/overview.md
```

#### Import Rules

- **Relative paths**: Resolved relative to the MEMORY.md file location
- **Absolute paths**: Starting with `/` are supported
- **Maximum depth**: Up to 5 levels of nested imports (configurable)
- **Code block protection**: Imports inside markdown code blocks (` ``` `) or inline code (`` ` ``) are **NOT** evaluated

#### Example with Code Blocks

```markdown
# Usage Examples

## Installation
@docs/install.md

## Code Example
\`\`\`bash
# This @import/commands.md will NOT be evaluated
echo "Hello World"
\`\`\`
```

### Compilation Behavior

#### To CLAUDE.md

- **Direct copy** preserving `@import` syntax
- CLAUDE.md natively supports `@import`, so no expansion needed
- Maintains modular structure

#### To AGENTS.md

Two modes available (configurable in `.mem2rc.json`):

**Mode 1: Expand and Append (default)**
```json
{
  "compile": {
    "expandImportsInAgents": true,
    "importPosition": "append"
  }
}
```
- All `@import` statements are resolved
- Imported content is appended to the end of the file
- Results in a single, self-contained file

**Mode 2: Inline Expansion**
```json
{
  "compile": {
    "expandImportsInAgents": true,
    "importPosition": "inline"
  }
}
```
- `@import` statements are replaced with actual content at their location
- Maintains document flow

**Mode 3: No Expansion**
```json
{
  "compile": {
    "expandImportsInAgents": false
  }
}
```
- `@import` statements are kept as-is
- Note: AGENTS.md doesn't natively understand `@import`, so this is mainly for debugging

### Strict Mode

Control how import errors are handled:

```json
{
  "compile": {
    "strictMode": false  // Default: warnings only
  }
}
```

- **strictMode: false** (default): Missing imports generate warnings but compilation continues
- **strictMode: true**: Missing imports cause compilation to fail

## Best Practices

### 1. Clear Structure

Use descriptive section headings:

```markdown
# My Project Memory

## Overview
Brief description...

## Development Environment
- Node.js 18+
- pnpm for package management

## Build Commands
\`\`\`bash
pnpm build
pnpm test
\`\`\`
```

### 2. Modular Organization

Break large sections into separate files:

```markdown
# Project Memory

## Setup
@docs/setup.md

## Architecture
@docs/architecture.md

## API Reference
@docs/api/README.md
```

### 3. Be Specific

Include concrete examples and commands:

```markdown
## Testing

Run unit tests:
\`\`\`bash
npm test
\`\`\`

Run specific test file:
\`\`\`bash
npm test -- src/utils/parser.test.ts
\`\`\`
```

### 4. Keep Updated

When using `mem2 watch` mode:
- Edit **MEMORY.md** as your source of truth
- Let mem2 automatically sync to CLAUDE.md and AGENTS.md
- Avoid manually editing compiled files

## Version Control

### Recommended `.gitignore`

```gitignore
# AI Agent Memory Files
# Keep MEMORY.md as source of truth
AGENTS.md
CLAUDE.md
```

**Rationale**:
- MEMORY.md is the canonical source
- Compiled files (AGENTS.md, CLAUDE.md) can be regenerated
- Reduces merge conflicts
- Keeps repository clean

### Alternative Approach

Some teams may prefer to commit all files:
- Useful for reviewing changes across formats
- Helpful when not all team members use mem2
- Can catch conversion issues in code review

Choose based on your team's workflow.

## Platform Compatibility

### CLAUDE.md
- ✅ Native `@import` support
- ✅ Hierarchical memory system
- ✅ Full MEMORY.md compatibility

### AGENTS.md
- ✅ Standard markdown format
- ❌ No native `@import` support
- ✅ Compatible with Codex, Gemini, and other agents.md platforms
- 🔄 mem2 expands imports during compilation

## Examples

### Simple Project

```markdown
# My App

## Tech Stack
- React 18
- TypeScript
- Vite

## Development
\`\`\`bash
npm install
npm run dev
\`\`\`

## Code Style
- Use functional components
- Prefer hooks over class components
```

### Modular Project

**MEMORY.md**:
```markdown
# Enterprise Application

## Overview
@docs/overview.md

## Architecture
@docs/architecture/system-design.md
@docs/architecture/data-flow.md

## Development
@docs/dev/setup.md
@docs/dev/guidelines.md

## Deployment
@docs/deployment/production.md
```

**docs/dev/setup.md**:
```markdown
## Development Setup

### Prerequisites
- Node.js 18+
- Docker
- PostgreSQL 14+

### Installation
\`\`\`bash
git clone https://github.com/org/repo.git
cd repo
npm install
cp .env.example .env
\`\`\`
```

## FAQ

**Q: Can I use MEMORY.md without mem2?**
A: Yes! MEMORY.md is just standard markdown. The `@import` syntax is optional.

**Q: What happens if an imported file doesn't exist?**
A: In default mode (strictMode: false), you'll see a warning and the `@import` statement remains. In strict mode, compilation fails.

**Q: Can I import the same file multiple times?**
A: Yes, but be aware this will duplicate content in the output.

**Q: Does import order matter?**
A: For inline mode, yes. For append mode, imports are added in the order they appear.

**Q: Can MEMORY.md import from URLs?**
A: Not currently. Only local file paths are supported.

## Version History

- **v1.0** (2024): Initial specification with `@import` support and dual compilation modes

## Contributing

The MEMORY.md specification is open for community feedback. Propose improvements at:
https://github.com/mem2/cli/issues
