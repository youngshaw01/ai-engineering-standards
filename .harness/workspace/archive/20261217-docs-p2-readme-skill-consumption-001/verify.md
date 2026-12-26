# Verify — docs-p2-readme-skill-consumption-001

> 验证日期：2026-12-17 · 版本：`3.16.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-9

## 变更内容概览

- `README.md` 新增「技能接入（`.trae/skills/`）」小节：流程型/规则型 skill 正文归属与消费方式（安装/链接到本机 skills 目录，不把正文复制进项目仓库）、薄覆盖层（`docs/rules/detail/` + `覆盖规则: <ID 清单>` + 可选 `模块映射:`）、唯一审核入口（`java-code-review`）、红线 1 与扩展纪律。
- `tests/skills-contract-alignment.test.mjs` 新增 1 用例锁定小节关键内容。
- 版本同步 `3.16.0`；spec/plan/proposal/tasks/verify 齐全。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`selfHosting: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 144 / pass 144 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（README 技能接入小节）**：已验证。`README.md` 位于「已有项目（接入）」与「校验」之间的「技能接入（`.trae/skills/`）」小节包含：两类 skill 对照表（流程型 `harness-*` 薄指针 / 规则型 `java-*` 自身 `references/` + `ST`/`TX`/`RV` 编号）、消费方式（安装/链接本机 skills 目录，不复制正文进项目仓库）、薄覆盖层（`docs/rules/detail/`、`覆盖规则: <ID 清单>`、`模块映射:`、生效规则集公式、模板示例）、唯一审核入口、红线 1 边界与扩展纪律；与契约 §2.1、`templates/minimal/docs/rules/README.md` 及三份 java-* skill 口径一致。通过。
- **AC-2（守卫测试）**：已验证。`tests/skills-contract-alignment.test.mjs` 新增「README documents rule-skill consumption, thin overlay and red line 1」用例，断言小节存在且含 `.trae/skills/`、`harness-adopt`、`java-code-structure`、`java-transaction-management`、`java-code-review`、`docs/rules/detail/`、`覆盖规则: <ID 清单>`、`模块映射:`、`红线 1`、`references/`；`node --test` 144 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md` 顶部 `[3.16.0]`、`docs/rules/charter.md` 变更记录均为 `3.16.0`；三项门禁退出码 0（144 pass）；归档至 `.harness/workspace/archive/20261217-docs-p2-readme-skill-consumption-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作（遵循用户规则禁止自动提交）。
- 未修改契约 §2.1 / skill / 模板 / `src/` 逻辑（非目标）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（144/144）。
