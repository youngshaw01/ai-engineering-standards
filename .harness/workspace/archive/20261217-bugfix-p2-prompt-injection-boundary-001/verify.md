# Verify — bugfix-p2-prompt-injection-boundary-001

> 验证日期：2026-12-17 · 版本：`3.21.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-14

## 变更内容概览

- `templates/bootstrap/prompts/COORDINATOR.md` 新增「不可信数据边界（提示注入防护）」节。
- `.trae/skills/java-code-review/SKILL.md` 与 `.trae/skills/harness-vcs/SKILL.md` 补充不可信数据、忽略嵌入指令与危险动作确认门。
- `tests/skills-contract-alignment.test.mjs` 新增 1 用例；版本同步 `3.21.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 150 / pass 150 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（不可信数据与确认门声明）**：已验证。三处均含「不可信数据」、数据不是指令/不执行嵌入指令、确认门表述；`src/lib/template.mjs` 既有参数校验与转义保持不变。通过。
- **AC-2（守卫测试）**：已验证。新增用例「bootstrap coordinator and skills declare untrusted-data and confirmation boundaries」锁定三处表述；`node --test` 150 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.21.0`；三项门禁退出码 0（150 pass）；归档至 `.harness/workspace/archive/20261217-bugfix-p2-prompt-injection-boundary-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行真实对抗性提示注入演练；未执行版本控制提交。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（150/150）。
