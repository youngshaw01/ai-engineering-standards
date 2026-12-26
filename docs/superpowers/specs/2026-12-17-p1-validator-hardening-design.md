# 审核 P1 校验器加固设计规格（P1-1 / P1-3 / P1-4）

> 日期：2026-12-17
> 状态：已批准（随变更单元 `bugfix-p1-validator-hardening-001` 实施）
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-1、P1-3、P1-4

## 1. 背景与目标

审核报告指出三类校验器绕过/过弱问题：

- **P1-1**：verify 只引用任意一个 AC ID 即通过；进行中 proposal 不写 AC 即整体 opt-out；归档前结论未校验；模板虽含 AC 但未强制。
- **P1-3**：红线 1 扫描仅限 `docs/`、签名目录固定 8 个且不含变体、阈值未写入契约；红线 2 仅匹配 L0/L1/L4 三式，与契约「含 L0-L5 章节结构」不一致。
- **P1-4**：Layer 0 自检只做 `existsSync`，缺少 `.trae/skills` 与 `contract/harness-system-design.md` 登记，无法发现 skill 包缺失或缺少 `SKILL.md`，也未复用消费项目红线检查。

## 2. 决策

| 决策点 | 结论 |
| --- | --- |
| AC 强制范围 | 进行中 change 的 proposal **必须**含 `AC-<n>`，否则 warning `PROPOSAL_AC_MISSING`；历史归档未采用 AC 的旧变更由 garden 观测、不追溯报错 |
| AC 逐条覆盖 | 提取 proposal AC 集合与 verify AC 集合，缺任一项报 warning `VERIFY_AC_UNCOVERED` 并列出缺失 ID |
| 结论校验 | verify 存在 `## 结论` 且含 `待验证/待补充/不通过/未通过` 时报 warning `VERIFY_CONCLUSION_NOT_PASS` |
| 红线 1 | 契约 §6 明确签名目录集合、≥3 阈值、变体匹配（`<签名>-*`/`<签名>_*`）、扫描范围（仓库根递归，含 `.harness/`/`vendor/` 等，跳过 `.git`/`.svn`/`node_modules`）、豁免仅 `docs/_legacy/` 子树 |
| 红线 2 | 匹配 `L0`–`L5` Markdown 标题（`#{1,6}` + `L0..L5`）及原有 L0/L1/L4 典型标题文字；契约 §6 与常量一致性由测试守护 |
| Layer 0 自检 | `LAYER0_LAYOUT` 增补 `.trae/skills`、`contract/harness-system-design.md`、`src/lib`；校验登记 skill 存在且含 `SKILL.md`（`MISSING_LAYER0_SKILL` / `LAYER0_SKILL_INVALID`）；复用红线 1/2 检查 |
| 模块拆分 | 红线 1/2 检查抽到 `src/lib/redlines.mjs`，由消费校验器与 `layer0.mjs` 共用 |
| 版本 | bump `3.4.0`；`schemaVersion` 保持 `3.0.0` |

## 3. 变更内容

### 3.1 契约（`contract/harness-contract.md`）

- §2 布局树补 `contract/harness-system-design.md` 与 `src/lib/`。
- §4.4 改为进行中 AC 强制 + verify 逐条比对 + 结论非待验证/不通过 + 归档历史 grandfather。
- §6 红线 1/2 写清扫描范围、签名集合、阈值、变体、跳过目录、豁免范围与 L0-L5 模式。
- §12 增加新 warning 码与 Layer 0 自检 error 码说明。

### 3.2 校验实现

- `src/lib/paths.mjs`：增补 `LAYER0_LAYOUT`、`LAYER0_REQUIRED_SKILLS`、`REDLINE_SCAN_SKIP_DIRS`，更新 `THICK_RULE_PATTERNS`。
- `src/lib/redlines.mjs`：新增 `checkStandardsTreeCopy`、`checkThickAiRules`。
- `src/lib/layer0.mjs`：skill 存在性/`SKILL.md` 检查 + 复用红线 1/2。
- `src/validate.mjs`：接入红线模块；`checkVerifyAcCoverage` 逐条比对 AC、`PROPOSAL_AC_MISSING` 与 `VERIFY_CONCLUSION_NOT_PASS`。

### 3.3 测试

- `tests/standards-tree-copy.test.mjs`：仓库根/vendor/`.harness/standards` 复制、变体目录名、非 `docs/_legacy` 不豁免。
- `tests/thick-copy.test.mjs`：L2/L3/L5 标题命中，薄指针正文提及 `L0-L5` 不误报。
- `tests/v31-intent-evidence.test.mjs`：部分 AC 缺失、进行中无 AC、待验证结论、归档旧变更 grandfather。
- `tests/layer0-layout.test.mjs`：登记 skill 缺失/无 `SKILL.md` 报错。
- `tests/contract.test.mjs`：契约 §6/§4.4/§12 与常量一致性断言。

### 3.4 记录与版本

- `VERSION`、契约版本头、`.harness/project.yaml` → `3.4.0`；`CHANGELOG.md` 新增 3.4.0；`docs/rules/charter.md` 变更记录补登；spec/plan 入库。

## 4. 验收标准

对应 proposal 的 AC-1..AC-5；以实测 validate/tests 输出为准。

## 5. 非目标

- 不处理 P1-2、P1-5..P1-13 与全部 P2。
- 不改变 `schemaVersion`；不提交版本控制。
