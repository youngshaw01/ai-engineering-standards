# Proposal — bugfix-p1-validator-hardening-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-1、P1-3、P1-4
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-validator-hardening-design.md`

## Why

- **P1-1**：verify 只引用任一 AC 即通过，proposal 不写 AC 可整体 opt-out，归档结论未校验，模板未强制采用 AC。
- **P1-3**：红线 1 扫描仅限 `docs/`、签名/阈值未入契约且改名/其他目录可绕过；红线 2 仅匹配 L0/L1/L4，与契约「L0-L5」不符。
- **P1-4**：Layer 0 自检过弱，未登记 `.trae/skills` 与 `contract/harness-system-design.md`，删除 skill 或缺少 `SKILL.md` 不报错，也未复用消费红线检查。

## What Changes

- 契约 §2 补齐布局；§4.4 改为 AC 强制/逐条覆盖/结论校验；§6 明确红线 1/2 范围、签名、阈值、变体、跳过目录、豁免与 L0-L5；§12 增补 finding 码。
- 新增 `src/lib/redlines.mjs`，移动并增强红线 1/2 检查（仓库根递归含 `.harness/`、变体目录名、跳过 `.git`/`.svn`/`node_modules`、仅 `docs/_legacy/` 豁免；L0-L5 标题）。
- `src/lib/layer0.mjs`：校验登记 skill 存在且含 `SKILL.md`（`MISSING_LAYER0_SKILL`、`LAYER0_SKILL_INVALID`），复用红线 1/2；`src/lib/paths.mjs` 增补 `LAYER0_LAYOUT`/`LAYER0_REQUIRED_SKILLS`/`REDLINE_SCAN_SKIP_DIRS`/`THICK_RULE_PATTERNS`。
- `src/validate.mjs`：`PROPOSAL_AC_MISSING`（进行中缺 AC）、`VERIFY_AC_UNCOVERED` 逐条列出缺失 AC、`VERIFY_CONCLUSION_NOT_PASS`（待验证/不通过）；归档历史无 AC grandfather。
- 更新/新增测试与契约一致性断言；同步 `VERSION`/契约头/`.harness/project.yaml` → `3.4.0`、`CHANGELOG.md`、`docs/rules/charter.md`。

## Out of Scope

- 不处理 P1-2、P1-5..P1-13 与全部 P2。
- 不修改 `schemaVersion`（保持 `3.0.0`）；不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：进行中 proposal 缺 AC 报 `PROPOSAL_AC_MISSING`；verify 缺任一 proposal AC 报 `VERIFY_AC_UNCOVERED` 且列出全部缺失 ID；`## 结论` 含待验证/不通过报 `VERIFY_CONCLUSION_NOT_PASS`；归档历史无 AC 不追溯报错；契约 §4.4/§12 同步并有测试覆盖。
- [x] AC-2：红线 1 扫描仓库根递归含 `.harness/`/`vendor/` 与签名变体（`<签名>-*`/`<签名>_*`），仅 `docs/_legacy/` 子树豁免，跳过 `.git`/`.svn`/`node_modules`，阈值 ≥3 写入契约 §6；红线 2 覆盖 L0-L5 标题；契约↔常量一致性测试与绕过反例测试通过。
- [x] AC-3：`LAYER0_LAYOUT` 含 `.trae/skills`、`contract/harness-system-design.md`、`src/lib`；登记 skill 缺失或无 `SKILL.md` 报对应 error；Layer 0 自检复用红线 1/2；契约 §2 与 §12 同步并有测试覆盖。
- [x] AC-4：`VERSION`、契约版本头、`.harness/project.yaml` 同步为 `3.4.0`；`CHANGELOG.md` 含 3.4.0 条目；`docs/rules/charter.md` 补登；`docs/superpowers/` 含 spec 与 plan；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 消费项目校验更严格：进行中新变更必须有 AC 且 verify 逐条覆盖；红线 1 扫描范围扩大；AI 规则适配层 L0-L5 标题均判厚规则。
- 标准库 Layer 0 自检更完整：登记 skill 缺失/结构异常、红线复制均会失败。
- 归档历史未采用 AC 的变更不受追溯影响（仅 garden 观测）；`schemaVersion` 不变。
