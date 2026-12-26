# Proposal — docs-p2-example-prompt-hardcode-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-10
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-example-prompt-hardcode-design.md`

## Why

新项目示例缺少 Windows 路径、bootstrap prompt 05 硬编码变更序号 `001`、`docs/rules/README.md` SVN 措辞与模板/契约不一致，影响跨平台与口径统一。

## What Changes

- `examples/new-project/README.md` 增 PowerShell 示例与说明；`templates/bootstrap/prompts/05-index-and-pending.md` 改 `docs-knowledge-bootstrap-{NNN}`；`docs/rules/README.md` SVN 行对齐模板。
- `tests/bootstrap-templates.test.mjs`、`tests/contract.test.mjs` 各增 1 用例。
- 版本升 `3.17.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改 `src/` 工具、不改其他 bootstrap prompt、不处理 P2-11 及以后项、不提交版本控制。

## 验收标准

- [x] AC-1：`examples/new-project/README.md` 同时含 POSIX 与 Windows（PowerShell）示例；模板文件 `05-index-and-pending.md` 使用 `docs-knowledge-bootstrap-{NNN}` 且无三位硬编码；`docs/rules/README.md` 的 SVN 行与 `templates/minimal/docs/rules/README.md` 一致。
- [x] AC-2：`tests/bootstrap-templates.test.mjs`、`tests/contract.test.mjs` 新增断言覆盖三项修复，全套测试通过。
- [x] AC-3：版本同步 `3.17.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 纯文档/模板/测试增量；工具行为零改动，`schemaVersion` 保持 `3.0.0`。
