# AGENTS.md 通用标准与安全编辑底线实施计划

> 设计依据：`docs/superpowers/specs/2026-12-26-agents-md-safety-floor-design.md`
> 变更单元：`feature-agents-md-safety-floor-001`

- [x] Phase 0：契约定稿 — §4 验证底线（4.2/4.4）、§5.4 charter 起始模板、§6 红线 2 适配层扩容、§7/§8 通用 AGENTS.md 规格、§12 登记新 code；`harness-system-design.md` §7/§10 同步；`migration-guide.md` 补 3.31 → 3.32
- [x] Phase 1：共享工具与模板 — `src/lib/markdown-links.mjs`、`src/lib/agents-md.mjs`；`templates/minimal/AGENTS.md` 标准骨架、`templates/minimal/docs/rules/charter.md`、`templates/minimal/docs/rules/README.md`、`templates/change/verify.md`、`templates/change/retro.md`、`templates/adapters/thin-ai-rules.md`；根 `AGENTS.md` 参考实现
- [x] Phase 2：校验器与生成器 — `src/lib/paths.mjs` 常量与 `TEMPLATE_FILES`、`AI_RULE_FILES`；`validate.mjs` 接入 AGENTS/验证/归档/死链检查与 garden；`consistency.mjs` 死链检查；`template.mjs` 预检 `agentsMd`；`adoption-contract.md` §2.1、`README.md` 说明
- [x] Phase 3：测试与版本 — 新增 `tests/agents-md.test.mjs`；更新 `tests/v31-intent-evidence.test.mjs`、`tests/contract.test.mjs`；版本五处同步 `3.32.0`（`VERSION` / 契约头 / `project.yaml` / `CHANGELOG` / `charter` 变更记录）
- [ ] Phase 4：三项门禁、verify.md、归档复验与 retro
