# Proposal — docs-p2-workflow-lightweight-eol-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-4
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-workflow-lightweight-eol-design.md`

## Why

流程缺少 docs/typo 轻量档与契约修订硬前置的明确边界，且仓库缺 `.gitattributes` 导致 Windows CRLF 下规则文件字节一致性失效。

## What Changes

- 契约 §4.5：定义轻量档（`docs/typo`）适用范围与简化流程、契约修订硬前置（先 spec → plan、禁止事后补写）、换行符复核方式。
- 根 `.gitattributes`：`* text=auto` 并固定 `*.md`/`*.mjs`/`*.json`/`*.yml`/`*.yaml` 为 `eol=lf`。
- `tests/contract.test.mjs` 新增 1 守卫用例；版本升至 `3.25.0`；补 spec/plan/change 产物。

## Out of Scope

- 不追溯改写 2026-10-30 历史 spec/plan；不改 skill 规则正文；不处理 P2-5 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：契约 §4.5 定义轻量档（docs/typo）范围与简化流程、契约修订不得走轻量档且须先 spec → plan 禁止事后补写、`.gitattributes` 复核方式。
- [x] AC-2：根 `.gitattributes` 存在并固定 `*.md`/`*.mjs`/`*.json`/`*.yml`/`*.yaml` 为 `eol=lf`；`tests/contract.test.mjs` 新增用例锁定，全套测试通过。
- [x] AC-3：版本同步 `3.25.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 契约与仓库配置增量；不改变校验器行为与 `schemaVersion`（`3.0.0`）；检出后文本统一为 LF。
