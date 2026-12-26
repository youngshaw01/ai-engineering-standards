# Proposal — docs-p3-ai-disclosure-readonly-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`github-ai-dev-standards-top20.md` §4 差距映射
> 设计依据：`docs/superpowers/specs/2026-12-17-p3-ai-disclosure-readonly-design.md`

## Why

契约缺少 AI 贡献披露口径与生成物只读声明，提交署名、AI 参与披露与生成物修改责任无统一约定。

## What Changes

- 契约 §11.1 增「AI 贡献披露（git / svn 共用）」；§4.2 增「生成物只读声明」。
- `examples/pilot/demo-app/README.md` 增「生成物与只读」段。
- `tests/contract.test.mjs` 新增 1 守卫用例；版本升至 `3.30.0`；补 spec/plan/change 产物。

## Out of Scope

- 不实现敏感信息扫描器（另立变更）；不加机器检测 AI 参与；不提交版本控制。

## 验收标准

- [x] AC-1：契约 §11.1 定义 AI 贡献披露三条口径（禁止 AI 署名/水印、如实披露参与范围、AI 产物同样过门禁）。
- [x] AC-2：契约 §4.2 定义生成物只读声明，且 `examples/pilot/demo-app/README.md` 声明录制 JSON 为只读生成物；新增守卫测试全套通过。
- [x] AC-3：版本同步 `3.30.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 文档/契约增量；不改变校验器行为与 `schemaVersion`（`3.0.0`）。
