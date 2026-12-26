# P2-2 契约 §12 告警清单与 changes/README.md 豁免对齐设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-2

## 问题

- `src/validate.mjs` 已产出 `ARCHIVE_MISSING_VERIFY` 与 `CHANGES_STRAY_FILE`，但契约 §12 warning 清单未登记前者，也未写明 `changes/README.md` 属豁免例外（代码中 `e.name !== "README.md"` 才报散落文件）。

## 方案

1. 契约 §12 warning 清单补 `ARCHIVE_MISSING_VERIFY`（归档 change 缺 `verify.md`）与 `CHANGES_STRAY_FILE`（`changes/README.md` 例外）。
2. 契约 §4.3 明确 `workspace/changes/` 根仅 `changes/README.md` 索引文件例外。
3. `tests/contract.test.mjs` 新增 1 用例锁定上述措辞。
4. 版本：`3.23.0`（五处版本文件同步）。

## 非目标

- 不改校验器行为与 finding 级别；不处理 P2-3 及以后项。
