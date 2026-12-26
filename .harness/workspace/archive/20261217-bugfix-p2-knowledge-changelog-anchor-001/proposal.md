# Proposal — bugfix-p2-knowledge-changelog-anchor-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-3
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-knowledge-changelog-anchor-design.md`

## Why

knowledge「变更记录」检查仅做 `includes` 文本匹配，行内提及即可通过，且不验证表格结构与数据行，追溯约定可被空壳绕过。

## What Changes

- `src/validate.mjs`：行锚定独立 `## 变更记录` 标题，并校验表头（日期 / 来源 change-id / 摘要）、分隔行、至少一行数据。
- 契约 §5.2 / §12 同步口径。
- `tests/knowledge-changelog.test.mjs` 新增 2 负向用例；版本升至 `3.24.0`；补 spec/plan/change 产物。

## Out of Scope

- 不校验数据行日期格式或 change-id 归档存在性；不处理 P2-4 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：`checkKnowledgeChangelog` 仅接受独立 `## 变更记录` 标题且含合规表头、分隔行与至少一行数据；否则报 `KNOWLEDGE_NO_CHANGELOG`。
- [x] AC-2：契约 §5.2 / §12 写明上述口径；`tests/knowledge-changelog.test.mjs` 新增 2 用例且全套测试通过。
- [x] AC-3：版本同步 `3.24.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 校验器告警判定更严格；合法文档（含模板）仍通过；`schemaVersion` 保持 `3.0.0`。
