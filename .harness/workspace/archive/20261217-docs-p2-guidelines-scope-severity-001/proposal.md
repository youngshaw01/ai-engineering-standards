# Proposal — docs-p2-guidelines-scope-severity-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-5
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-guidelines-scope-severity-design.md`

## Why

`coding-agent-guidelines.md` 将语言/技术栈特定条款写作未限定范围的 MUST，且 Critical 定义与规则型 skill `java-code-review` 的 RV-03 不一致。

## What Changes

- §4 增加适用范围标注；§4.2/§4.7/§4.8 限定语言/技术栈范围；§5.4 Critical 对齐并注明与 RV-03 口径差异。
- `tests/contract.test.mjs` 新增 1 守卫用例；版本升至 `3.26.0`；补 spec/plan/change 产物。

## Out of Scope

- 不修改 `review-rules.md` 与参考库 non-normative 定位；不处理 P2-6 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：guidelines §4 有适用范围标注；§4.2 LF、§4.7 数据库/ORM、§4.8 测试目录均标注适用技术栈或项目约定优先。
- [x] AC-2：§5.4 Critical 与 RV-03 一致并注明口径差异（采用 `java-code-review` 时以 RV-03 为准）；`tests/contract.test.mjs` 新增用例锁定，全套测试通过。
- [x] AC-3：版本同步 `3.26.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 参考文档措辞澄清；不改变规则型 skill 判定与 `schemaVersion`（`3.0.0`）。
