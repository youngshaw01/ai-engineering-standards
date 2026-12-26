# AGENTS.md 通用标准与安全编辑底线设计

> 日期：2026-12-26 · 版本目标：`3.32.0` · 变更单元：`feature-agents-md-safety-floor-001`
> 依据：GitHub 调研（AGENTS.md 开放格式 / OpenAI Harness / Anthropic Claude Code / ETH AGENTS.md 评估）与当前契约差距分析（`contract/harness-system-design.md` §7、§10 backlog 4）。

## 问题

1. `AGENTS.md` 只有“存在性”校验：契约 §8 仅要求指向路径，`validate` 不检查必需章节、可执行验证命令、长度与链接；存量项目接入时旧的长篇 `AGENTS.md` 无任何提示。
2. 验证证据靠文本弱检查：`verify.md` 只要出现 AC 编号即通过，不要求结论段存在，也不检查 AC 行的结论/证据是否为空；归档时 `tasks.md` 可残留未勾选任务。
3. 安全编辑底线仍是文本约定：禁止删除/弱化测试、跳过钩子、关闭检查以“通过”只在非 SSOT 参考文档；AI 适配层红线未覆盖 `.github/copilot-instructions.md`、`GEMINI.md`；文档死链无机器检查。
4. 通用模板缺少 `Commands` / `Boundaries` / `Map` 与项目宪法起始模板；新项目起点低于交付下限。

## 方案

### 1. 契约 §8 重写为通用 AGENTS.md 规格（warning 级机器校验）

- 必需内容（固定标题 `## Commands` / `## Workflow` / `## Boundaries` / `## Map`，章节不得为空；另要求身份/入口声明）：
  - `Commands`：构建/测试/lint 等可执行命令 + 项目校验命令（含 `validate.mjs --project .`）；
  - `Workflow`：变更单元工作流入口；
  - `Boundaries`：Always / Ask first / Never 三档（Never 覆盖密钥、手改生成物、删/弱化测试、绕过门禁、未确认破坏性操作）；
  - `Map`：指向 `project.yaml`、workspace changes README、`docs/knowledge/README.md`、`docs/rules/README.md` 与 charter（存在时）。
- 禁止写仓库概览/长教程/复制契约正文；禁止未经人工审校的自动生成。
- 长度：SHOULD 50–120 行；>120 报 warning `AGENTS_TOO_LONG`（非 error），与 §7 口径对齐。
- 嵌套 `AGENTS.md`：只增不冲突；同样受长度与死链检查。
- 新 finding（warning，`--strict` 失败）：`AGENTS_MISSING_SECTION`、`AGENTS_VALIDATE_CMD_MISSING`、`AGENTS_TOO_LONG`、`AGENTS_LINK_DEAD`。
- `adopt` / `init` 预检新增 `preflight.agentsMd`（与 `validate` 同源），不自动改写已有 AGENTS.md。

### 2. 验证与归档底线（warning，含历史祖父口径）

- 进行中 change 的 `verify.md`：必须有非空 `## 结论`（`VERIFY_CONCLUSION_MISSING`）；`## 人工核查` 中每个 `AC-<n>` 行须有非空「结论」「证据」列（`VERIFY_EVIDENCE_MISSING`）。
- 归档 change：`tasks.md` 不得残留未勾选任务（`ARCHIVE_TASKS_UNCHECKED`）。
- **祖父口径**：上述归档检查与对归档 change 的 verify 校验仅适用于归档目录日期前缀 ≥ `20261226`（`SAFETY_FLOOR_EFFECTIVE_DATE`）的 change；历史归档不追溯。
- 契约 §4 新增验证真实性/安全编辑底线条款；`templates/change/verify.md` 补充证据要求，`templates/change/retro.md` 新增「AI 协作复盘 / 规则回写」表；`--garden` 新增 `GARDEN_RETRO_AI_REVIEW_MISSING`（info 级）。

### 3. 模板与通用入口

- `templates/minimal/AGENTS.md` 升级为标准骨架（含 `standards.location` + `先问用户` 兜底与 `validate.mjs --project . --strict` 校验命令）；本仓库根 `AGENTS.md` 同步升级为参考实现。
- 新增 `templates/minimal/docs/rules/charter.md` 起始模板并加入 `TEMPLATE_FILES`（init/adopt 生成；已存在按保守默认跳过）；契约 §5.4 登记。
- `templates/minimal/docs/rules/README.md` 标注 charter 由 init 生成（保持 SVN 文案行不变）。

### 4. 文档健康与 AI 适配层扩容

- 新增 `DOC_DEAD_LINK`（warning）：`README.md`、`docs/knowledge/**/*.md`、`docs/rules/**/*.md` 中相对 markdown 链接死链；忽略代码块、外链、锚点、绝对路径与占位符；`docs/superpowers/`、`docs/references/`、`docs/_legacy/` 不在范围。
- `AI_RULE_FILES`（红线 2）增加 `.github/copilot-instructions.md`、`GEMINI.md`；同步契约 §6、`adoption-contract` §2.1、`README` 预检说明与薄指针模板提示。
- 契约 §12 登记全部新 code；`migration-guide.md` 补 3.31 → 3.32 升级指引；`README.md` 补「通用 AGENTS.md 与安全编辑底线」摘要。

## 非目标

- 不修改 `schemaVersion`（仍为 `3.0.0`）与 `project.yaml` 字段；不改 `init`/`adopt`/`validate` 命令行参数与退出码语义。
- 不新增目录/不引入多工具适配器树/不做跨仓库索引；不自动改写存量 `AGENTS.md` 或既有归档。
- 不将 `docs/references/` 参考规范提升为 SSOT；不新增依赖；不执行版本控制提交。

## 兼容性与验证

- 新 warning 在 `--strict` 下使旧项目失败：由 `migration-guide.md` 给出升级步骤；归档历史由日期祖父条款保护。
- 测试：新增 `tests/agents-md.test.mjs` 覆盖 AGENTS 检查、preflight、verify/tasks 底线、祖父归档、死链、AI 适配层扩容；更新 `tests/v31-intent-evidence.test.mjs` 合法 verify fixture 与 `tests/contract.test.mjs` 登记断言。
- 三项门禁：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test` 必须退出码 0；版本五处同步 `3.32.0`。
