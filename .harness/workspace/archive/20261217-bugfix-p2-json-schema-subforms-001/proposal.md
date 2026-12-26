# Proposal — bugfix-p2-json-schema-subforms-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-1
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-json-schema-subforms-design.md`

## Why

`src/lib/json-schema.mjs` 对数组型 `items`、对象型 `additionalProperties` 静默忽略，违背契约 §9 fail-closed 约定，可能放行未校验的配置结构。

## What Changes

- `src/lib/json-schema.mjs`：`collectUnsupportedSchemaKeywords` 识别并拒绝上述两种不支持子形态；`validateJsonSchema` 根入口调用 `assertSchemaSupported`。
- 契约 §9 补充「关键字或子形态」fail-closed 措辞。
- `tests/schema-validation.test.mjs` 新增 2 个负向用例；版本升至 `3.22.0`；补 spec/plan/change 产物。

## Out of Scope

- 不实现数组型 `items` / 对象型 `additionalProperties` 验证语义；不改配置 Schema 与 `schemaVersion`；不处理其他 P2 项；不提交版本控制。

## 验收标准

- [x] AC-1：数组型 `items` 与对象型 `additionalProperties` 在 `collectUnsupportedSchemaKeywords` 与 `assertSchemaSupported` 中被显式拒绝（fail-closed），`validateAgainstSchema` 同样抛错。
- [x] AC-2：契约 §9 明确未实现关键字或子形态须 fail-closed；`tests/schema-validation.test.mjs` 新增 2 用例且全套测试通过。
- [x] AC-3：版本同步 `3.22.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 失败关闭行为增强；不改变现有 `project-config.schema.json` 的校验结果与 `schemaVersion`（`3.0.0`）。
