# P1-7 规则型 skill 母版去项目耦合 Implementation Plan

**Goal:** 去除 TX/ST 规则母版中的项目专有模块名，改为通用模块代号 + 可配置映射说明，并在模板与契约中写明映射约定。

**Architecture:** 母版 references 保持通用规则语义；项目具体模块名通过覆盖层 `模块映射:` 声明；契约 §2.1 与 `templates/minimal/docs/rules/README.md` 同步约定；测试锁定无项目专有标识残留。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-rule-skill-genericity-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 母版通用化
- [x] `transaction-rules.md` 模块识别去项目化、版本 1.1
- [x] `structure-rules.md` 模块识别与 ST-05 反例去项目化、版本 1.1

### Task 3: 契约与模板
- [x] `contract/harness-contract.md` §2.1 补充模块代号与 `模块映射:` 约定
- [x] `templates/minimal/docs/rules/README.md` 增加模块映射示例

### Task 4: 测试
- [x] 新增 `tests/rule-skills-genericity.test.mjs`

### Task 5: 版本与验证归档
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.8.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
