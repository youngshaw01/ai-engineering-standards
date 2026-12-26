# docs/superpowers 回溯补写例外记录（2026-12-17）

> 性质：流程例外补记 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-7
> 相关契约：§4.5 轻量档与契约修订前置

## 1. 事实

- 2026-10-30 契约 skill 分发变更（变更单元 `docs-java-engineering-skills-001`，归档于 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`，commit `cd1a3b4`）的契约修订与 skill 迁入**先于** spec/plan 落地。
- 对应设计稿 `docs/superpowers/specs/2026-10-30-contract-skill-distribution-design.md` §0 与实施计划 `docs/superpowers/plans/2026-10-30-contract-skill-distribution.md` 均为**事后回溯补写**（日期 2026-10-30），内容与 as-built 状态对齐。

## 2. 例外登记

| 字段 | 内容 |
| --- | --- |
| 例外类型 | 契约修订先实施、后补 spec/plan（违反「先 spec → plan」前置） |
| 涉及变更单元 | `docs-java-engineering-skills-001` |
| 回溯产物 | `docs/superpowers/specs/2026-10-30-contract-skill-distribution-design.md`、`docs/superpowers/plans/2026-10-30-contract-skill-distribution.md` |
| 补写日期 | 2026-10-30 |
| 原因 | 当时尚未把「先 spec → plan」写入契约硬前置，仅在 AGENTS.md 原则性声明，执行时被跳过 |
| 影响评估 | spec/plan 与已落地实现一致；未发现未实现设想；但流程证据链后置，无法约束实施阶段决策 |
| 处置 | 契约 §4.5 明确：契约修订不得走轻量档，必须先落 spec 与 plan 再实施；**禁止事后补写**；历史回溯补写必须在 `retro.md`（或本目录 retro 记录）登记例外原因与日期 |

## 3. 后续约束

1. 后续所有契约修订（`contract/**`、模板行为、校验器规则、skill 规则正文、版本号）严格执行 spec → plan → 实施 → verify → 归档。
2. 若因不可抗力发生回溯补写，须在同一变更的 `retro.md` / `docs/superpowers/retros/` 中登记例外（类型、对象、日期、原因、影响与整改）。
3. 本记录不追溯改写 2026-10-30 历史文件内容；仅在相关 spec §0 增加指向本记录的说明链接。
