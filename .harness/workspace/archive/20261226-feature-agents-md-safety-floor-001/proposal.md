# Proposal — feature-agents-md-safety-floor-001

> 状态：accepted · 创建日期：2026-12-26
> 设计依据：`docs/superpowers/specs/2026-12-26-agents-md-safety-floor-design.md`
> 实施计划：`docs/superpowers/plans/2026-12-26-agents-md-safety-floor.md`

## Why

模型能力增强后，Harness 的交付下限应从“教 AI 怎么写”转向“安全编辑底线 + 可验证证据”。当前契约的 AGENTS.md 只有存在性校验、verify 只做 AC 字符串匹配、归档不检查任务完成、AI 适配层红线漏掉 Copilot/Gemini 入口、文档无死链检查，通用模板也缺少 Commands/Boundaries/Map 与项目宪法起始模板。

## What Changes

- 契约 §8 重写为通用 `AGENTS.md` MUST 规格（身份/`Commands`/`Workflow`/`Boundaries`/`Map`、禁项、行数 SHOULD 50–120 且 >120 warning、嵌套规则）；§7 口径对齐。
- 新增 warning 校验：`AGENTS_MISSING_SECTION`、`AGENTS_VALIDATE_CMD_MISSING`、`AGENTS_TOO_LONG`、`AGENTS_LINK_DEAD`、`VERIFY_CONCLUSION_MISSING`、`VERIFY_EVIDENCE_MISSING`、`ARCHIVE_TASKS_UNCHECKED`、`DOC_DEAD_LINK`；`--garden` 新增 `GARDEN_RETRO_AI_REVIEW_MISSING`；归档新口径以日期前缀 ≥ `20261226` 为祖父边界。
- 契约 §4 增补验证真实性与安全编辑底线条款；§6 红线 2 适配层清单增加 `.github/copilot-instructions.md`、`GEMINI.md`；§5.4 登记 charter 起始模板。
- 模板：`templates/minimal/AGENTS.md` 升级标准骨架；新增 `templates/minimal/docs/rules/charter.md` 并纳入 `TEMPLATE_FILES`；`retro.md` 增 AI 协作复盘/规则回写；`verify.md` 补证据要求；根 `AGENTS.md` 升级为参考实现。
- `adopt`/`init` 预检新增 `preflight.agentsMd`；`README.md`、`adoption-contract.md`、`migration-guide.md` 同步；版本升至 `3.32.0`。

## Out of Scope

- 不改 `schemaVersion`（`3.0.0`）与 `project.yaml` 字段；不改 CLI 参数/退出码语义；不新增目录、不做多工具适配器树或跨仓库索引；不自动改写存量 `AGENTS.md` 或既有归档；不改参考规范 SSOT 定位；不执行版本控制提交。

## 验收标准

- [x] AC-1：契约 §8 重写为通用 AGENTS.md MUST 规格（身份/Commands/Workflow/Boundaries/Map、禁项、行数 SHOULD 50–120 且 >120 warning 非 error、嵌套规则），§7 口径对齐；§4 增补验证真实性与安全编辑底线；§5.4 登记 charter 起始模板；§6 红线 2 纳入 `.github/copilot-instructions.md` 与 `GEMINI.md`；§12 登记全部新 finding code 与 garden code。
- [x] AC-2：`templates/minimal/AGENTS.md` 升级为标准骨架（含 `standards.location`+`先问用户` 与 `validate.mjs --project . --strict`）；新增 `templates/minimal/docs/rules/charter.md` 并纳入 `TEMPLATE_FILES`；`retro.md` 增「AI 协作复盘 / 规则回写」；`verify.md` 补证据要求；根 `AGENTS.md` 升级为参考实现且 ≤120 行。
- [x] AC-3：校验器实现 AGENTS.md 检查（`AGENTS_MISSING_SECTION`、`AGENTS_VALIDATE_CMD_MISSING`、`AGENTS_TOO_LONG`、`AGENTS_LINK_DEAD`，含嵌套文件长度/链接）与 `adopt` 预检 `preflight.agentsMd`。
- [x] AC-4：校验器实现验证/归档底线（`VERIFY_CONCLUSION_MISSING`、`VERIFY_EVIDENCE_MISSING`、`ARCHIVE_TASKS_UNCHECKED`，含 `20261226` 祖父口径；`GARDEN_RETRO_AI_REVIEW_MISSING`）、文档死链 `DOC_DEAD_LINK` 与 AI 适配层扩容检测。
- [x] AC-5：新增/更新测试覆盖上述规则并全部通过；`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test` 均退出码 0；版本五处同步 `3.32.0`，`CHANGELOG.md`/`README.md`/`migration-guide.md`/`charter.md` 更新；change 归档后复验通过。

## Impact

- 消费项目新增 warning 级 finding（`--strict` 失败），旧项目需按 `migration-guide.md` 升级 `AGENTS.md` 与 `verify.md`；历史归档由日期祖父条款豁免。
- `init`/`adopt` 新生成 `docs/rules/charter.md`；已有项目按保守默认跳过已存在文件；`preflight` 输出新增 `agentsMd` 字段。
- `schemaVersion` 不变；CLI 参数与退出码语义不变。
