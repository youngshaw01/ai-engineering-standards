# P2-2 契约 §12 告警清单与 changes/README.md 豁免对齐实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p2-contract-warning-sync-design.md`

- [x] 契约 §12：补 `ARCHIVE_MISSING_VERIFY` 与 `CHANGES_STRAY_FILE`/`changes/README.md` 例外
- [x] 契约 §4.3：明确 `changes/README.md` 例外
- [x] `tests/contract.test.mjs`：新增措辞守卫用例
- [x] 版本升至 `3.23.0` 并同步五处版本文件
- [x] 运行三项门禁、写 verify、归档并复验
