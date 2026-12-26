# Adoption Contract v2

> 上位：[harness-contract.md](harness-contract.md)

## 1. 命令

```bash
node src/adopt.mjs --project <repo-root> [--dry-run] [--force] [--acknowledge-legacy]
```

与 `init` 使用同一模板列表；**语义**为「已有仓库首次接入」。

## 2. 冲突（默认）

| 已存在 | 行为 |
| --- | --- |
| `AGENTS.md` | `CONFLICT_EXISTS`，跳过 |
| `.harness/project.yaml` | 跳过 |
| `.harness/README.md` | 跳过 |
| `.harness/workspace/` | 不存在则创建；存在则不删改内容 |

`--dry-run`：只输出 JSON 计划，不写盘。

`--force`：默认不覆盖已存在文件；仅当用户明确确认时可用 `--force` 覆盖**模板列表内**已存在文件，不得触碰业务目录。与 `harness-contract.md` §11 一致。

### 2.1 预检（`preflight`）

`init` / `adopt` / `adopt --dry-run` 输出均含 `preflight.thickAiRules`：对已有 AI 规则适配层文件（`AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md`，>60 行或含 L0–L5 特征）在接入前给出预计失败项：

- `wouldFail`: `REDLINE_THICK_AI_RULES`（与 `validate` 同一检测 `inspectThickAiRules`）
- `reasons`: 命中原因（行数 / 特征模式）
- `remediation`: 整改指引（改写为 ≤60 行薄指针）
- `pointerTemplate`: 薄指针模板片段，来源 [`templates/adapters/thin-ai-rules.md`](../templates/adapters/thin-ai-rules.md)

`preflight.agentsMd`：对已有 `AGENTS.md`（根与嵌套）复用 `validate` 同源检查（`findAgentsFindings`），输出 `Array<{ path, code, message }>` 缺口列表（`AGENTS_MISSING_SECTION` / `AGENTS_VALIDATE_CMD_MISSING` / `AGENTS_TOO_LONG` / `AGENTS_LINK_DEAD`）；文件不存在或无缺口时为空数组。

`adopt` **不**自动改写或删除这些文件，也不因预检命中改变退出码。

### 2.2 写盘边界（`UNSAFE_PATH`）

`init`/`adopt` 在写盘前对 `TEMPLATE_FILES` 目标路径逐级 `lstat`：任一分量为 symlink/junction（无论指向项目内或项目外），或 `realpath` 越出规范化项目根，即返回 `UNSAFE_PATH`（退出码 1）且不写任何文件；`--dry-run` 同样拒绝告警。不扫描业务目录，不改变冲突/legacy/VCS 退出码。

## 3. v1 残留（信息 / 阻断）

| 信号 | 代码 | 默认 |
| --- | --- | --- |
| `.harness/harness.yaml` | `LEGACY_V1_HARNESS_YAML` | adopt 退出码 **3**，除非 `--acknowledge-legacy` |
| `project.yaml` 含 `apiVersion: harness.blueprint/v1` | `LEGACY_V1_BLUEPRINT` | 同上 |
| `project.json`（v2 过渡格式） | `LEGACY_V2_JSON` | 警告，不阻断 |

**不得**自动删除或合并 v1 树。

> v2（`schemaVersion: 2.0.0`）项目升级到 v3：见 [`migration-guide.md`](migration-guide.md)。

## 4. SVN

- 存在 `.svn/` 时，`init`/`adopt` 默认 `vcs: svn`（可用 `--vcs git` 覆盖）。  
- 存在 `.git/` 时，默认 `vcs: git`。  
- 两者并存：退出码 **4**，要求 `--vcs` 显式指定。

### 4.1 提交编码约定（防中文日志损坏）

| 执行者 | 环境 | 命令 |
| --- | --- | --- |
| AI | UTF-8 / 无 locale shell | `svn commit -F <UTF-8 文件> --encoding UTF-8`（文件无 BOM） |
| 人 | GBK 控制台 | `svn commit -m "..." --encoding gbk` |

- 两种**已实测损坏**的模式（Project-A r16389/r16390 实证）：
  - AI 环境内联中文参数 + `--encoding gbk` → 日志中文变字面 `?`；
  - AI 无 locale shell 用 `-F UTF-8 文件` **不带** `--encoding` → 客户端按 Latin-1 误读，日志双重编码损坏（`æŠ½å–` 型）。文件内容不受影响（走字节流），仅日志消息损坏。
- **验证通过记录**（Project-B r16392/r16393、Project-C r16394/r16395）：AI 路径 `-F <UTF-8 文件> --encoding UTF-8` 跨项目端到端验证通过，日志中文均经 `svn log -r <REV> --xml` 字节级核验无损，覆盖多行中文消息、`--targets` 批量提交（22 paths）、move 结构调度混合等场景；约定确立后未再出现损坏，视为稳定可用。
- 已损坏日志的修复需 `svn propset --revprop -r <REV> svn:log -F <UTF-8 文件> --encoding UTF-8`，且服务器须启用 pre-revprop-change hook（否则 `E175008` 拒绝）。

## 5. 验收

- [ ] `adopt --dry-run` 可审阅  
- [ ] 重复 adopt 幂等（冲突退出 2）  
- [ ] 未移动 `src/`、`java/` 等业务目录  

## 6. 职责边界（adopt 与 validate）

adopt 负责**现状发现**：只检测会阻塞接入的 v1 配置信号（§3 表），**不**检查 `FORBIDDEN_LEGACY_PATHS`（`.harness/rules`、`.harness/skills`、`.harness/knowledge`、`.harness/wiki`、`.standards`）。

禁止路径属于**合规判定**，由 `validate` 负责：存在即 `forbidden path` 失败。

原因：禁止路径不阻塞文件生成（生成物仅 `AGENTS.md` / `project.yaml` / `README.md` / `workspace/`），接入阶段允许其存在，由人工决定迁移或清理；`validate` 阶段强制判定合规。二者退出策略不同，属有意设计，由测试 `tests/forbidden-paths.test.mjs` 锁定。
