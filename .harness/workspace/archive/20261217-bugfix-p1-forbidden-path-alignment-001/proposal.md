# Proposal — bugfix-p1-forbidden-path-alignment-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-8
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-forbidden-path-alignment-design.md`

## Why

- 契约 §3.3 写 `harness.yaml`，但实现只检查 `.harness/harness.yaml`，根级路径是否禁止措辞不清。
- 契约 §3.3 将 v1 Blueprint 配置列为禁止项，§6 红线 4 与 §12 均要求为 error，但 `src/validate.mjs` 仅报 warning `LEGACY_V1_BLUEPRINT`。
- `tests/forbidden-paths.test.mjs` 硬编码路径清单，未从契约 §3.3 驱动，存在契约与实现漂移风险。

## What Changes

- `contract/harness-contract.md`：
  - §3.3 拆为「禁止路径」表（六项精确路径，与 `FORBIDDEN_LEGACY_PATHS` 一一对应）与「禁止配置内容」表（v1 Blueprint 配置 → error `LEGACY_V1_BLUEPRINT`；`project.json` → warning `LEGACY_V2_JSON`）。
  - 统一措辞为 `.harness/harness.yaml`，并说明其同时是 adopt 阻断型 v1 信号、validate 同时报 `FORBIDDEN_PATH` error 与 `LEGACY_V1_HARNESS_YAML` warning。
  - §6 红线 4 明确 §3.3 禁止路径与 v1 Blueprint 配置均为 error。
  - §12 error 清单增加 `LEGACY_V1_BLUEPRINT`；warning 清单改为 `LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON`。
- `src/validate.mjs`：`scanLegacy` 结果中 `LEGACY_V1_BLUEPRINT` 记为 error（path `.harness/project.yaml`）；`LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON` 保持 warning，并补充对应路径。
- `tests/forbidden-paths.test.mjs`：
  - 从契约 §3.3「禁止路径」表解析清单，断言与 `FORBIDDEN_LEGACY_PATHS` 一致（禁止硬编码第二份清单）。
  - 新增用例：`.harness/project.yaml` 含 v1 Blueprint 配置时 `validate` 报 error `LEGACY_V1_BLUEPRINT`。
- 版本同步 `3.9.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理 P1-9..P1-13 与全部 P2。
- 不新增禁止路径（如根级 `harness.yaml`）；不修改 `schemaVersion`（保持 `3.0.0`）。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：契约 §3.3 使用 `.harness/harness.yaml` 精确路径并拆分「禁止路径」表（六项，与 `FORBIDDEN_LEGACY_PATHS` 一一对应）与「禁止配置内容」表（v1 Blueprint error、`project.json` warning）；§6 红线 4 与 §12 级别清单同步。
- [x] AC-2：`src/validate.mjs` 对 `LEGACY_V1_BLUEPRINT` 报 error（path `.harness/project.yaml`），`LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON` 保持 warning；`LEGACY_V1_BLUEPRINT` 使 `ok` 失败（退出码 1）。
- [x] AC-3：`tests/forbidden-paths.test.mjs` 从契约 §3.3 解析路径清单并与 `FORBIDDEN_LEGACY_PATHS` 比对；新增 Blueprint error 用例；全套测试通过。
- [x] AC-4：`VERSION` / 契约版本头 / `.harness/project.yaml` 同步 `3.9.0`；CHANGELOG 与 charter 记录本次变更；spec/plan 存在；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- v1 Blueprint 配置项目在 `validate` 阶段从 warning 变为 error（与契约既有要求一致；`adopt` 原本已阻断 exit 3）。
- `schemaVersion` 与消费项目配置字段不变；契约与实现清单一致，测试从契约解析防漂移。
