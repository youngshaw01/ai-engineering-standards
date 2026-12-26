# P3 变更状态标记与停止条件协议设计

> 日期：2026-12-17 · 依据：`github-ai-dev-standards-top20.md` §4 差距映射「停止条件与任务状态机」

## 问题

change 模板只有 `draft | accepted | implemented | archived` 四态，缺少「需要人拍板」的显式状态与停止条件；Agent 遇到歧义、越权、高危操作或反复验证失败时缺少收敛约定，易硬推或谎报完成。

## 方案

1. 契约 §4.3 新增：
   - 状态标记：proposal 状态增加 `blocked (NEEDS_DECISION)`，配套「阻塞说明」（待决问题 / 已尝试与证据 / 建议选项）；`tasks.md` 未完成阻塞项标 `[阻塞]`。
   - 停止条件：需求歧义/信息不足；需修改契约、charter 或越权；高危/不可恢复操作；安装升级依赖、改 CI/部署/数据库；验证失败原因不明或连续两次修复无效；权限/环境/工具缺失无法取证。
   - 恢复：人工答复后恢复 `accepted` 并保留阻塞说明历史；仍无法继续时留在 `changes/` 且 verify 如实记「未验证 / 缺失工具」。
   - §4.2 proposal 行同步。
2. `templates/change/proposal.md` 更新状态枚举并新增「阻塞说明」段；`templates/change/tasks.md` 增 `[阻塞]` 标注约定。
3. `tests/v3-workflow-structure.test.mjs` 新增 1 守卫用例。
4. 版本：`3.29.0`（五处版本文件同步）。

## 非目标

- 不新增校验器对状态字段的机器校验；不改 `verify.md` 模板（已验证/未验证/缺失工具三段已存在）；不处理 AI 披露与敏感信息扫描。
