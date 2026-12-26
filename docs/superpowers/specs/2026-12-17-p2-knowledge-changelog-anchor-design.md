# P2-3 knowledge 变更记录行锚定与表格校验设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-3

## 问题

`checkKnowledgeChangelog` 仅用 `text.includes("## 变更记录")` 判断，正文行内提及即可通过；且不校验表格存在、表头、分隔行与数据行，追溯约定可被空壳绕过。

## 方案

1. `src/validate.mjs` 新增 `findKnowledgeChangelogProblem`：
   - 标题必须为独立行 `## 变更记录`（行锚定，允许 CRLF 与首尾空白）；
   - 该小节（至下一个一/二级标题）内须有 Markdown 表格；
   - 表头须含 `日期`、`摘要` 且存在以 `来源` 开头的列；
   - 第二行须为分隔行（`:?-{3,}:?`）；
   - 至少一行非空数据行。
   - 任一不满足仍报 `KNOWLEDGE_NO_CHANGELOG`，message 指明具体原因。
2. 契约 §5.2 与 §12 同步上述口径。
3. `tests/knowledge-changelog.test.mjs` 新增 2 用例：行内提及不通过；无表格/无数据行不通过。
4. 版本：`3.24.0`（五处版本文件同步）。

## 非目标

- 不校验数据行日期格式与 change-id 是否存在于归档；不处理 P2-4 及以后项。
