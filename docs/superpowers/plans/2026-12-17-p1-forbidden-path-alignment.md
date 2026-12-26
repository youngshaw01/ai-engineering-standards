# P1-8 契约 §3.3 禁止项与实现/严重级别对齐 Implementation Plan

**Goal:** 统一契约 §3.3 禁止项措辞、Blueprint 校验级别与实现，并让测试从契约清单驱动。

**Architecture:** 契约 §3.3 提供可解析的「禁止路径」表作为单一清单；`src/lib/paths.mjs` 为实现副本；`src/validate.mjs` 按契约把 Blueprint 配置定为 error；测试解析契约与实现比对。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-forbidden-path-alignment-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 契约对齐
- [x] `contract/harness-contract.md` §3.3 拆分为禁止路径表 + 禁止配置内容表
- [x] §6 红线 4 与 §12 error/warning 清单同步 Blueprint error 与 `.harness/harness.yaml` 措辞

### Task 3: 实现与测试
- [x] `src/validate.mjs` 将 `LEGACY_V1_BLUEPRINT` 置为 error 并带路径
- [x] `tests/forbidden-paths.test.mjs` 从契约解析清单，新增 Blueprint error 用例

### Task 4: 版本与验证归档
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.9.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
