# Verify — docs-nested-agents-guidance-001

> 验证日期：2026-12-26 · 版本：`3.33.0` · `schemaVersion`：`3.0.0`

## 变更内容概览

- 契约 §2 布局树新增 `templates/nested/`；§8 新增 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`（何时建立/何时不建、写法与继承声明、只增不冲突与工具合并差异、`NEEDS_DECISION`、必需章节只强制根、嵌套长度/死链检查、模板指针）；版本头升至 `3.33.0`。
- 新增 `templates/nested/AGENTS.md` 模块级模板（不使用双花括号大写占位符）；`src/lib/paths.mjs` `LAYER0_LAYOUT` 登记 `templates/nested`；`templates/minimal/AGENTS.md` Map 与 `README.md` 同步。
- `tests/agents-md.test.mjs` 新增 §8.1/模板断言与「模板复制到 `packages/billing/AGENTS.md` 后 strict 通过」用例；版本五处同步 `3.33.0`（`VERSION` / 契约头 / `.harness/project.yaml` / `CHANGELOG.md` / `docs/rules/charter.md` 变更记录）。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | `ok: true`，0 error / 0 warning（归档前/归档后复验一致） |
| `node --test` | 0 | `tests 178 / pass 178 / fail 0` |

归档后复验（2026-12-26）：上述三项门禁再次执行均退出码 0（`tests 178 / pass 178 / fail 0`）。

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | 契约 §2 布局树含 `templates/nested/` 注释；§8 含 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`，覆盖何时建立/不建判据、写法与继承声明、只增不冲突及 Copilot/Codex/OpenCode 合并差异、`NEEDS_DECISION`、必需章节只强制根、嵌套受 `AGENTS_TOO_LONG`/`AGENTS_LINK_DEAD` 检查、模板指针 `templates/nested/AGENTS.md`；`tests/agents-md.test.mjs` §8.1 断言通过。 |
| AC-2 | 通过 | 新增 `templates/nested/AGENTS.md`（含继承声明、`## 模块职责`/`## 模块命令`/`## 局部边界`/`## 局部 Gotchas`/`## 局部文档`，无模板占位符语法）；`LAYER0_LAYOUT` 含 `templates/nested`；`templates/minimal/AGENTS.md` Map 与 `README.md` 已同步；测试断言通过。 |
| AC-3 | 通过 | 新增用例「nested module AGENTS.md copied from template passes strict validation」等 2 个用例通过；`node --test` 178 pass / 0 fail；版本五处同步 `3.33.0`；三项门禁退出码 0；change 归档与归档后复验见执行记录。 |

## 未验证 / 已知边界

- 未在真实大型 monorepo 演练模块级 AGENTS.md 的长期维护；模板仅提供骨架与继承约定，判据由契约 §8.1 约定、按需采用。
- 未执行版本控制提交/推送之外的外部操作。

## 结论

通过（2026-12-26）：AC-1 ~ AC-3 全部满足，三项门禁退出码 0（178 pass / 0 fail）。
