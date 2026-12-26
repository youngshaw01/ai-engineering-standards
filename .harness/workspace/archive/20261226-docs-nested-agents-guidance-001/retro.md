# Retro — docs-nested-agents-guidance-001

## 做得好的

- 先落 spec → plan → change；契约 §8.1（指引）与 `templates/nested/AGENTS.md`（模板）成组落地，`tests/agents-md.test.mjs` 用“复制模板到模块目录后 strict 通过”锁定模板可用性。
- 模板使用 `<模块路径>` / `（填写：…）` 占位而非模板占位符语法，避免复制到消费项目后触发 `PLACEHOLDER_UNRESOLVED`。

## 踩坑

- CHANGELOG 中说明“不使用某占位符语法”时写出字面双花括号大写示例，被 `PLACEHOLDER_UNRESOLVED` 扫描命中；改为文字描述并复跑门禁通过。

## 改进项

- [x] 已落地：契约 §8.1 判据/写法/冲突处理 + 模块级模板 + 布局登记 + 测试锁。
- [ ] 后续（可选）：在 `examples/` 增加一个带模块级 AGENTS.md 的最小 monorepo 示例；评估是否需要在 `--garden` 输出嵌套文件统计。

## AI 协作复盘 / 规则回写

| 触发（卡壳 / 被纠错 / 重复错误） | 根因 | 回写目标（AGENTS.md / docs/rules / 校验器 / lint） | 状态 |
| --- | --- | --- | --- |
| CHANGELOG 写入占位符字面量触发 `PLACEHOLDER_UNRESOLVED` | 文档措辞未避开校验器的占位符正则 | 本次 CHANGELOG 改为文字描述；后续文档避免在治理扫描文件中出现双花括号大写示例 | 已回写 |

## 知识回流

| 条目 | 目标 knowledge 文档 | 状态 |
| --- | --- | --- |
| 不新增领域知识；嵌套入口约定已入契约 §8.1 与 `templates/nested/AGENTS.md` | — | 不适用 |
