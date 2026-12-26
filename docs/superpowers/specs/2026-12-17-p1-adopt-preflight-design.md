# P1-11 adopt 预检不足 — Spec

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P1-11

## 问题

- `validate` 对 AI 规则适配层（`AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md`）执行红线 2 检查：>60 行或含 L0–L5 特征即 `REDLINE_THICK_AI_RULES` error。
- `adopt` / `adopt --dry-run` 当前不预检这些已有文件；接入成功后 `validate` 直接失败，用户没有整改指引或薄指针模板。
- 标准库缺少薄指针适配层模板。

## 设计

### 1. 共享检测（`src/lib/redlines.mjs`）

- 抽出 `inspectThickAiRules(projectRoot)`，返回命中列表 `{ path, lines, reasons }`；`checkThickAiRules` 复用它生成 `REDLINE_THICK_AI_RULES` findings，避免 adopt 与 validate 规则漂移。

### 2. 薄指针模板（`templates/adapters/thin-ai-rules.md`）

- 新增 ≤60 行、无 L0–L5 章节特征的通用薄指针模板：指向 `AGENTS.md`、`.harness/project.yaml`、`docs/rules/` 与标准库契约。
- 登记到 `LAYER0_LAYOUT` 与契约 §2 布局；`adopt` 不自动写入适配层文件，仅作为预检输出的整改模板。

### 3. adopt 预检输出（`src/lib/template.mjs`）

- `applyTemplates` 输出新增 `preflight`：
  ```json
  { "thickAiRules": [ { "path": "CLAUDE.md", "lines": 120, "reasons": ["..."], "wouldFail": "REDLINE_THICK_AI_RULES", "remediation": "...", "pointerTemplate": "..." } ] }
  ```
- `init` / `adopt` / `adopt --dry-run` 均输出该字段（空目录为空数组）；不改变退出码，不改写已有文件。

### 4. 文档

- `contract/adoption-contract.md` §1/§2：说明 `preflight.thickAiRules` 与整改指引、模板路径。
- `contract/harness-contract.md`：§2 布局新增 `templates/adapters/`；§6 红线 2 补充薄指针模板与 adopt 预检；版本头 `3.12.0`。
- `README.md` 已有项目章节提示 `--dry-run` 会给出 `preflight` 预计失败项。

### 5. 版本与变更单元

- 版本 `3.12.0`；变更单元 `bugfix-p1-adopt-preflight-001`，归档为 `20261217-bugfix-p1-adopt-preflight-001`。

## 验收标准

- AC-1：`inspectThickAiRules` 与 `checkThickAiRules` 共用检测逻辑；`adopt` / `adopt --dry-run` 输出 `preflight.thickAiRules`，对命中文件给出 `path`、`lines`、`reasons`、`wouldFail: REDLINE_THICK_AI_RULES`、整改指引与 ≤60 行指针模板片段；薄文件不误报；不改变退出码与写入行为。
- AC-2：新增 `templates/adapters/thin-ai-rules.md`（≤60 行、无 L0–L5 章节特征），登记到 `LAYER0_LAYOUT` 与契约 §2。
- AC-3：`contract/adoption-contract.md`、`contract/harness-contract.md` §6、`README.md` 同步预检与模板说明。
- AC-4：新增 `tests/adopt-preflight.test.mjs` 覆盖 AC-1/AC-2/AC-3；版本同步 `3.12.0` 并记录 CHANGELOG/charter；未提交版本控制。
- AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5。

## 非目标

- 不自动改写或删除已有厚规则文件（保守默认）。
- 不把适配层文件加入 `TEMPLATE_FILES`，不改变 adopt 退出码语义。
- 不处理 P1-12/P1-13 与 P2。
