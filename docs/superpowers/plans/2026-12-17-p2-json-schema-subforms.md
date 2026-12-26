# P2-1 JSON Schema 未支持子形态 fail-closed 实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p2-json-schema-subforms-design.md`

- [x] `src/lib/json-schema.mjs`：不支持子形态检测 + `validateJsonSchema` 根入口支持性校验
- [x] `tests/schema-validation.test.mjs`：新增数组型 `items`、对象型 `additionalProperties` 负向用例
- [x] 契约 §9：补充关键字或子形态 fail-closed 措辞
- [x] 版本升至 `3.22.0` 并同步五处版本文件
- [x] 运行三项门禁、写 verify、归档并复验
