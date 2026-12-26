# P1-8 契约 §3.3 禁止项与实现/严重级别对齐设计

> 日期：2026-12-17 · 变更：`bugfix-p1-forbidden-path-alignment-001` · 依据：审核报告 P1-8

## 问题

- `contract/harness-contract.md` §3.3 写 `harness.yaml`，实现仅检测 `.harness/harness.yaml`（`FORBIDDEN_LEGACY_PATHS`），根级 `harness.yaml` 不检测；规范措辞与机器路径不一致。
- §3.3 将 v1 `apiVersion: harness.blueprint/v1` 配置列为禁止项，§6 红线 4 与 §12 error 清单均写明 §3.3 禁止项为 error；但 `src/validate.mjs` 对 `LEGACY_V1_BLUEPRINT` 仅报 warning。
- `tests/forbidden-paths.test.mjs:14-21` 硬编码路径清单，未从契约 §3.3 解析，契约变更时测试不一定失败（第二份清单漂移风险）。

## 决策

| 事项 | 结论 |
| --- | --- |
| §3.3 结构 | 拆为「禁止路径」表（六项精确路径，与 `FORBIDDEN_LEGACY_PATHS` 一一对应）与「禁止配置内容」表（非路径形态及信号/级别） |
| `harness.yaml` 措辞 | 统一为 `.harness/harness.yaml`；说明其同时是 adopt 阻断型 v1 信号 |
| Blueprint 级别 | `LEGACY_V1_BLUEPRINT` 在 `validate` 中为 **error**（红线 4），路径 `.harness/project.yaml`；`LEGACY_V2_JSON` 保持 warning；`LEGACY_V1_HARNESS_YAML` 保持 warning（与 `FORBIDDEN_PATH` error 并存） |
| 契约同步 | §3.3 新增两张表与检测说明；§6 红线 4 明确 Blueprint 为 error；§12 error 增加 `LEGACY_V1_BLUEPRINT`、warning 调整为 `LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON` |
| 防漂移测试 | `tests/forbidden-paths.test.mjs` 改为从契约 §3.3「禁止路径」表解析并断言等于 `FORBIDDEN_LEGACY_PATHS`；新增 Blueprint 配置在 `validate` 中为 error 的用例 |

## 兼容性

- `schemaVersion` 保持 `3.0.0`；不新增配置字段。
- 行为变更：含 v1 Blueprint 配置的项目 `validate` 从 warning 变为 error（与既有契约 §3.3/红线 4 一致，`adopt` 本已阻断 exit 3）。
- 不提交版本控制。
