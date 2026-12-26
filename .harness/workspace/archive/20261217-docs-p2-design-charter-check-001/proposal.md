# Proposal — docs-p2-design-charter-check-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-6
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-design-charter-check-design.md`

## Why

design 模板无 charter 核对栏，设计阶段缺少对项目宪法 9 条的显式自证；`AGENTS.md` 入口行未明确版本以 `VERSION` 为准，易漂移。

## What Changes

- `templates/change/design.md`：新增 `## Charter 核对`（9 条逐项结论/证据），并注明契约修订必填。
- `AGENTS.md`：入口行改为「v3 当前入口（标准版本以 `VERSION` 为准）」。
- `tests/v3-workflow-structure.test.mjs` 新增 1 守卫用例；版本升至 `3.27.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改 `TEMPLATE_FILES` 与校验器；不处理 P2-7；不提交版本控制。

## 验收标准

- [x] AC-1：`templates/change/design.md` 含 `## Charter 核对` 表，覆盖 charter 9 条且标注契约修订必填。
- [x] AC-2：`AGENTS.md` 入口行写明 v3 当前入口且标准版本以 `VERSION` 为准，无硬编码 minor 版本；`tests/v3-workflow-structure.test.mjs` 新增用例锁定，全套测试通过。
- [x] AC-3：版本同步 `3.27.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 模板与入口措辞增补；不改校验行为与 `schemaVersion`（`3.0.0`）。
