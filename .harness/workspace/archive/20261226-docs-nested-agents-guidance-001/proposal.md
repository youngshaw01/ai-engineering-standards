# Proposal — docs-nested-agents-guidance-001

> 状态：accepted · 创建日期：2026-12-26
> 设计依据：`docs/superpowers/specs/2026-12-26-nested-agents-guidance-design.md`
> 实施计划：`docs/superpowers/plans/2026-12-26-nested-agents-guidance.md`

## Why

契约 §8 对嵌套 `AGENTS.md` 只有一句“只增不冲突”，缺少大项目“哪些模块该建、怎么写、何时不建”的可操作指引与可复制模板；用户容易把根规则复制进模块级文件，造成上下文膨胀与工具间合并差异。

## What Changes

- 契约 §2 布局树登记 `templates/nested/`；§8 新增 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`（何时建立/何时不建、写法与继承声明、禁止重复内容、只增不冲突及工具合并差异、机器校验范围、模板指针）。
- 新增 `templates/nested/AGENTS.md` 模块级模板；`src/lib/paths.mjs` `LAYER0_LAYOUT` 登记 `templates/nested`；`templates/minimal/AGENTS.md` Map 与 `README.md` 同步。
- 测试：`tests/agents-md.test.mjs` 新增 §8.1 指引/模板断言与模板复制到 `packages/billing/AGENTS.md` 后 `validate --strict` 通过用例；版本升至 `3.33.0`。

## Out of Scope

- 不改校验器规则、finding code、CLI、schemaVersion、`TEMPLATE_FILES`；不自动生成嵌套文件；不改参考规范 SSOT 定位；不执行版本控制操作（本变更自身除外）。

## 验收标准

- [x] AC-1：契约 §2 布局树登记 `templates/nested/`；§8 新增 §8.1（建立/不建判据、写法与继承声明、只增不冲突与工具合并差异、`NEEDS_DECISION`、必需章节只强制根、嵌套仍受 `AGENTS_TOO_LONG`/`AGENTS_LINK_DEAD`、模板指针）。
- [x] AC-2：新增 `templates/nested/AGENTS.md`（含继承声明、模块职责/命令/局部边界/局部 Gotchas/局部文档，无模板占位符语法）；`LAYER0_LAYOUT` 登记 `templates/nested`；`templates/minimal/AGENTS.md` Map 与 `README.md` 同步。
- [x] AC-3：测试覆盖 §8.1 指引/模板与模板复制后 strict 通过；版本五处同步 `3.33.0`；`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test` 均退出码 0；change 归档后复验通过。

## Impact

- 仅契约文档、模板与版本增量；既有消费项目无需迁移，`--strict` 校验行为不变。
