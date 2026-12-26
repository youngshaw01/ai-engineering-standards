# 嵌套 AGENTS.md 指引与模板实施计划

> 设计依据：`docs/superpowers/specs/2026-12-26-nested-agents-guidance-design.md`
> 变更单元：`docs-nested-agents-guidance-001`

- [x] Phase 0：契约修订 — §2 布局树加 `templates/nested/`；§8 新增 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`（判据/写法/只增不冲突/机器校验/模板指针）；版本头 `3.33.0`
- [x] Phase 1：模板与登记 — 新增 `templates/nested/AGENTS.md`；`src/lib/paths.mjs` `LAYER0_LAYOUT` 加 `templates/nested`；`templates/minimal/AGENTS.md` Map 提及模块级模板；`README.md` 补嵌套说明
- [x] Phase 2：测试与版本 — `tests/agents-md.test.mjs` 新增 §8.1/模板测试与「模板复制到模块目录 strict 通过」用例；版本五处同步 `3.33.0`（`VERSION` / 契约头 / `project.yaml` / `CHANGELOG` / `charter` 变更记录）
- [ ] Phase 3：三项门禁、verify.md、归档（`20261226-` 前缀）与 retro、归档后复验
