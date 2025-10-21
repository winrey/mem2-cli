/**
 * Configuration types for mem2-cli
 */

export interface Config {
  import: ImportConfig;
  compile: CompileConfig;
  watch: WatchConfig;
  gitignore: GitignoreConfig;
}

export interface ImportConfig {
  autoGitignore: 'ask' | 'auto' | 'never';
}

export interface CompileConfig {
  defaultTargets: string[];
  expandImportsInAgents: boolean;
  importPosition: 'append' | 'inline';
  strictMode: boolean;
}

export interface WatchConfig {
  autoConvert: boolean;
  defaultIgnore: string[];
  additionalIgnore: string[];
  excludeGitignored: boolean;
  onConflict: 'ask' | 'memory-priority' | 'pause';
}

export interface GitignoreConfig {
  recommendIgnoreCompiled: 'ask' | 'auto' | 'never';
}

/**
 * File format types
 */
export type SourceFormat = 'MEMORY.md' | 'CLAUDE.md' | 'AGENTS.md';
export type TargetFormat = 'MEMORY.md' | 'CLAUDE.md' | 'AGENTS.md' | 'codex' | 'gemini';

/**
 * File metadata
 */
export interface FileInfo {
  path: string;
  hash: string;
  mtime: Date;
  exists: boolean;
}

/**
 * Import result
 */
export interface ImportResult {
  success: boolean;
  sourcePath: string;
  targetPath: string;
  message?: string;
}

/**
 * Compile result
 */
export interface CompileResult {
  success: boolean;
  sourcePath: string;
  targetPaths: string[];
  warnings: string[];
  errors: string[];
}

/**
 * Merge result for conflict resolution
 */
export interface MergeResult {
  success: boolean;
  hasConflicts: boolean;
  conflictMarkers?: string;
  resolvedContent?: string;
}

/**
 * Watch event
 */
export interface WatchEvent {
  type: 'add' | 'change' | 'unlink';
  path: string;
  hash: string;
  timestamp: Date;
}

/**
 * CLI command options
 */
export interface ImportOptions {
  from: string;
}

export interface CompileOptions {
  to?: string[];
}

export interface WatchOptions {
  directory?: string;
}

export interface InitOptions {
  force?: boolean;
}
