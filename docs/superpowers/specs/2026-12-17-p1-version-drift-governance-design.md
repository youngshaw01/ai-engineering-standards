# P1-5 版本漂移与文档治理设计

> 日期：2026-12-17 · 变更：`bugfix-p1-version-drift-governance-001` · 依据：审核报告 P1-5

## 问题

1. 版本源多处手写（`VERSION`、契约版本头、`CHANGELOG.md` 首条、自举 `.harness/project.yaml`）且无一致性校验；`AGENTS.md` 写 `v3.1 入口`、`migration-guide.md` 写 `(v3.0.0)` 已陈旧。
2. 文档死路径：`CHANGELOG.md` 3.2.0 仍指向 `changes/docs-java-engineering-skills-001/`（实际已归档 `archive/20261030-docs-java-engineering-skills-001/`）；CHANGELOG 缺 2026-10-29 两项归档记录。
3. 自举残留：`docs/knowledge/README.md:25` 仍是 `{{ADOPTED_AT}}`；`docs/rules/charter.md` 变更记录漏记 10-29/10-30。
4. 校验器不检测未替换 `{{...}}` 与文档内 `changes/` 死路径。

## 决策

| 检查 | 范围 | 级别 / 码 |
| --- | --- | --- |
| Layer 0 版本一致性 | `VERSION` vs 契约 `> **版本**：`X`` vs `CHANGELOG.md` 首条 `## [X]` vs 自举 `.harness/project.yaml standards.version` | Layer 0 error `VERSION_DRIFT` |
| 消费项目版本漂移 | `project.yaml standards.version` vs 标准库 `VERSION` | warning `STANDARDS_VERSION_DRIFT` |
| 文档死路径 | `CHANGELOG.md` + `docs/**/*.md`，跳过 `docs/superpowers/`、`docs/references/`、`docs/_legacy/` 与 `.harness/`；匹配 `.harness/workspace/changes/<change-id>` | warning `DEAD_CHANGE_PATH`（Layer 0 为 error）；若 archive 中存在 `*-<change-id>` 则 message 给出归档路径 |
| 占位符 | `AGENTS.md`、`README.md`、`CHANGELOG.md`、`.harness/project.yaml`、`.harness/README.md`、`docs/**/*.md`（跳过同上目录；Layer 0 不扫 `templates/`）；正则 `\{\{[A-Z][A-Z0-9_]*\}\}` | warning `PLACEHOLDER_UNRESOLVED`（Layer 0 为 error） |

### 边界取舍

- `docs/superpowers/` 下的历史 plan/spec 会记载创建/移动前的 `changes/...` 路径，属于过程事实，纳入死路径检查会大量误报；因此排除。CHANGELOG 与 knowledge/rules 等用户面文档才是检查对象。
- 模板文件（`templates/`）中的 `{{...}}` 是 `init`/`adopt` 替换源，Layer 0 不扫描；消费项目由 `init` 替换后若仍有残留则报 warning。
- `docs/references/` 为大厂规范摘录，含语言模板语法示例（`{{ ... }}`），排除避免误报。
- 历史归档变更不追溯；死路径只检查当前文档。

### 自举修复

- `docs/knowledge/README.md:25`：`{{ADOPTED_AT}}` → `2026-10-13`（与 `.harness/project.yaml adoptedAt` 一致）。
- `CHANGELOG.md` 3.2.0 Notes：死路径改为 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`，并补记 `20261029-feature-harness-workflow-skills-001`、`20261029-feature-harness-adopt-skill-002`。
- `docs/rules/charter.md` 变更记录补登 10-29 两项与 10-30 一项。
- `AGENTS.md`：`v3.1 入口` → `v3 入口`；`contract/migration-guide.md`：上位契约版本 `v3.0.0` → `v3`。

## 实现

- 新增 `src/lib/consistency.mjs`：`checkLayer0VersionConsistency`、`checkConsumerVersionDrift`、`checkDeadChangePaths`、`checkUnresolvedPlaceholders`。
- `src/lib/layer0.mjs` 调用 Layer 0 版本一致性与（error 级）死路径/占位符检查。
- `src/validate.mjs` 的 `validateConsumer` 调用版本漂移与 warning 级死路径/占位符检查。
- 契约 §12 登记新 finding 码与 Layer 0 复用说明。
- 测试：`tests/governance.test.mjs` 覆盖版本漂移两方向、死路径两种结果、占位符及模板不误报、自举仓库无占位符；`tests/contract.test.mjs` 补登记断言。

## 兼容性

- `schemaVersion` 保持 `3.0.0`；消费项目无配置字段变更。
- 新增消费项目 warning 在 `--strict` 下失败，属预期门禁；init 生成项目默认无这些 warning。
