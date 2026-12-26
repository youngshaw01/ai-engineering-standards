# P1-10 init/CLI 健壮性 Implementation Plan

**Goal:** `init`/`adopt` 写盘前校验与转义参数，三工具支持 `-h/--help` 与精确参数白名单，README/契约补齐参数与退出码文档。

**Architecture:** `src/lib/template.mjs` 增加 `validateTemplateOpts` 与 YAML 双引号转义；`src/lib/cli.mjs` 改为按工具白名单并输出用法；`src/lib/yaml.mjs` 对应反转义；三入口接线；README 与契约 §11 同步。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown。

**Spec:** `docs/superpowers/specs/2026-12-17-p1-cli-robustness-design.md`

---

## Tasks

### Task 1: 变更单元与设计文档
- [x] 写 spec 与 plan
- [x] 创建 change 目录与 proposal/tasks

### Task 2: 写盘前校验与转义
- [x] `src/lib/template.mjs` 增加 `validateTemplateOpts`、入口校验、YAML 双引号转义
- [x] `src/lib/yaml.mjs` 双引号值反转义

### Task 3: CLI 白名单与帮助
- [x] `src/lib/cli.mjs` 工具级白名单、`-h/--help` 用法、统一错误退出
- [x] `src/init.mjs` / `src/adopt.mjs` / `src/validate.mjs` 接线

### Task 4: 文档与契约
- [x] `README.md` 参数/退出码表、测试命令改 `node --test`
- [x] `contract/harness-contract.md` §11 失败码/帮助/白名单

### Task 5: 测试、版本与归档
- [x] 更新 `tests/cli-args.test.mjs`，新增 `tests/cli-robustness.test.mjs`
- [x] 同步 `VERSION`/契约版本头/`project.yaml`/`CHANGELOG.md`/`charter.md` 到 `3.11.0`
- [x] 运行 validate / strict / tests，写 verify.md 并归档
