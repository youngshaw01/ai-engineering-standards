# P1-11 adopt 预检 Implementation Plan

**Goal:** adopt / dry-run 预检已有厚 AI 规则适配层文件，输出预计失败项、整改指引与薄指针模板；标准库提供薄指针模板并登记。

**Architecture:** `redlines.mjs` 抽出共享检测 `inspectThickAiRules`；`templates/adapters/thin-ai-rules.md` 提供模板；`template.mjs` 输出 `preflight.thickAiRules`；契约/README 同步。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-adopt-preflight-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 共享检测与模板
- [x] `src/lib/redlines.mjs` 抽出 `inspectThickAiRules`
- [x] 新增 `templates/adapters/thin-ai-rules.md`
- [x] `src/lib/paths.mjs` `LAYER0_LAYOUT` 登记 `templates/adapters`

### Task 3: adopt 预检输出
- [x] `src/lib/template.mjs` 增加 `preflight.thickAiRules`（含整改指引与模板片段）

### Task 4: 文档与契约
- [x] `contract/adoption-contract.md` 预检说明
- [x] `contract/harness-contract.md` §2 布局与 §6 红线 2 同步
- [x] `README.md` 已有项目章节提示 `preflight`

### Task 5: 测试、版本与归档
- [x] 新增 `tests/adopt-preflight.test.mjs`
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.12.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
