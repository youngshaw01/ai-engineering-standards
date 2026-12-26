# P1-9 消费项目标准库本地路径 Implementation Plan

**Goal:** 为消费项目记录标准库本地路径 `standards.location`，并在模板与 Prompt 中提供「未知先问用户」兜底。

**Architecture:** schema 增加可选 `standards.location`；`template.mjs` 在 init/adopt 渲染模板时计算并注入路径；模板与 Prompt 引用该字段；测试锁定字段、生成结果与兜底文案。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown、JSON Schema。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-standards-location-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: Schema 与生成
- [x] `contract/project-config.schema.json` 增加可选 `standards.location`
- [x] `templates/minimal/.harness/project.yaml` 增加 `location`
- [x] `src/lib/template.mjs` 计算并注入 `STANDARDS_LOCATION`
- [x] 自举 `.harness/project.yaml` 增加 `location: "."`

### Task 3: 模板与 Prompt 兜底
- [x] `templates/minimal/AGENTS.md` 写路径指引与「先问用户」
- [x] `.harness/workspace/changes/README.md`、`.harness/README.md` 同步
- [x] `templates/bootstrap/prompts/COORDINATOR.md` 同步
- [x] 契约 §7 补充字段职责

### Task 4: 测试
- [x] 新增 `tests/standards-location.test.mjs`

### Task 5: 版本与验证归档
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.10.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
