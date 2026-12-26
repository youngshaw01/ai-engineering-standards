# Verify — bugfix-p1-version-drift-governance-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过，未执行的检查不得列入「已验证」，必须在「未验证 / 缺失工具」段如实列明原因与影响（契约 §4.2）。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| 无构建步骤（Node.js 标准库直接运行） | 已验证：无需构建 | 仓库零第三方依赖 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 全套单元/集成测试 | `node --test tests/*.test.mjs` | 已验证：107 pass / 0 fail | 终端输出 `tests 107 / pass 107 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| Layer 0 自检 | `node src/validate.mjs` | 已验证：exit 0，`ok: true`，findings `[]` | 终端 JSON 输出 |
| 自举严格校验 | `node src/validate.mjs --project . --strict` | 已验证：exit 0，errorCount 0 / warningCount 0 | 终端 JSON 输出 |

新增/更新的测试覆盖：
- `tests/governance.test.mjs`：自举仓库无治理告警；Layer 0 `VERSION_DRIFT` 三源比对；消费项目 `STANDARDS_VERSION_DRIFT`；`DEAD_CHANGE_PATH` 归档提示/不存在与 `docs/superpowers/` 排除；`PLACEHOLDER_UNRESOLVED`；Layer 0 不扫描 `templates/` 且死路径/占位符为 error。
- `tests/contract.test.mjs`：§12 登记 `VERSION_DRIFT`、`STANDARDS_VERSION_DRIFT`、`DEAD_CHANGE_PATH`、`PLACEHOLDER_UNRESOLVED`。

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux/macOS 环境复跑 | 未验证 | 本机为 Windows PowerShell 5 + Node v24.22.3；仓库无跨平台 CI 配置，未在 Linux/macOS 执行。实现使用 path/fs 通用 API，预期无平台差异但未实测 |
| 真实外部消费项目回归 | 未验证 | 未对仓库外真实消费项目运行；新增 warning 在 `--strict` 下失败，首次升级的消费项目可能需修复版本漂移/占位符/死路径 |

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | `src/lib/consistency.mjs` `checkLayer0VersionConsistency` 比对 `VERSION` / 契约版本头 / CHANGELOG 首条 / 自举 `project.yaml standards.version`，不一致报 error `VERSION_DRIFT`；`checkConsumerVersionDrift` 比对消费项目 `standards.version` 与标准库 `VERSION`，不一致报 warning `STANDARDS_VERSION_DRIFT`；`tests/governance.test.mjs` 对应用例通过 |
| AC-2 | 通过 | `checkDeadChangePaths` 扫描 `CHANGELOG.md` + `docs/**/*.md`（跳过 `docs/superpowers/`、`docs/references/`、`docs/_legacy/` 与 `.harness/`），能给出归档路径或不存在提示；`checkUnresolvedPlaceholders` 检测双花括号全大写占位符，Layer 0 不扫描 `templates/`；`tests/governance.test.mjs` 用例通过 |
| AC-3 | 通过 | `docs/knowledge/README.md` 占位符改为 `2026-10-13`；`CHANGELOG.md` 3.2.0 死路径改为归档路径并补记 2026-10-29 两项归档；`docs/rules/charter.md` 补登 10-29/10-30 记录；`AGENTS.md` 改为 `v3 入口`；`contract/migration-guide.md` 改为 `（v3）`；契约 §12 已登记新码与扫描范围 |
| AC-4 | 通过 | 新增/更新测试 107 pass / 0 fail；`VERSION` = `3.6.0`、契约版本头 `3.6.0`、`.harness/project.yaml` `version: "3.6.0"`；`CHANGELOG.md` 新增 `[3.6.0] - 2026-12-17`；`charter.md` 补登本次变更；`docs/superpowers/specs/2026-12-17-p1-version-drift-governance-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-version-drift-governance.md` 存在；未执行 commit/push |
| AC-5 | 通过 | 上述三条命令均退出码 0，输出见「测试」表；本 verify.md 已逐条引用 AC-1..AC-5 并记录实际输出 |

## 结论

通过
