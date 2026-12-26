# Verify — bugfix-p1-bootstrap-boundary-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过，未执行的检查不得列入「已验证」，必须在「未验证 / 缺失工具」段如实列明原因与影响（契约 §4.2）。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| 无构建步骤（Node.js 标准库直接运行） | 已验证：无需构建 | 仓库零第三方依赖 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 全套单元/集成测试 | `node --test tests/*.test.mjs` | 已验证：101 pass / 0 fail | 终端输出 `tests 101 / pass 101 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| Layer 0 自检 | `node src/validate.mjs` | 已验证：exit 0，`ok: true`，`selfHosting: true`，findings `[]` | 终端 JSON 输出 |
| 自举严格校验 | `node src/validate.mjs --project . --strict` | 已验证：exit 0，errorCount 0 / warningCount 0 | 终端 JSON 输出 |

新增/更新的测试覆盖：
- `tests/layer0-layout.test.mjs`：`.harness/` 含 `project.yaml` → `selfHosting: true`、无 `LAYER0_SELF_HOSTING_INVALID` / `UNREGISTERED_LAYER0_DIR`；`.harness/` 缺 `project.yaml` → `LAYER0_SELF_HOSTING_INVALID`。
- `tests/contract.test.mjs`：§12 登记 `LAYER0_SELF_HOSTING_INVALID`；契约含 §2.3「自举消费例外」、`.harness/project.yaml`、检查边界与 `--project . --strict`。

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux/macOS 环境复跑 | 未验证 | 本机为 Windows PowerShell 5 + Node v24.22.3；仓库无跨平台 CI 配置，未在 Linux/macOS 执行。改动使用 path/fs 通用 API，预期无平台差异但未实测 |
| 真实外部消费项目回归 | 未验证 | 未对仓库外真实消费项目运行校验；本次改动不影响消费项目路径与配置 Schema |

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | 契约 §2 禁止条款已改为禁止从其他项目复制的 `.harness/` 元副本并指向 §2.3；新增 §2.3 自举消费例外（标记、§3.3/红线约束、检查边界）；§12 Layer 0 error 增补 `LAYER0_SELF_HOSTING_INVALID` |
| AC-2 | 通过 | `src/lib/paths.mjs` 新增 `LAYER0_SELF_HOSTING_DIR` / `LAYER0_SELF_HOSTING_MARKER`；`src/lib/layer0.mjs` 检测 `.harness/`：含 `project.yaml` 时 `selfHosting: true` 且不报 finding，缺失标记报 `LAYER0_SELF_HOSTING_INVALID`；消费结构仍由 `validateConsumer` 独立校验（`--project . --strict` 通过） |
| AC-3 | 通过 | `tests/layer0-layout.test.mjs` 新增 2 个自举用例；`tests/contract.test.mjs` 新增 1 个契约登记用例；全套测试 101 pass / 0 fail |
| AC-4 | 通过 | `VERSION` = `3.5.0`；契约版本头 `3.5.0`；`.harness/project.yaml` `version: "3.5.0"`；`CHANGELOG.md` 新增 `[3.5.0] - 2026-12-17`；`docs/rules/charter.md` 补登；`docs/superpowers/specs/2026-12-17-p1-bootstrap-boundary-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-bootstrap-boundary.md` 存在；未执行 commit/push |
| AC-5 | 通过 | 上述三条命令均退出码 0，输出见「测试」表；本 verify.md 已逐条引用 AC-1..AC-5 并记录实际输出 |

## 结论

通过
