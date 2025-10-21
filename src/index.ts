/**
 * @mem2/cli - Sync AI agent memories across platforms
 *
 * Main exports for programmatic usage
 */

export { initCommand } from './commands/init.js';
export { importCommand } from './commands/import.js';
export { compileCommand } from './commands/compile.js';
export { watchCommand } from './commands/watch.js';

export { memoryToClaude } from './converters/memory-to-claude.js';
export { memoryToAgents } from './converters/memory-to-agents.js';
export { claudeToMemory } from './converters/claude-to-memory.js';
export { agentsToMemory } from './converters/agents-to-memory.js';
export { convertFromMemory, convertToMemory, detectFormat, getOutputFilename } from './converters/index.js';

export { ImportResolver } from './utils/import-resolver.js';
export { IgnoreMatcher } from './utils/ignore-matcher.js';
export { GitignoreManager } from './utils/gitignore-manager.js';
export { loadConfig, getDefaultConfig } from './utils/config-loader.js';
export { calculateFileHash, calculateStringHash, compareHashes } from './utils/file-hash.js';

export { MemoryWatcher } from './core/watcher.js';

export type * from './types/index.js';
