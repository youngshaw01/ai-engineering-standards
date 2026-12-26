# Proposal — docs-p2-bootstrap-onboarding-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-11
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-bootstrap-onboarding-design.md`

## Why

bootstrap 首次上手需通读大量 workflow 文档与 8 个 prompt 并手工实例化 5 个模板，小仓库缺少低成本启动路径与可合并验收指引。

## What Changes

- `templates/bootstrap/README.md` 增「最小启动卡（小仓库精简路径）」：4 步启动卡、可合并验收阶段（G1+G2、G4 并入 G3）、不可合并阶段清单。
- `templates/bootstrap/prompts/COORDINATOR.md` 与 `workflow/quality-gates.md` 同步精简路径与合并验收不减门槛说明。
- `tests/bootstrap-templates.test.mjs` 新增 1 用例；版本升 `3.18.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改各阶段 prompt 的分析要求、`artifacts/` 结构、契约 §5.3 正文；不处理 P2-12 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：`templates/bootstrap/README.md` 含「最小启动卡」与小仓库精简路径（`00 → 01+02（合并验收）→ 03 → 04（并入 03 末尾）→ 05 → 06 → 07`），明确标注可合并验收阶段（G1 Recon + G2 能力地图；G4 并入 G3）与不可合并阶段（G0/G3 证据/G5/G6/Final）；`COORDINATOR.md` 与 `quality-gates.md` 口径一致。
- [x] AC-2：`tests/bootstrap-templates.test.mjs` 新增用例锁定上述关键标注，全套测试通过。
- [x] AC-3：版本同步 `3.18.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 纯文档/测试增量；不变更分析门槛、工具行为与 `schemaVersion`（`3.0.0`）。
