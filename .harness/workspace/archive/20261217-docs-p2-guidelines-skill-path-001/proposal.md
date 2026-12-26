# Proposal — docs-p2-guidelines-skill-path-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-12
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-guidelines-skill-path-design.md`

## Why

`coding-agent-guidelines.md` 对既有审核 skill 规则文件的引用使用仓库根相对写法，从其所在目录无法解析，读者与工具无法定位目标文件。

## What Changes

- `docs/references/coding-standards/coding-agent-guidelines.md` 将 `.trae/skills/java-code-review/references/review-rules.md` 改为可从本文件目录解析的 `../../../.trae/skills/java-code-review/references/review-rules.md`。
- `tests/contract.test.mjs` 新增 1 用例断言该相对路径可解析到真实文件。
- 版本升 `3.19.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改 guidelines 条款与效力声明；不处理 P2-13 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：`coding-agent-guidelines.md` 中审核 skill 引用改为 `../../../.trae/skills/java-code-review/references/review-rules.md`，从 `docs/references/coding-standards/` 解析后指向存在的 `review-rules.md`。
- [x] AC-2：`tests/contract.test.mjs` 新增用例锁定该相对路径可解析且不再以 `.trae/` 开头，全套测试通过。
- [x] AC-3：版本同步 `3.19.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 纯文档/测试增量；不变更工具行为与 `schemaVersion`（`3.0.0`）。
