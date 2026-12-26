# Design — feature-agents-md-safety-floor-001

> 跨模块/契约级变更；涉及契约 §4/§5.4/§6/§7/§8/§12、模板、校验器与测试。

## Charter 核对

| 条款 | 是否影响 | 结论 / 证据 |
| --- | --- | --- |
| 1 未验证不得声称通过 | 是 | 新校验强化 verify 结论/证据与归档任务完成检查，并要求实测证据 |
| 2 校验器独立于 init/adopt | 否 | 校验逻辑在 `validate` 侧独立实现，`preflight` 复用只读检查函数，不依赖生成器自证 |
| 3 零第三方依赖 | 否 | 仅用 Node.js 标准库（`fs`/`path`） |
| 4 禁止复制标准树 | 否 | 未在项目内复制规则树；仅模板骨架与薄指针 |
| 5 禁止平行 SSOT | 否 | 规格仍以 `contract/harness-contract.md` 为唯一 SSOT；模板/校验/文档保持引用 |
| 6 禁止无契约目录创新 | 否 | 未新增目录；新模板文件落在已登记 `templates/minimal/docs/rules/` |
| 7 保守默认 | 是 | `adopt` 不改写已有 `AGENTS.md`/`charter.md`；历史归档按日期祖父豁免 |
| 8 契约修改走 spec → plan | 是 | 已先落 `docs/superpowers/specs/2026-12-26-agents-md-safety-floor-design.md` 与 `docs/superpowers/plans/2026-12-26-agents-md-safety-floor.md` |
| 9 变更留痕 | 是 | change 单元、spec/plan、CHANGELOG、charter 变更记录与归档 verify |

## 方案

- 新增 `src/lib/markdown-links.mjs`：解析代码块外的相对 markdown 链接并判定死链，供 AGENTS.md 与文档死链检查复用。
- 新增 `src/lib/agents-md.mjs`：`findAgentsFindings(projectRoot)` 返回 warning findings（根必需章节/校验命令/长度/死链；嵌套文件长度/死链），`validateConsumer` 与 `buildPreflight` 共用。
- `src/validate.mjs`：新增 `checkVerifyEvidence`（进行中与日期前缀 ≥ `20261226` 归档 change 的 verify 结论/AC 证据/归档 tasks 未勾选）与 `checkDeadDocLinks`；`gardenReport` 增 `GARDEN_RETRO_AI_REVIEW_MISSING`。
- 常量集中在 `src/lib/paths.mjs`（`AGENTS_MAX_LINES`、`AGENTS_REQUIRED_SECTIONS`、`SAFETY_FLOOR_EFFECTIVE_DATE`、`AI_RULE_FILES`、`TEMPLATE_FILES`、`GARDEN_CODES`），契约测试断言与契约文本对齐。

## 备选方案

| 方案 | 优点 | 缺点 | 结论 |
| --- | --- | --- | --- |
| 新 check 全部 error | 强约束 | 破坏既有项目与历史归档，违背祖父原则 | 否决；统一 warning（`--strict` 失败） |
| 归档全部追溯检查 | 一致性高 | 旧归档大量格式差异，需改写只读历史 | 否决；以日期前缀 `20261226` 为生效边界 |
| AGENTS 检查复用 `validate` 内联 | 文件少 | 与 preflight 重复实现易漂移 | 否决；抽 `agents-md.mjs` 同源 |

## 影响面

- 消费项目：新增 8 个 warning code、1 个 garden info code、1 个模板文件与 `preflight.agentsMd` 字段；CLI 与 `schemaVersion` 不变。
- 标准库自身：根 `AGENTS.md` 与模板升级、版本 3.32.0、测试数量增加、归档变更 1 个。
- 回滚：VCS 回滚本变更修改文件；历史归档不被改写。
