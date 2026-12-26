# Proposal — bugfix-p1-version-drift-governance-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-5
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-version-drift-governance-design.md`

## Why

- 版本口径漂移：`VERSION`、契约版本头、`CHANGELOG.md` 首条、自举 `.harness/project.yaml` 各自手写，缺一致性校验；`AGENTS.md` 仍写 "v3.1 入口"，`migration-guide.md` 仍写 "(v3.0.0)"。
- 文档死路径：`CHANGELOG.md` 3.2.0 指向 `.harness/workspace/changes/docs-java-engineering-skills-001/`，实际已归档为 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`；CHANGELOG 缺 2026-10-29 两项归档记录。
- 自举占位符：`docs/knowledge/README.md` 残留 `{{ADOPTED_AT}}`；`docs/rules/charter.md` 变更记录漏记 10-29 / 10-30 归档变更。
- 校验器不检测未替换 `{{...}}` 占位符，也不检查文档中的 `changes/` 死路径。

## What Changes

- 新增 `src/lib/consistency.mjs`：
  - Layer 0 版本一致性：`VERSION` vs 契约版本头 vs `CHANGELOG.md` 首条 vs 自举 `project.yaml.standards.version`，不一致报 error `VERSION_DRIFT`。
  - 消费项目版本漂移：`project.yaml.standards.version` vs 标准库 `VERSION`，不一致报 warning `STANDARDS_VERSION_DRIFT`。
  - 文档 `changes/` 死路径检查：扫描 `CHANGELOG.md` 与 `docs/**/*.md`（跳过 `docs/superpowers/`、`docs/references/`、`docs/_legacy/` 与 `.harness/`），引用不存在于 `changes/` 的变更 ID 时，若可匹配到归档则提示归档路径，否则提示不存在，warning `DEAD_CHANGE_PATH`（Layer 0 自检为 error）。
  - 未替换占位符检查：扫描 `AGENTS.md`、`README.md`、`CHANGELOG.md`、`.harness/project.yaml`、`.harness/README.md`、`docs/**/*.md`（跳过同上前缀；Layer 0 不扫描 `templates/` 以免模板占位符误报），命中 `{{UPPER_CASE}}` 报 `PLACEHOLDER_UNRESOLVED`（消费项目 warning，Layer 0 自检 error）。
- 接入 `src/lib/layer0.mjs` 与 `src/validate.mjs`；契约 §12 登记新 finding code 与检查范围。
- 修复自举遗留：替换 `docs/knowledge/README.md` 占位符为 `2026-10-13`；修正 CHANGELOG 死路径；CHANGELOG 补记 2026-10-29 两项归档变更；charter 变更记录补登；`AGENTS.md` / `migration-guide.md` 去除陈旧版本字样。
- 测试新增：版本漂移（Layer 0 与消费项目）、`changes/` 死路径（归档提示/不存在）、未替换占位符（自举清理、模板占位符不误报）。
- 同步版本 `3.6.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理 P1-6..P1-13 与全部 P2。
- 不修改 `schemaVersion`（保持 `3.0.0`）；不迁移 `/references` 大厂规范正文。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`checkLayer0VersionConsistency` 对 `VERSION` / 契约版本头 / CHANGELOG 首条 / 自举 `project.yaml` 一致性报 error `VERSION_DRIFT`；`checkConsumerVersionDrift` 对消费项目版本漂移报 warning `STANDARDS_VERSION_DRIFT`。
- [x] AC-2：`checkDeadChangePaths` 覆盖 `CHANGELOG.md` 与 `docs/**/*.md`（排除 `docs/superpowers/`、`docs/references/`、`docs/_legacy/` 与 `.harness/`），能区分「已归档路径提示」与「不存在」；`checkUnresolvedPlaceholders` 检测未替换 `{{...}}` 且 Layer 0 不误报 `templates/`。
- [x] AC-3：自举遗留修复完成：`docs/knowledge/README.md` 占位符替换；CHANGELOG 死路径修正并补记 2026-10-29 归档；charter 补登；`AGENTS.md` / `migration-guide.md` 陈旧版本字样更新；契约 §12 登记新码。
- [x] AC-4：新增测试覆盖上述检查并全部通过；`VERSION` / 契约版本头 / `project.yaml` 同步 `3.6.0`；CHANGELOG/charter 记录本次变更；spec/plan 存在；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 新增治理检查后，Layer 0 自检可拦截版本漂移/死路径/占位符；消费项目新增 warning（`--strict` 需修复）。
- 自举仓库清理后可零 warning 通过；消费项目配置 Schema 与必填结构不变。
