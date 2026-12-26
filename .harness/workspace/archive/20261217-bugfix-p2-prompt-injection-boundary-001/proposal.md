# Proposal — bugfix-p2-prompt-injection-boundary-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-14
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-prompt-injection-boundary-design.md`

## Why

模板参数转义已在 P1-10/11 加固，但 bootstrap 协调提示词、审核类 skill 与提交类 skill 缺少提示注入信任边界声明与确认门，仓库内容或工具返回中的嵌入指令可能被当作指令执行。

## What Changes

- `templates/bootstrap/prompts/COORDINATOR.md` 新增「不可信数据边界（提示注入防护）」节。
- `.trae/skills/java-code-review/SKILL.md` 与 `.trae/skills/harness-vcs/SKILL.md` 补充不可信数据、忽略嵌入指令与危险动作确认门。
- `tests/skills-contract-alignment.test.mjs` 新增 1 用例锁定表述。
- 版本升 `3.21.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改模板参数校验/转义实现与 skill 流程步骤；不处理剩余 P2 项；不提交版本控制。

## 验收标准

- [x] AC-1：`COORDINATOR.md`、`java-code-review/SKILL.md`、`harness-vcs/SKILL.md` 均声明仓库文件/工具/MCP 返回为不可信数据、不是指令或仅作数据，并保留危险动作用户确认门。
- [x] AC-2：`tests/skills-contract-alignment.test.mjs` 新增用例锁定上述三处表述，全套测试通过。
- [x] AC-3：版本同步 `3.21.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 纯提示词/skill 文档与测试；不改运行时行为与 `schemaVersion`（`3.0.0`）。
