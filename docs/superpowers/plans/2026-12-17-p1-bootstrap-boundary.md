# P1-2 自举消费例外 Implementation Plan

**Goal:** 消除契约「禁止 Layer 0 出现 `.harness/`」与自举事实的冲突，定义自举消费例外与检查边界，并让校验器显式实现。

**Architecture:** 契约新增 §2.3；`paths.mjs` 提供自举目录/标记常量；`layer0.mjs` 检测 `.harness/` 合法性并返回 `selfHosting`；消费结构仍由 `--project . --strict` 校验。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-bootstrap-boundary-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 契约更新
- [x] 修订 `contract/harness-contract.md` §2 禁止条款、新增 §2.3、§12 Layer 0 error

### Task 3: 校验器实现
- [x] `src/lib/paths.mjs`：`LAYER0_SELF_HOSTING_DIR` / `LAYER0_SELF_HOSTING_MARKER`
- [x] `src/lib/layer0.mjs`：显式检测自举 `.harness/`，缺失标记报 `LAYER0_SELF_HOSTING_INVALID`

### Task 4: 测试
- [x] `tests/layer0-layout.test.mjs` 自举例外/缺失标记用例
- [x] `tests/contract.test.mjs` 契约 §2.3 与 finding code 登记

### Task 5: 版本与验证归档
- [x] 同步 `VERSION`/版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.5.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
