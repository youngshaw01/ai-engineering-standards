# P2-1 JSON Schema 未支持子形态 fail-closed 设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-1

## 问题

`src/lib/json-schema.mjs` 顶层未知关键字已 fail-closed，但两种已声明关键字的子形态仍被静默忽略：

- `items` 为数组（tuple 形式）时既不报不支持，也不校验元素；
- `additionalProperties` 为对象（schema 形式）时既不报不支持，也不校验额外属性。

契约 §9 要求未实现的 JSON Schema 关键字 fail-closed，不得静默忽略。

## 方案

1. **`collectUnsupportedSchemaKeywords`**：
   - `items` 存在时必须是普通对象 schema；数组/布尔/null 等非对象形态记为不支持；
   - `additionalProperties` 存在时必须是布尔值；对象等 schema 形态记为不支持。
2. **`validateJsonSchema`**：根入口（`pointer === "$"`）先调用 `assertSchemaSupported`，保证直接调用校验函数时同样 fail-closed。
3. **契约 §9**：措辞补充「关键字或子形态（如数组型 `items`、对象型 `additionalProperties`）」。
4. **测试**：`tests/schema-validation.test.mjs` 新增 2 用例，断言上述两种子形态在 `collectUnsupportedSchemaKeywords` / `assertSchemaSupported` / `validateAgainstSchema` 均被拒绝。
5. **版本**：`3.22.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）。

## 非目标

- 不实现 JSON Schema 数组型 `items` 或对象型 `additionalProperties` 的验证语义；
- 不改 `contract/project-config.schema.json` 结构与 `schemaVersion`（`3.0.0`）；
- 不处理其他 P2 项。
