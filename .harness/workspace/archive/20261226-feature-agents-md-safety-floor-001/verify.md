# Verify — feature-agents-md-safety-floor-001

> 验证日期：2026-12-26 · 版本：`3.32.0` · `schemaVersion`：`3.0.0`

## 变更内容概览

- 契约 §8 重写为通用 `AGENTS.md` 规格（身份/入口声明 + `Commands` / `Workflow` / `Boundaries` / `Map`、禁项、行数 SHOULD 50–120 且 >120 warning 非 error、嵌套规则）；§7 口径对齐；§4.2/§4.4 增补验证真实性与安全编辑底线；§5.4 登记 charter 起始模板；§6 红线 2 扩容至 `GEMINI.md` 与 `.github/copilot-instructions.md`；§12 登记全部新 code。
- 新增 `src/lib/markdown-links.mjs`、`src/lib/agents-md.mjs`；`src/validate.mjs` 接入 AGENTS 检查、verify/tasks 底线（含 `20261226` 祖父口径）、`DOC_DEAD_LINK` 与 garden；`src/lib/consistency.mjs` 文档死链检查；`src/lib/template.mjs` 预检 `preflight.agentsMd`；`src/lib/paths.mjs` 常量/模板清单/适配层清单。
- 模板：`templates/minimal/AGENTS.md` 标准骨架（53 行）、新增 `templates/minimal/docs/rules/charter.md`（27 行）并纳入 `TEMPLATE_FILES`、`templates/change/retro.md` 增「AI 协作复盘 / 规则回写」、`templates/change/verify.md` 补证据要求、根 `AGENTS.md` 升级为参考实现（56 行）。
- 文档与测试：`README.md`、`contract/adoption-contract.md`、`contract/migration-guide.md`、`contract/harness-system-design.md`、`CHANGELOG.md`、`docs/rules/charter.md` 同步；新增 `tests/agents-md.test.mjs`，更新 `tests/v31-intent-evidence.test.mjs`、`tests/contract.test.mjs`；版本五处同步 `3.32.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | `ok: true`，0 error / 0 warning（归档前/归档后复验一致） |
| `node --test` | 0 | `tests 176 / pass 176 / fail 0` |

归档后复验（2026-12-26）：上述三项门禁再次执行均退出码 0（`tests 176 / pass 176 / fail 0`）。

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | 契约 §8 重写为通用 MUST 规格（`Commands` / `Workflow` / `Boundaries` / `Map`、禁项、SHOULD 50–120、`AGENTS_TOO_LONG` warning 非 error、嵌套只增不冲突）；§7 对齐；§4.2/§4.4 增补验证真实性与安全编辑底线；§5.4 登记 charter 起始模板；§6 红线 2 纳入 `GEMINI.md` 与 `.github/copilot-instructions.md`；§12 登记 8 个新 warning code 与 1 个 garden code；`tests/contract.test.mjs` 新增 §8/登记断言通过。 |
| AC-2 | 通过 | `templates/minimal/AGENTS.md` 53 行含标准骨架、`standards.location`、`先问用户` 与 `validate.mjs --project . --strict`；新增 `templates/minimal/docs/rules/charter.md` 并纳入 `TEMPLATE_FILES`；`retro.md` 含 `## AI 协作复盘 / 规则回写`；`verify.md` 含证据要求；根 `AGENTS.md` 56 行；`tests/agents-md.test.mjs` 模板/init 用例与 `tests/cold-start.test.mjs` 通过。 |
| AC-3 | 通过 | 新增 `src/lib/agents-md.mjs`（根/嵌套长度与死链、根必需章节与校验命令）与 `src/lib/markdown-links.mjs`；`validateConsumer` 接入；`buildPreflight` 输出 `preflight.agentsMd`；测试覆盖缺失章节/空章节、校验命令缺失、超长（根+嵌套）、死链、`adopt --dry-run` 预检不改写，全部通过。 |
| AC-4 | 通过 | 新增 `checkVerifyEvidence`（`VERIFY_CONCLUSION_MISSING`、`VERIFY_EVIDENCE_MISSING`、`ARCHIVE_TASKS_UNCHECKED`，归档/verify 新口径自 `20261226` 生效、旧归档祖父豁免）、`checkDeadDocLinks`（`DOC_DEAD_LINK`）、`GARDEN_RETRO_AI_REVIEW_MISSING`；`AI_RULE_FILES` 扩容；测试覆盖 in-progress 证据缺失与修复、新旧归档边界、死链范围与代码块/外链/`docs/superpowers` 豁免、garden info、`.github/copilot-instructions.md` 与 `GEMINI.md` 红线命中，全部通过。 |
| AC-5 | 通过 | `node --test` 176 pass / 0 fail（原 165 + 新增/更新 11）；版本五处同步 `3.32.0`（`VERSION`、契约头、`.harness/project.yaml`、`CHANGELOG.md`、`charter.md` 变更记录）；`README.md`/`adoption-contract.md`/`migration-guide.md`/`harness-system-design.md` 已更新；`node src/validate.mjs` 与 `node src/validate.mjs --project . --strict` 均退出码 0；change 归档与归档后复验见执行记录。 |

## 未验证 / 已知边界

- 未在真实存量业务仓库执行完整的 `adopt` 迁移演练（由 `adopt --dry-run` 预检与临时项目测试覆盖）。
- 新 warning 在 `--strict` 下会使未升级旧项目失败，属预期升级行为，已在 `contract/migration-guide.md` §4 给出步骤；历史归档按 `20261226` 祖父豁免。
- 未执行任何版本控制提交/推送操作。

## 结论

通过（2026-12-26）：AC-1 ~ AC-5 全部满足，三项门禁退出码 0（176 pass / 0 fail）。
