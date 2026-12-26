# Verify — docs-p3-agent-stop-status-001

> 验证日期：2026-12-17 · 版本：`3.29.0` · `schemaVersion`：`3.0.0`

## 变更内容概览

- 契约 §4.3：状态标记（`blocked (NEEDS_DECISION)`）、停止条件、恢复规则；§4.2 proposal 行同步。
- `templates/change/proposal.md` / `tasks.md` 同步状态枚举、阻塞说明段与 `[阻塞]` 标注。
- `tests/v3-workflow-structure.test.mjs` 新增 1 守卫用例；版本同步 `3.29.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 160 / pass 160 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（契约协议）**：已验证。§4.3 定义 5 状态含 `blocked (NEEDS_DECISION)`、6 类停止条件与恢复规则；§4.2 proposal 行同步引用。通过。
- **AC-2（模板与测试）**：已验证。proposal 模板含阻塞状态与「阻塞说明」三段式字段；tasks 模板含 `[阻塞]` 约定；新增用例通过，全套 160 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.29.0`；三项门禁退出码 0；归档后复验通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作；未新增机器校验状态字段（非目标）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（160/160）。
