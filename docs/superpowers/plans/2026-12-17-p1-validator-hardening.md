# 审核 P1 校验器加固 Implementation Plan

**Goal:** 完成 P1-1/P1-3/P1-4 校验器加固：AC 逐条覆盖与结论校验、红线 1/2 契约与实现对齐、Layer 0 布局与 skill 结构检查。

**Architecture:** 红线检查抽入 `src/lib/redlines.mjs`，消费校验与 Layer 0 自检共用；路径/阈值/签名常量集中 `paths.mjs` 并以契约一致性测试守护。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-validator-hardening-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 契约更新
- [x] 修订 `contract/harness-contract.md` §2 / §4.4 / §6 / §12 与版本头

### Task 3: 红线与 Layer 0 实现
- [x] `src/lib/paths.mjs`：布局/skill/跳过目录/模式常量
- [x] 新增 `src/lib/redlines.mjs`；`src/validate.mjs` 接入
- [x] `src/lib/layer0.mjs`：skill 检查 + 复用红线检查

### Task 4: AC 覆盖加固
- [x] `checkVerifyAcCoverage`：`PROPOSAL_AC_MISSING`、逐条缺失 `VERIFY_AC_UNCOVERED`、`VERIFY_CONCLUSION_NOT_PASS`

### Task 5: 测试
- [x] 更新 `tests/standards-tree-copy.test.mjs`、`tests/thick-copy.test.mjs`、`tests/v31-intent-evidence.test.mjs`、`tests/layer0-layout.test.mjs`、`tests/contract.test.mjs`

### Task 6: 版本与验证归档
- [x] 同步 `VERSION`/版本头/`project.yaml`/`CHANGELOG.md`/`charter.md`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
