# Contributing to @mem2/cli

Thank you for your interest in contributing to @mem2/cli! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm, pnpm, or yarn

### Getting Started

1. **Fork and clone the repository**

```bash
git clone https://github.com/mem2/cli.git
cd cli
```

2. **Install dependencies**

```bash
npm install
```

3. **Build the project**

```bash
npm run build
```

4. **Run tests**

```bash
npm test
```

## Development Workflow

### Commands

- `npm run build` - Build the project
- `npm run dev` - Build in watch mode
- `npm test` - Run tests
- `npm run typecheck` - Type check without building
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Project Structure

See [MEMORY.md](./MEMORY.md) for detailed project structure and architecture.

Key directories:
- `src/commands/` - CLI command implementations
- `src/converters/` - Format conversion logic
- `src/utils/` - Utility functions
- `src/core/` - Core functionality (watcher, compiler)
- `tests/` - Test files

### Code Style

- Use TypeScript for all code
- Follow ESLint and Prettier rules
- Write JSDoc comments for public APIs
- All code comments must be in English
- Prefer async/await over callbacks
- Use descriptive variable names

### Testing

- Write tests for new features
- Ensure all tests pass before submitting PR
- Aim for good test coverage (use `npm run test:coverage`)

Test files go in `tests/`:
- `tests/unit/` - Unit tests
- `tests/integration/` - Integration tests
- `tests/fixtures/` - Test fixtures

## Pull Request Process

1. **Create a feature branch**

```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes**

- Write code following the style guide
- Add tests for new functionality
- Update documentation if needed

3. **Run checks**

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

4. **Commit your changes**

Use clear, descriptive commit messages:

```
feat: add support for custom import depth
fix: resolve circular import detection
docs: update MEMORY.md specification
test: add tests for ignore matcher
```

5. **Push and create PR**

```bash
git push origin feature/your-feature-name
```

Then create a pull request on GitHub with:
- Clear title and description
- Reference any related issues
- Screenshots/examples if applicable

## Reporting Issues

### Bug Reports

When reporting bugs, please include:

- **Description**: Clear description of the bug
- **Steps to reproduce**: Minimal steps to reproduce the issue
- **Expected behavior**: What you expected to happen
- **Actual behavior**: What actually happened
- **Environment**: OS, Node.js version, @mem2/cli version
- **Logs**: Relevant error messages or logs

### Feature Requests

When requesting features, please include:

- **Use case**: Why you need this feature
- **Proposed solution**: How you think it should work
- **Alternatives**: Any alternative solutions you've considered

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards others

## Questions?

- Open an issue for questions
- Check existing issues and discussions first
- Be patient and respectful when asking for help

## License

By contributing to @mem2/cli, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
