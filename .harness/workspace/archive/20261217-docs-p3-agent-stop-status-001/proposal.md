# Proposal — docs-p3-agent-stop-status-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`github-ai-dev-standards-top20.md` §4 差距映射「停止条件与任务状态机」
> 设计依据：`docs/superpowers/specs/2026-12-17-p3-agent-stop-status-design.md`

## Why

change 模板缺少 NEEDS_DECISION 状态与停止条件，Agent 遇歧义/越权/高危/验证反复失败时无收敛约定。

## What Changes

- 契约 §4.2 / §4.3 新增状态标记、停止条件与恢复规则。
- `templates/change/proposal.md` 增 `blocked (NEEDS_DECISION)` 与「阻塞说明」段；`tasks.md` 增 `[阻塞]` 约定。
- `tests/v3-workflow-structure.test.mjs` 新增 1 守卫用例；版本升至 `3.29.0`；补 spec/plan/change 产物。

## Out of Scope

- 不加机器校验状态字段；不改 verify 模板三段（已存在）；不处理 AI 披露与敏感信息扫描；不提交版本控制。

## 验收标准

- [x] AC-1：契约 §4.3 定义状态标记（含 `blocked (NEEDS_DECISION)`）、停止条件列表与恢复规则；§4.2 proposal 行同步。
- [x] AC-2：proposal 模板含 `blocked (NEEDS_DECISION)` 状态与「阻塞说明」段（待决问题/已尝试/建议选项）；tasks 模板含 `[阻塞]` 约定；新增守卫测试全套通过。
- [x] AC-3：版本同步 `3.29.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 流程模板与契约增量；不影响现有 change 与 `schemaVersion`（`3.0.0`）。
