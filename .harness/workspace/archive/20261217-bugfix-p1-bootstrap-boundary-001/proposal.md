# Proposal — bugfix-p1-bootstrap-boundary-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-2
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-bootstrap-boundary-design.md`

## Why

- 契约 §2 原文禁止 Layer 0 根目录出现 `.harness/`，与本仓库自举为 v3 消费项目（`.harness/project.yaml` + `workspace/`，且 `node src/validate.mjs --project . --strict` 必须通过）直接矛盾。
- 审核要求：在契约中增加「自举消费例外」并定义 Layer 0 自检 / 消费检查边界，校验器显式实现该例外，消除口径冲突。

## What Changes

- 契约 §2 修订禁止条款，新增 §2.3「自举消费例外」：说明 `.harness/` 仅作为自举元数据允许存在、必须含 `project.yaml` 标记、仍受 §3.3 禁止路径与红线 1 约束，并划分 Layer 0 自检与消费检查边界。
- 契约 §12 的 Layer 0 自检 error 增补 `LAYER0_SELF_HOSTING_INVALID`。
- `src/lib/paths.mjs` 新增自举目录/标记常量；`src/lib/layer0.mjs` 显式识别 `.harness/`：存在且含 `project.yaml` 时视为自举消费例外（返回 `selfHosting: true`），存在但缺失标记时报 `LAYER0_SELF_HOSTING_INVALID`；消费结构仍由 `--project . --strict` 校验。
- 测试新增自举例外/缺失标记/契约登记用例；同步 `VERSION`、契约版本头、`.harness/project.yaml` → `3.5.0`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不迁出或改名 `.harness/` 自举元数据。
- 不处理 P1-5..P1-13 与全部 P2。
- 不修改 `schemaVersion`（保持 `3.0.0`）；不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：契约 §2 消除冲突，新增 §2.3 自举消费例外（允许条件、`project.yaml` 标记、§3.3/红线约束、Layer 0 自检与消费检查边界）；§12 登记 `LAYER0_SELF_HOSTING_INVALID`。
- [x] AC-2：`validateLayer0` 显式实现例外：`.harness/` 含 `project.yaml` 时不报未登记/非法且 `selfHosting: true`；缺 `project.yaml` 时报 `LAYER0_SELF_HOSTING_INVALID`；消费结构校验仍由 `--project . --strict` 承担。
- [x] AC-3：新增测试覆盖自举例外、缺失标记、契约 §2.3/`LAYER0_SELF_HOSTING_INVALID` 登记，并全部通过。
- [x] AC-4：`VERSION`、契约版本头、`.harness/project.yaml` 同步为 `3.5.0`；`CHANGELOG.md` 含 3.5.0 条目；`docs/rules/charter.md` 补登；`docs/superpowers/` 含 spec 与 plan；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 标准库自举口径统一：契约允许受控的自举 `.harness/`，Layer 0 自检对异常 `.harness/` 新增显式报错。
- 消费项目校验逻辑不变；既有 Layer 0 临时目录测试不受影响（无 `.harness/` 时不检查）。
