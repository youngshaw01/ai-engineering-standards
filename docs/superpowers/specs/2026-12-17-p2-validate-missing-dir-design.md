# P2-8 validate 缺失项目目录报错收敛设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-8

## 问题

`node src/validate.mjs --project <不存在目录>` 时，校验器按缺失路径逐项报告 9 条 `MISSING_REQUIRED` 并叠加 Schema 错误；`--report text` 因代码集合含 `MISSING_REQUIRED`/`SCHEMA` 输出 `next: v2 → v3 upgrade steps — contract/migration-guide.md`，对根本原因（目录不存在）形成误导。

## 方案

1. **`src/validate.mjs` `validateConsumer` 前置守卫**：目标路径不存在或不是目录时直接返回单条 error finding：`code: "PROJECT_NOT_FOUND"`，`path: projectRoot`，message 指向契约 §12；`ok: false`，`errorCount: 1`，`warningCount: 0`，`missing`/`configErrors`/`legacy` 为空；不进入后续结构/Schema/红线检查。`--garden` 既有逻辑对不存在目录安全（跳过缺失目录）。
2. **`src/lib/report.mjs`**：迁移升级提示条件收窄为 `codes.has("SCHEMA_VERSION_V2")`；不再因 `SCHEMA` 或 `MISSING_REQUIRED` 触发。
3. **契约 §12**：error 清单登记 `PROJECT_NOT_FOUND`（单条、不展开 `MISSING_REQUIRED`）；新增 text 报告 `next` 提示输出条件说明。
4. **测试**：`tests/report-mode.test.mjs` 新增 2 用例——缺失目录仅 1 条 `PROJECT_NOT_FOUND`（text/json 两形态、无迁移提示）；非 v2 schema 错误不输出迁移提示。既有 v2 迁移提示用例保持通过。
5. **版本**：`3.15.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）。

## 非目标

- 不改 `validateLayer0` 行为；不改 `--strict` 警告提示逻辑；不调整其他 finding 码。
- 不改变 JSON 报告的既有字段形状（仅缺失目录时返回单条 finding）。
