# Proposal — docs-p2-superpowers-backfill-retro-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-7
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-superpowers-backfill-retro-design.md`

## Why

2026-10-30 `docs-java-engineering-skills-001` 的 spec/plan 属事后回溯补写，但 `docs/superpowers/retros/` 未登记例外，流程证据链缺环。

## What Changes

- 新增 `docs/superpowers/retros/2026-12-17-superpowers-backfill-exception.md` 登记例外（事实、登记表、后续约束）。
- `2026-10-30-contract-skill-distribution-design.md` §0 增加例外记录链接。
- `tests/v3-workflow-structure.test.mjs` 新增 1 守卫用例；版本升至 `3.28.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改写历史归档与 commit；不新增校验器规则；不提交版本控制。

## 验收标准

- [x] AC-1：新增 retro 记录 10-30 回溯补写例外（变更单元、补写产物、日期、原因、影响、处置、后续约束），且 10-30 spec §0 链接该记录。
- [x] AC-2：`tests/v3-workflow-structure.test.mjs` 新增用例锁定 retro 内容与 spec 链接，全套测试通过。
- [x] AC-3：版本同步 `3.28.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 仅新增审计记录与链接；不改历史实现与 `schemaVersion`（`3.0.0`）。
