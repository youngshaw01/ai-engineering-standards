# Verify — bugfix-p1-forbidden-path-alignment-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过；未执行的检查不得列入「已验证」，必须在「未验证 / 缺失工具」段如实列明原因与影响（契约 §4.2）。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| 无构建步骤（Node.js 标准库直接运行） | 已验证：无需构建 | 仓库零第三方依赖 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 专项测试 | `node --test tests/forbidden-paths.test.mjs` | 已验证：4 pass / 0 fail | 终端输出 `tests 4 / pass 4 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| 全套单元/集成测试 | `node --test tests/*.test.mjs` | 已验证：116 pass / 0 fail | 终端输出 `tests 116 / pass 116 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| Layer 0 自检 | `node src/validate.mjs` | 已验证：exit 0，`ok: true`，findings `[]` | 终端 JSON 输出 |
| 自举严格校验 | `node src/validate.mjs --project . --strict` | 已验证：exit 0，errorCount 0 / warningCount 0 | 终端 JSON 输出 |

新增/调整测试覆盖：
- `tests/forbidden-paths.test.mjs`：「禁止路径」清单从契约 §3.3 表格解析并与 `FORBIDDEN_LEGACY_PATHS` 比对，不再硬编码第二份清单；新增 `.harness/project.yaml` 含 v1 Blueprint 配置时 `validate` 报 error `LEGACY_V1_BLUEPRINT`（path `.harness/project.yaml`）用例。

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux/macOS 环境复跑 | 未验证 | 本机为 Windows PowerShell 5 + Node v24.22.3；仓库无跨平台 CI 配置，未在 Linux/macOS 执行。本次改动使用 Node 标准库与跨平台 path API，预期无平台差异但未实测 |
| 真实外部 v1 Blueprint 项目回归 | 未验证 | 未对仓库外真实 v1 项目运行 `validate`；该场景由临时目录测试覆盖（`makeV3Project` + 注入 `apiVersion: harness.blueprint/v1`），未验证真实项目可能同时触发的其他 Schema 校验错误 |

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | `contract/harness-contract.md` §3.3 改为「禁止路径」表（`.harness/harness.yaml`、`.harness/rules/`、`.harness/skills/`、`.harness/knowledge/`、`.harness/wiki/`、`.standards/`，与 `FORBIDDEN_LEGACY_PATHS` 六项一致）与「禁止配置内容」表（`LEGACY_V1_BLUEPRINT` error、`LEGACY_V2_JSON` warning）；§6 红线 4 明确 error `FORBIDDEN_PATH` / `LEGACY_V1_BLUEPRINT`；§12 error 列表增加 `LEGACY_V1_BLUEPRINT`、warning 列表改为 `LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON` |
| AC-2 | 通过 | `src/validate.mjs` `legacyLevels` 将 `LEGACY_V1_BLUEPRINT` 映射为 `error`（`legacyPaths` → `.harness/project.yaml`），`LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON` 保持 `warning` 并补充路径；`errorCount` 参与 `ok` 计算，专项用例断言 `status === 1` 且 finding `level === "error"`、`path === ".harness/project.yaml"` |
| AC-3 | 通过 | `tests/forbidden-paths.test.mjs` 从契约 §3.3「禁止路径」表解析清单并与 `FORBIDDEN_LEGACY_PATHS` 比对，新增 Blueprint error 用例；`node --test tests/forbidden-paths.test.mjs` 4 pass / 0 fail；全套 116 pass / 0 fail |
| AC-4 | 通过 | `VERSION` = `3.9.0`、契约版本头 `3.9.0`、`.harness/project.yaml` `version: "3.9.0"`；`CHANGELOG.md` 新增 `[3.9.0] - 2026-12-17`；`docs/rules/charter.md` 补登本次变更；`docs/superpowers/specs/2026-12-17-p1-forbidden-path-alignment-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-forbidden-path-alignment.md` 存在；未执行 commit/push |
| AC-5 | 通过 | `node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0，输出见「测试」表；本 verify.md 已逐条引用 AC-1..AC-5 并记录实际输出 |

## 结论

通过
