# Proposal — bugfix-p1-adopt-preflight-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-11
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-adopt-preflight-design.md`

## Why

- `validate` 对已有厚 AI 规则适配层文件（`AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md`，>60 行或含 L0–L5 章节特征）报 `REDLINE_THICK_AI_RULES` error，但 `adopt` / `--dry-run` 不预检，接入后才失败。
- 标准库缺少 ≤60 行薄指针适配层模板，用户没有整改参考。

## What Changes

- `src/lib/redlines.mjs`：抽出 `inspectThickAiRules(projectRoot)` 供 validate 与 adopt 共用；`checkThickAiRules` 行为保持不变。
- 新增 `templates/adapters/thin-ai-rules.md`（≤60 行通用薄指针模板），登记到 `src/lib/paths.mjs` `LAYER0_LAYOUT` 与契约 §2。
- `src/lib/template.mjs`：`applyTemplates` 输出新增 `preflight.thickAiRules`（`path`、`lines`、`reasons`、`wouldFail: REDLINE_THICK_AI_RULES`、整改指引、`pointerTemplate` 片段）；不改变退出码与写盘行为。
- 文档：`contract/adoption-contract.md`、`contract/harness-contract.md` §6 红线 2、`README.md` 同步预检与模板说明。
- 测试：新增 `tests/adopt-preflight.test.mjs`。
- 版本同步 `3.12.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不自动改写/删除已有厚规则文件；不把适配层文件写入消费项目。
- 不改变 adopt 退出码（仍为 0 成功 / 2 冲突 / 3 legacy / 4 VCS 歧义）。
- 不处理 P1-12/P1-13 与全部 P2。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`inspectThickAiRules` 与 `checkThickAiRules` 共用检测逻辑；`adopt` / `adopt --dry-run` 输出 `preflight.thickAiRules`，命中项含 `path`、`lines`、`reasons`、`wouldFail: REDLINE_THICK_AI_RULES`、整改指引与 ≤60 行指针模板片段；薄文件不误报；不改变退出码与写入行为。
- [x] AC-2：新增 `templates/adapters/thin-ai-rules.md`（≤60 行、无 L0–L5 章节特征），登记到 `LAYER0_LAYOUT` 与契约 §2。
- [x] AC-3：`contract/adoption-contract.md`、`contract/harness-contract.md` §6、`README.md` 同步预检与模板说明。
- [x] AC-4：新增 `tests/adopt-preflight.test.mjs` 覆盖 AC-1/AC-2/AC-3；版本同步 `3.12.0` 并记录 CHANGELOG/charter；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5。

## Impact

- `adopt` / `adopt --dry-run` JSON 输出新增 `preflight` 字段（additive）；用户接入前即可看到预计失败项与整改模板。
- validate 红线 2 判定不变；`templates/adapters/` 新增为标准库布局的一部分。
- `schemaVersion` 保持 `3.0.0`。
