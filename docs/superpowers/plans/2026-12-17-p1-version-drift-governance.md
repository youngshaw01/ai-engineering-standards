# P1-5 版本漂移与文档治理 Implementation Plan

**Goal:** 增加版本一致性、文档 `changes/` 死路径、未替换占位符校验，并清理自举遗留、同步 3.6.0。

**Architecture:** 新增 `src/lib/consistency.mjs` 提供治理检查；`layer0.mjs`（error）与 `validate.mjs` 消费校验（warning）接入；契约 §12 登记新码。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-version-drift-governance-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 治理检查实现
- [x] `src/lib/consistency.mjs`：版本一致性 / 消费版本漂移 / 死路径 / 占位符
- [x] `src/lib/layer0.mjs`、`src/validate.mjs` 接入
- [x] 契约 §12 登记新 code 与检查范围

### Task 3: 自举遗留修复
- [x] `docs/knowledge/README.md` 占位符替换
- [x] `CHANGELOG.md` 死路径修正 + 2026-10-29 归档补记
- [x] `docs/rules/charter.md` 变更记录补登
- [x] `AGENTS.md` / `contract/migration-guide.md` 陈旧版本字样更新

### Task 4: 测试
- [x] `tests/governance.test.mjs` 新增治理用例
- [x] `tests/contract.test.mjs` 新 code/范围登记断言

### Task 5: 版本与验证归档
- [x] 同步 `VERSION`/版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.6.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
