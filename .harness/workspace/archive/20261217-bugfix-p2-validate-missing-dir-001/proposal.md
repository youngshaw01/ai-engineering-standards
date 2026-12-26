# Proposal — bugfix-p2-validate-missing-dir-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-8
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-validate-missing-dir-design.md`

## Why

`validate --project <不存在目录>` 把目录不存在展开为 9 条 `MISSING_REQUIRED` 叠加 Schema 错误，并在 text 报告输出 v2 → v3 迁移提示，误导用户去执行不相关的迁移步骤。

## What Changes

- `src/validate.mjs` `validateConsumer` 前置目录存在性守卫：不存在/非目录时仅返回一条 `PROJECT_NOT_FOUND` error（`errorCount: 1`，无 `missing`/`configErrors`）。
- `src/lib/report.mjs`：v2 → v3 迁移提示仅在 findings 含 `SCHEMA_VERSION_V2` 时输出。
- 契约 §12 登记 `PROJECT_NOT_FOUND` 与 text 报告 `next` 提示输出条件。
- `tests/report-mode.test.mjs` 新增 2 用例；版本同步 `3.15.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改 Layer 0 校验、`--strict` 警告提示逻辑与其他 finding 码。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`validate --project <不存在目录>` 仅报告 1 条 error `PROJECT_NOT_FOUND`，无 `MISSING_REQUIRED` / `SCHEMA`，退出码 1；JSON 报告 `findings.length === 1`、`errorCount === 1`，text 报告显示 `findings: 1 error(s), 0 warning(s)`。
- [x] AC-2：`--report text` 的 `next: v2 → v3 upgrade steps — contract/migration-guide.md` 仅在 `SCHEMA_VERSION_V2` 存在时输出；缺失目录与非 v2 schema 错误均不输出；v2 项目仍输出升级提示。
- [x] AC-3：契约 §12 已登记 `PROJECT_NOT_FOUND` 与 `next` 提示条件；`tests/report-mode.test.mjs` 新增 2 用例且通过；版本同步 `3.15.0`；三项门禁通过并归档（verify 逐条引用 AC）。

## Impact

- 行为仅影响目标目录不存在的失败路径与 text 报告提示条件；合法项目与 v2 项目校验结果不变。
- `schemaVersion` 保持 `3.0.0`；无新增依赖。
