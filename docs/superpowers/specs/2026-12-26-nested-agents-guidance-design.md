# 嵌套 AGENTS.md 指引与模板设计

> 日期：2026-12-26 · 版本目标：`3.33.0` · 变更单元：`docs-nested-agents-guidance-001`
> 依据：GitHub 调研（Supabase / Airflow / Next.js 等真实仓库嵌套入口实践）与现行契约 §8 嵌套条款（仅一句原则，缺建立判据、写法与模板）。

## 问题

1. 契约 §8 仅规定“嵌套 `AGENTS.md` 只增不冲突、受长度/死链检查”，没有回答大项目“哪些模块该建、哪些不该建、怎么写、冲突怎么办”。
2. 缺少可直接复制的模块级模板，用户容易把根文件规则（Workflow/全局 Boundaries/契约正文/仓库概览）重复进嵌套文件，导致上下文膨胀与工具间合并差异。
3. `templates/` 下无嵌套入口模板目录，Layer 0 布局与 `LAYER0_LAYOUT` 未登记。

## 方案

1. **契约 §8 新增 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`**：
   - 何时建立（满足任一）：独立构建/测试/lint/包管理器或技术栈；局部不变量/禁区；局部知识/技能入口；AI 在该目录反复犯错（同一错误第二次）；粒度以顶层 app/package/service 为主，不逐目录复制。
   - 何时不建：目录介绍/API 清单 → `docs/knowledge/` 或 README；与根规则相同 → 不复制；多步流程/专项角色 → skills / 子 agent；可 lint/校验表达的 → 机器检查。
   - 写法：开头声明继承关系；只写模块职责一行、模块命令（带完整参数）、局部边界（Ask first / Never）、局部 Gotchas（≤5）、局部文档入口；不重复根 `Workflow`、全局 `Boundaries`、契约正文或仓库概览；建议 20–60 行；根 `Map` 可列主要模块入口索引。
   - 只增不冲突：说明工具合并语义差异（Copilot 就近优先、Codex 根向下后者覆盖、OpenCode 合并不解决冲突）；冲突按 §4.3 停下并记录 `NEEDS_DECISION`。
   - 机器校验：必需章节只强制根 `AGENTS.md`；嵌套文件同样受 `AGENTS_TOO_LONG`（>120 warning）与 `AGENTS_LINK_DEAD` 检查。
   - 指向模板 `templates/nested/AGENTS.md`（手动复制，init/adopt 不自动生成）。
2. **新增 `templates/nested/AGENTS.md`**：模块级模板（继承声明 + 模块职责 + 模块命令 + 局部边界 + 局部 Gotchas + 局部文档），使用 `<模块路径>` / `（填写：…）` 占位而非 `{{UPPER_CASE}}`，避免复制后触发 `PLACEHOLDER_UNRESOLVED`。
3. **登记与文档**：契约 §2 布局树与 `LAYER0_LAYOUT` 增加 `templates/nested`；`templates/minimal/AGENTS.md` 的 `Map` 标准库行提及 `templates/nested/AGENTS.md`；`README.md` 通用 AGENTS.md 小节补嵌套说明；版本升至 `3.33.0`（`VERSION` / 契约头 / `project.yaml` / `CHANGELOG` / `charter` 变更记录）。
4. **测试**：`tests/agents-md.test.mjs` 增加「契约 §8.1 与模板存在/无 `{{UPPER_CASE}}` 占位」用例，以及「把模板复制到 `packages/billing/AGENTS.md` 后 `validate --strict` 通过」用例，确保模板本身不触发嵌套长度/死链/占位符告警。

## 非目标

- 不修改校验器规则与 finding code；不改 `schemaVersion`、CLI 参数/退出码、`TEMPLATE_FILES`（嵌套模板不自动写入消费项目）；不新增适配器树或跨仓库索引；不提交版本控制操作（除用户指令）。

## 兼容性与验证

- 纯文档/模板/版本增量，既有消费项目无需迁移；`--strict` 行为不变。
- 门禁：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test` 均退出码 0；`templates/nested/AGENTS.md` 模板复制到两层模块目录后 strict 通过。
