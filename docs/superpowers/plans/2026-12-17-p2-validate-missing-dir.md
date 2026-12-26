# P2-8 validate 缺失项目目录报错收敛实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p2-validate-missing-dir-design.md`

- [x] `src/validate.mjs`：`validateConsumer` 目标目录不存在或非目录时返回单条 `PROJECT_NOT_FOUND`
- [x] `src/lib/report.mjs`：迁移提示仅在 `SCHEMA_VERSION_V2` 时输出
- [x] `tests/report-mode.test.mjs`：新增缺失目录单条报错、非 v2 schema 无迁移提示用例
- [x] 契约 §12：登记 `PROJECT_NOT_FOUND` 与 text 报告 next 提示条件
- [x] 版本升至 `3.15.0` 并同步 `VERSION` / 契约版本头 / `project.yaml` / `CHANGELOG.md` / `charter.md`
- [x] 运行三项门禁、写 verify、归档并复验
