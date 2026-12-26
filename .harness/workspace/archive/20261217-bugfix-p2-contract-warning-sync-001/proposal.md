# Proposal — bugfix-p2-contract-warning-sync-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-2
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-contract-warning-sync-design.md`

## Why

契约 §12 warning 清单遗漏 `ARCHIVE_MISSING_VERIFY`，且 `changes/README.md` 不报 `CHANGES_STRAY_FILE` 的实现豁免未写入契约，导致文档与校验器口径不一致。

## What Changes

- 契约 §12 补 `ARCHIVE_MISSING_VERIFY` 与 `CHANGES_STRAY_FILE`（`changes/README.md` 例外）。
- 契约 §4.3 写明 `changes/README.md` 索引文件例外。
- `tests/contract.test.mjs` 新增 1 守卫用例；版本升至 `3.23.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改校验器实现与告警级别；不处理 P2-3 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：契约 §12 warning 清单含 `ARCHIVE_MISSING_VERIFY`，并标注 `CHANGES_STRAY_FILE` 对 `changes/README.md` 的例外；§4.3 同步写明该例外。
- [x] AC-2：`tests/contract.test.mjs` 新增用例锁定上述措辞；全套测试通过。
- [x] AC-3：版本同步 `3.23.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 纯文档/测试对齐；不改变校验器行为与 `schemaVersion`（`3.0.0`）。
