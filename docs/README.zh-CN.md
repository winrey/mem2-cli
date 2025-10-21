# @mem2/cli

> 跨 AI Agent 同步记忆

[![npm version](https://badge.fury.io/js/%40mem2%2Fcli.svg)](https://www.npmjs.com/package/@mem2/cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**@mem2/cli** 是一个命令行工具,用于在不同平台之间同步 AI Agent 记忆文件,实现 Claude Code、Cursor、Codex、Gemini 等 AI 编码助手之间的无缝协作。

[English](../README.md) | [MEMORY.md 规范](./MEMORY_SPEC.md)

## 特性

- 🔄 **双向同步**: 在 MEMORY.md、CLAUDE.md 和 AGENTS.md 格式之间转换
- 👀 **监听模式**: 实时自动同步格式间的变更
- 📦 **模块化内容**: 支持 `@import` 语法组织大型记忆文件
- 🎯 **智能冲突解决**: 检测并帮助解决同时变更
- 🚫 **灵活忽略规则**: 支持 `.gitignore`、`.mem2ignore` 和自定义模式
- 🎨 **美观 CLI**: 彩色交互式提示,直观的用户体验
- 🔧 **可配置**: 通过 `.mem2rc.json` 进行广泛配置

## 为什么需要 @mem2/cli?

不同的 AI 编码助手使用不同的记忆格式:
- **Claude Code** 使用具有层级记忆的 `CLAUDE.md`
- **Cursor、Codex、Gemini** 使用遵循 agents.md 标准的 `AGENTS.md`

**@mem2/cli** 引入了 **MEMORY.md** 作为统一的中间格式,它可以:
- 在平台之间无缝转换
- 通过 `@import` 支持模块化内容组织
- 作为项目 AI 记忆的单一事实来源

## 安装

```bash
# 全局安装
npm install -g @mem2/cli

# 或使用 npx(无需安装)
npx @mem2/cli --help
```

## 快速开始

### 1. 初始化

```bash
cd your-project
mem2 init
```

这会创建 `.mem2rc.json` 配置文件并检测现有记忆文件。

### 2. 导入现有记忆

如果你已有 `CLAUDE.md` 或 `AGENTS.md`:

```bash
# 从 CLAUDE.md 导入
mem2 import --from CLAUDE.md

# 从 AGENTS.md 导入
mem2 import --from AGENTS.md
```

这会将现有文件转换为 `MEMORY.md`。

### 3. 编译到目标格式

```bash
# 编译到 AGENTS.md 和 CLAUDE.md(默认)
mem2 compile

# 编译到特定格式
mem2 compile --to AGENTS.md
mem2 compile --to CLAUDE.md AGENTS.md

# 使用格式别名
mem2 compile --to codex gemini claude
```

### 4. 监听模式

启用自动同步:

```bash
mem2 watch

# 监听特定目录
mem2 watch ./docs
```

监听模式会:
- 自动生成缺失的文件
- 在 MEMORY.md ↔ CLAUDE.md ↔ AGENTS.md 之间同步变更
- 检测并帮助解决冲突

## 使用方法

### 命令

#### `mem2 init`

在当前目录初始化配置。

```bash
mem2 init [options]

选项:
  -f, --force    覆盖现有配置
```

#### `mem2 import`

将 CLAUDE.md 或 AGENTS.md 导入到 MEMORY.md。

```bash
mem2 import --from <source>

选项:
  --from <source>    源文件 (CLAUDE.md, AGENTS.md, codex, gemini)
```

**示例:**
```bash
mem2 import --from CLAUDE.md
mem2 import --from AGENTS.md
mem2 import --from codex      # AGENTS.md 的别名
```

#### `mem2 compile`

将 MEMORY.md 编译到目标格式。

```bash
mem2 compile [options]

选项:
  --to <targets...>    目标格式 (CLAUDE.md, AGENTS.md, codex, gemini)
```

**示例:**
```bash
mem2 compile                          # 使用默认目标
mem2 compile --to AGENTS.md           # 单个目标
mem2 compile --to CLAUDE.md AGENTS.md # 多个目标
mem2 compile --to codex gemini        # 格式别名
```

#### `mem2 watch`

监听并自动同步记忆文件。

```bash
mem2 watch [directory]

参数:
  directory    要监听的目录(默认为当前目录)
```

**示例:**
```bash
mem2 watch           # 监听当前目录
mem2 watch ./docs    # 监听特定目录
```

## 配置

创建 `.mem2rc.json` 文件自定义行为:

```json
{
  "import": {
    "autoGitignore": "ask"
  },
  "compile": {
    "defaultTargets": ["AGENTS.md", "CLAUDE.md"],
    "expandImportsInAgents": true,
    "importPosition": "append",
    "strictMode": false
  },
  "watch": {
    "autoConvert": true,
    "defaultIgnore": [
      "node_modules/**",
      ".git/**",
      "dist/**",
      "build/**"
    ],
    "additionalIgnore": [],
    "excludeGitignored": true,
    "onConflict": "ask"
  },
  "gitignore": {
    "recommendIgnoreCompiled": "ask"
  }
}
```

### 配置选项

#### `import.autoGitignore`
- `"ask"` (默认): 提示用户创建/更新 .gitignore
- `"auto"`: 自动添加编译文件到 .gitignore
- `"never"`: 不修改 .gitignore

#### `compile.defaultTargets`
`mem2 compile` 命令的默认格式。

#### `compile.expandImportsInAgents`
- `true` (默认): 编译到 AGENTS.md 时解析 @import 语句
- `false`: 保持 @import 语句原样

#### `compile.importPosition`
- `"append"` (默认): 在末尾添加导入内容
- `"inline"`: 在声明处替换 @import 为内容

#### `compile.strictMode`
- `false` (默认): 对缺失导入发出警告但继续
- `true` : 如果导入无法解析则编译失败

#### `watch.autoConvert`
- `true` (默认): 自动转换 CLAUDE.md/AGENTS.md 到 MEMORY.md
- `false`: 先询问用户

#### `watch.onConflict`
- `"ask"` (默认): 提示用户解决冲突
- `"memory-priority"`: 始终使用 MEMORY.md 作为源
- `"pause"`: 遇到冲突时停止监听

## MEMORY.md 格式

MEMORY.md 是带有可选 `@import` 语法的标准 Markdown:

```markdown
# 我的项目

## 概述
项目的简要描述...

## 开发设置
@docs/setup.md

## 代码风格
- 使用 TypeScript
- 遵循 ESLint 规则
- 为新功能编写测试

## API 文档
@docs/api/README.md
```

### @import 语法

- **相对路径**: `@docs/file.md` (相对于 MEMORY.md)
- **绝对路径**: `@/docs/file.md`
- **嵌套导入**: 最多 5 层深度
- **代码块保护**: ` ``` ` 或 `` ` `` 中的导入不会被执行

完整详情请参见 [MEMORY.md 规范](./MEMORY_SPEC.md)。

## 忽略文件

### `.mem2ignore`

创建 `.mem2ignore` 文件从监听模式中排除目录:

```
# 忽略构建输出
dist/
build/
out/

# 忽略依赖
node_modules/
vendor/

# 忽略临时文件
*.tmp
.cache/
```

语法与 `.gitignore` 兼容。

### `.gitignore` 集成

默认情况下,mem2 遵循 `.gitignore` 模式(可通过 `watch.excludeGitignored` 配置)。

**特殊处理**: 即使 `.gitignore` 包含 `CLAUDE.md` 或 `AGENTS.md`,mem2 仍会监听这些文件。

## 平台支持

| 平台 | 格式 | 支持 |
|------|------|------|
| Claude Code | CLAUDE.md | ✅ |
| Cursor | AGENTS.md | ✅ |
| OpenAI Codex | AGENTS.md | ✅ |
| Google Gemini | AGENTS.md | ✅ |
| 自定义 | MEMORY.md | ✅ |

## 示例

### 基础项目

**MEMORY.md**:
```markdown
# React 应用

## 技术栈
- React 18
- TypeScript
- Vite

## 开发
\`\`\`bash
npm install
npm run dev
\`\`\`
```

### 模块化项目

**MEMORY.md**:
```markdown
# 企业应用

## 概述
@docs/overview.md

## 设置
@docs/setup.md

## 架构
@docs/architecture.md
```

### 使用监听模式

```bash
# 终端 1: 启动监听模式
mem2 watch

# 终端 2: 编辑 MEMORY.md
vim MEMORY.md

# AGENTS.md 和 CLAUDE.md 自动更新!
```

## 最佳实践

1. **使用 MEMORY.md 作为事实来源**: 编辑 MEMORY.md,让 mem2 同步到其他格式
2. **在 git 中忽略编译文件**: 将 `AGENTS.md` 和 `CLAUDE.md` 添加到 `.gitignore`
3. **模块化大文件**: 使用 `@import` 将内容分解为逻辑部分
4. **开发时启用监听模式**: 自动同步省去手动编译步骤
5. **配置冲突解决**: 根据工作流设置 `watch.onConflict`

## 故障排除

### 导入错误

如果看到导入警告:
```bash
# 检查导入的文件是否存在
ls -la docs/

# 启用严格模式以在错误时失败
# 编辑 .mem2rc.json: "strictMode": true
```

### 监听模式未检测到变更

```bash
# 检查忽略模式
cat .mem2ignore
cat .gitignore

# 确保文件未被忽略
mem2 watch --verbose  # (计划中的功能)
```

### 监听时的冲突

在 `.mem2rc.json` 中配置行为:
```json
{
  "watch": {
    "onConflict": "memory-priority"  // 或 "ask", "pause"
  }
}
```

## 贡献

欢迎贡献!请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解指南。

## 许可证

MIT © [mem2](https://github.com/mem2)

## 链接

- [GitHub 仓库](https://github.com/mem2/cli)
- [npm 包](https://www.npmjs.com/package/@mem2/cli)
- [MEMORY.md 规范](./MEMORY_SPEC.md)
- [英文文档](../README.md)
- [问题跟踪](https://github.com/mem2/cli/issues)

## 相关项目

- [agents.md](https://agents.md/) - AI 编码代理的开放格式
- [Claude Code](https://docs.claude.com/en/docs/claude-code) - Anthropic 的 AI 编码助手

---

用 ❤️ 为 AI 编码社区制作
