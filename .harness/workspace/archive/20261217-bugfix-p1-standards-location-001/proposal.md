# Proposal — bugfix-p1-standards-location-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-9
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-standards-location-design.md`

## Why

- 消费项目模板（`AGENTS.md`、`changes/README.md`、bootstrap `COORDINATOR.md`）要求从标准库读取契约/模板，但 `.harness/project.yaml` 只记录 `standards.repository` 名称与 `standards.version`，没有本地路径。
- Agent 无法定位标准库工作副本，可能猜测路径或直接失败；缺少「路径未知先问用户」的兜底约定。

## What Changes

- `contract/project-config.schema.json`：`standards.properties` 增加可选 `location`（string, minLength 1），不加入 `required`，存量项目兼容。
- `templates/minimal/.harness/project.yaml`：新增 `location: "{{STANDARDS_LOCATION}}"`。
- `src/lib/template.mjs`：注入 `STANDARDS_LOCATION`（优先 `AI_ENGINEERING_STANDARDS_HOME`；否则相对消费项目路径或标准库绝对路径，统一正斜杠）；`src/init.mjs` / `src/adopt.mjs` 经 `applyTemplates` 自动写入。
- 模板与 Prompt：`templates/minimal/AGENTS.md`、`templates/minimal/.harness/workspace/changes/README.md`、`templates/minimal/.harness/README.md`、`templates/bootstrap/prompts/COORDINATOR.md` 写明标准库路径以 `standards.location` 为准，缺失/无法解析/路径不存在时先问用户。
- `contract/harness-contract.md` §7：`.harness/project.yaml` 职责补充 `standards.location`（可选）。
- 自举 `.harness/project.yaml`：增加 `location: "."`。
- 新增 `tests/standards-location.test.mjs`：schema 可选字段、init/adopt 生成非空 location、无未替换模板变量、提示词含 `standards.location` 与「先问用户」、旧项目缺 location 仍通过校验。
- 版本同步 `3.10.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理 P1-10..P1-13 与全部 P2。
- 不新增 CLI flag（如 `--standards-location`）；不自动探测机器上其他路径；不修改 `schemaVersion`（保持 `3.0.0`）。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`contract/project-config.schema.json` 的 `standards` 含可选 `location`（string，不在 `required`）；`templates/minimal/.harness/project.yaml` 含 `standards.location`；`init`/`adopt` 生成的 `project.yaml` 写入非空路径（正斜杠，优先 `AI_ENGINEERING_STANDARDS_HOME`）且无未替换模板变量；自举 `.harness/project.yaml` 记录 `location: "."`。
- [x] AC-2：`templates/minimal/AGENTS.md`、`templates/minimal/.harness/workspace/changes/README.md`、`templates/minimal/.harness/README.md`、`templates/bootstrap/prompts/COORDINATOR.md` 均指明以 `standards.location` 为路径来源，并写明缺失/无法解析/路径不存在时先问用户；契约 §7 同步字段职责。
- [x] AC-3：新增 `tests/standards-location.test.mjs` 覆盖 AC-1/AC-2 与存量兼容，并全部通过；全套测试通过。
- [x] AC-4：`VERSION` / 契约版本头 / `.harness/project.yaml` 同步 `3.10.0`；CHANGELOG 与 charter 记录本次变更；spec/plan 存在；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 消费项目初始化/接入后 `.harness/project.yaml` 自动带上标准库本地路径，Agent 可直接定位契约与模板；旧项目缺少该字段仍合法，可在后续补齐。
- `schemaVersion` 不变，无破坏性变更。
