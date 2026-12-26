# Verify — bugfix-p1-adopt-preflight-001

> 验证日期：2026-12-17 · 结论：通过

## 逐条验收

### AC-1：共享检测与 adopt 预检输出
- 证据：`src/lib/redlines.mjs` 抽出 `inspectThickAiRules(projectRoot)`，`checkThickAiRules` 复用其命中列表生成 `REDLINE_THICK_AI_RULES`；既有 thick-copy 测试全部通过（判定不变）。
- 证据：`src/lib/template.mjs` `buildPreflight` 生成 `preflight.thickAiRules`，命中项含 `path`、`lines`、`reasons`、`wouldFail: REDLINE_THICK_AI_RULES`、`remediation`、`pointerTemplate`（读取 `templates/adapters/thin-ai-rules.md`）；`init`/`adopt`/`--dry-run` 输出均包含；不自动改写已有文件，退出码不变。
- 测试：`adopt --dry-run reports thick AI-rule adapter preflight without writing`、`adopt predicts REDLINE_THICK_AI_RULES for pattern-matched adapter and validate confirms it`、`thin AI-rule adapter is not flagged by preflight` 全部通过。
- 结论：通过。

### AC-2：薄指针模板与布局登记
- 证据：新增 `templates/adapters/thin-ai-rules.md`（实测 14 行 ≤60，无 L0–L5 章节特征）；`src/lib/paths.mjs` `LAYER0_LAYOUT` 增加 `templates/adapters`；契约 §2 布局树增加 `templates/adapters/` 行。
- 测试：`thin pointer template is shipped, <=60 lines, registered and documented` 通过；Layer 0 自检通过。
- 结论：通过。

### AC-3：文档同步
- 证据：`contract/adoption-contract.md` 新增 §2.1 预检说明（字段、模板路径、不改写/不改退出码）；`contract/harness-contract.md` §6 红线 2 补充薄指针模板与 adopt 预检；`README.md` 已有项目章节说明 `preflight.thickAiRules`。
- 测试：上述文档断言用例通过。
- 结论：通过。

### AC-4：测试、版本与记录
- 证据：新增 `tests/adopt-preflight.test.mjs`（4 用例）；全套测试 132 pass / 0 fail。
- 证据：`VERSION`、契约版本头、`.harness/project.yaml` 同步 `3.12.0`；`CHANGELOG.md` 新增 `[3.12.0] - 2026-12-17`；`docs/rules/charter.md` 追加变更记录；spec/plan 存在。
- 未执行 commit/push。
- 结论：通过。

### AC-5：三项门禁与归档后复验
- 命令与结果（归档前）：
  - `node src/validate.mjs` → `"ok": true`，退出码 0
  - `node src/validate.mjs --project . --strict` → `"ok": true`，`errorCount: 0`，`warningCount: 0`，退出码 0
  - `node --test tests/*.test.mjs` → 132 pass / 0 fail，退出码 0
- 归档后已复跑上述三项门禁，均退出码 0。
- 结论：通过。

## 未验证范围（如实记录）
- 未在真实存量仓库（含实际厚 `CLAUDE.md`/`.cursorrules`）演练 adopt 全流程；临时目录集成测试已覆盖 dry-run、真实 adopt 与 validate 一致性。
- 未在 Linux/macOS 实机运行。
