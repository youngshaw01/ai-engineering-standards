# Verify — bugfix-p2-validate-missing-dir-001

> 验证日期：2026-12-17 · 版本：`3.15.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-8

## 变更内容概览

- `src/validate.mjs`：`validateConsumer` 对目标目录不存在/非目录前置守卫，仅返回 1 条 `PROJECT_NOT_FOUND` error，不再展开 `MISSING_REQUIRED` 与 Schema 错误。
- `src/lib/report.mjs`：text 报告 `next: v2 → v3 upgrade steps — contract/migration-guide.md` 仅在 findings 含 `SCHEMA_VERSION_V2` 时输出。
- 契约 §12：登记 `PROJECT_NOT_FOUND`（单条、不展开）与 text 报告 `next` 提示条件。
- `tests/report-mode.test.mjs`：新增 2 用例（缺失目录单条报错无迁移提示；非 v2 schema 错误无迁移提示）；既有 v2 迁移提示用例保持通过。
- 版本同步 `3.15.0`；spec/plan/proposal/tasks/verify 齐全。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`selfHosting: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | `ok: true`，`errorCount: 0`，`warningCount: 0` |
| `node --test` | 0 | `tests 143 / pass 143 / fail 0` |
| `node --test tests/report-mode.test.mjs tests/v2-to-v3.test.mjs` | 0 | 11 pass / 0 fail（含新增 2 用例） |

## 人工核查（逐条 AC）

- **AC-1（缺失目录单条报错）**：已验证。`tests/report-mode.test.mjs` 用例「missing project directory reports one PROJECT_NOT_FOUND error without migration hint」断言 text 报告含 `PROJECT_NOT_FOUND`、`findings: 1 error(s), 0 warning(s)`、不含 `MISSING_REQUIRED`；JSON 报告 `findings.length === 1`、`code === PROJECT_NOT_FOUND`、`errorCount === 1`；退出码 1。通过。
- **AC-2（迁移提示收窄）**：已验证。`src/lib/report.mjs` 条件改为 `codes.has("SCHEMA_VERSION_V2")`；新增用例断言缺失目录与非 v2 schema 错误（`vcs: "hg"`）均不输出 `next: v2 → v3 upgrade steps`；既有「error reports point v2 projects at the migration guide」与 v2-to-v3 用例仍通过。通过。
- **AC-3（契约、测试、版本、门禁与归档）**：已验证。契约 §12 error 清单含 `PROJECT_NOT_FOUND` 与 `next` 提示条件；`tests/report-mode.test.mjs` 新增 2 用例通过；`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md` 顶部 `[3.15.0]`、`docs/rules/charter.md` 均为 `3.15.0`；三项门禁退出码 0（143 pass）；归档至 `.harness/workspace/archive/20261217-bugfix-p2-validate-missing-dir-001/` 并复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作（遵循用户规则禁止自动提交）。
- `--garden` 对缺失目录跳过既有逻辑未改动，仅以现有测试集回归覆盖。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（143/143）。
