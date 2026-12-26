# P2-7 superpowers 回溯补写例外审计记录设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-7

## 问题

`docs/superpowers` 中 2026-10-30 `docs-java-engineering-skills-001` 的 spec/plan 为事后回溯补写（spec §0 自认缺少 spec/plan 环节），但 `docs/superpowers/retros/` 无相应例外记录；后续契约变更易再次忽视 spec → plan 前置。

## 方案

1. 新增 `docs/superpowers/retros/2026-12-17-superpowers-backfill-exception.md`：
   - 记录事实（先实施后补写、commit `cd1a3b4`、归档变更单元）；
   - 例外登记表（类型、对象、回溯产物、补写日期、原因、影响、处置）；
   - 后续约束（严格 spec → plan；不可抗力回溯须在 retro 登记例外；不改写历史内容）。
2. 在 `2026-10-30-contract-skill-distribution-design.md` §0 末尾增加指向该例外记录的说明（不回溯改写其他内容）。
3. `tests/v3-workflow-structure.test.mjs` 新增 1 用例锁定 retro 文件与 spec 链接。
4. 版本：`3.28.0`（五处版本文件同步）。

## 非目标

- 不重新执行 2026-10-30 变更；不改写历史归档与 commit；
- 不新增校验器规则（契约 §4.5 已定义禁止事后补写的流程约束）。
