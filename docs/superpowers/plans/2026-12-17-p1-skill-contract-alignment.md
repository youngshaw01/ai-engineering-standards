# P1-6 流程型 skill 薄指针化与契约对齐 Implementation Plan

**Goal:** 将流程型 skill 正文改为纯指针，把提交协议写入契约 §11.1，统一覆盖层与 `--force` 口径，并同步 3.7.0。

**Architecture:** 契约 `contract/harness-contract.md` 作为流程型 skill 的唯一正文 SSOT；`adoption-contract.md` 与 `templates/minimal/docs/rules/README.md` 同步口径；skill 只保留触发说明与引用路径；测试锁定防漂移。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-skill-contract-alignment-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 契约与模板对齐
- [x] `contract/harness-contract.md` §2.1 覆盖层统一为 `docs/rules/detail/` + `覆盖规则:`
- [x] `contract/harness-contract.md` §11 对齐 `--force` 并新增 §11.1 提交协议（git/SVN）
- [x] `contract/adoption-contract.md` §2 补充 `--force` 语义
- [x] `templates/minimal/docs/rules/README.md` 写入覆盖层约定

### Task 3: skill 薄指针化
- [x] `harness-adopt` 正文改为纯指针（移除退出码/禁路径/校验/禁 `--force` 复述）
- [x] `harness-vcs` 正文改为纯指针（引用契约 §11.1 与 adoption-contract §4.1）
- [x] `harness-flow` 正文改为纯指针（引用契约 §4/§11/§12 与同级 skill）
- [x] `java-code-review` 覆盖层路径统一为 `docs/rules/detail/*.md`

### Task 4: 测试
- [x] 新增 `tests/skills-contract-alignment.test.mjs`
- [x] 必要时补充 `tests/contract.test.mjs` 断言

### Task 5: 版本与验证归档
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.7.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
