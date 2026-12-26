# P1-12 模板写入路径边界 Implementation Plan

**Goal:** `init`/`adopt` 写盘前拒绝模板目标路径中的 symlink/junction 与越界 realpath，防止改写项目外文件。

**Architecture:** `template.mjs` 新增 `inspectUnsafeTemplateTargets` 并在 `applyTemplates` 写盘前调用，失败返回 `UNSAFE_PATH`（退出码 1）；契约/README 同步；新增边界负向测试。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-template-path-boundary-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 路径边界检查
- [x] `src/lib/template.mjs` 新增 `inspectUnsafeTemplateTargets` 与 `applyTemplates` 写盘前调用

### Task 3: 文档与契约
- [x] `contract/harness-contract.md` §11 写盘边界
- [x] `contract/adoption-contract.md` §2 同步
- [x] `README.md` 退出码表补 `UNSAFE_PATH`

### Task 4: 测试、版本与归档
- [x] 新增 `tests/template-path-boundary.test.mjs`
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.13.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
