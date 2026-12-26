# Verify — bugfix-p1-rule-skill-genericity-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过，未执行的检查不得列入「已验证」，必须在「未验证 / 缺失工具」段如实列明原因与影响（契约 §4.2）。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| 无构建步骤（Node.js 标准库直接运行） | 已验证：无需构建 | 仓库零第三方依赖 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 新增专项测试 | `node --test tests/rule-skills-genericity.test.mjs` | 已验证：3 pass / 0 fail | 终端输出 `tests 3 / pass 3 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| 全套单元/集成测试 | `node --test tests/*.test.mjs` | 已验证：115 pass / 0 fail | 终端输出 `tests 115 / pass 115 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| Layer 0 自检 | `node src/validate.mjs` | 已验证：exit 0，`ok: true`，findings `[]` | 终端 JSON 输出 |
| 自举严格校验 | `node src/validate.mjs --project . --strict` | 已验证：exit 0，errorCount 0 / warningCount 0 | 终端 JSON 输出 |

新增测试覆盖：
- `tests/rule-skills-genericity.test.mjs`：TX/ST 母版不含 `foo-service` / `foo-dao` / `foo-manage` / `foo-merchant`；母版含通用模块代号（`svc`/`dao`/`ctl`/`lsn`）、默认约定与覆盖层 `模块映射:` 说明、版本头 `v1.1`（2026-12-17）；`ST-05` 反例为通用的 `dao` 依赖 `svc`；契约 §2.1 含 `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>`；模板 README 含模块代号映射示例。

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux/macOS 环境复跑 | 未验证 | 本机为 Windows PowerShell 5 + Node v24.22.3；仓库无跨平台 CI 配置，未在 Linux/macOS 执行。本次仅规则文档/模板/测试变更，预期无平台差异但未实测 |
| 真实外部消费项目套用母版规则 | 未验证 | 未在仓库外真实多模块项目验证覆盖层 `模块映射:` 的实际识别效果；本次仅将母版描述通用化并给出默认约定，规则编号与判定语义未变 |

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | `.trae/skills/java-transaction-management/references/transaction-rules.md` 与 `.trae/skills/java-code-structure/references/structure-rules.md` 删除全部项目专有模块名；模块代号改为通用语义 + 默认约定 + `模块映射:` 覆盖说明；`ST-05` 反例改为 `dao` 模块引用 `svc` 模块；两份文件版本头为 `v1.1`（2026-12-17）；专项测试用例 1、2 通过 |
| AC-2 | 通过 | `contract/harness-contract.md` §2.1 新增「模块映射」条目（通用模块代号默认约定 + `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>` 语法）；`templates/minimal/docs/rules/README.md` 新增「模块代号映射示例」与示例声明；专项测试用例 3 通过 |
| AC-3 | 通过 | 新增 `tests/rule-skills-genericity.test.mjs`（3 用例）覆盖无项目专有标识、通用模块说明与可配置映射、`v1.1` 版本头、模板示例与契约约定；`node --test tests/rule-skills-genericity.test.mjs` 3 pass / 0 fail；全套 115 pass / 0 fail |
| AC-4 | 通过 | `VERSION` = `3.8.0`、契约版本头 `3.8.0`、`.harness/project.yaml` `version: "3.8.0"`；`CHANGELOG.md` 新增 `[3.8.0] - 2026-12-17`；`docs/rules/charter.md` 补登本次变更；`docs/superpowers/specs/2026-12-17-p1-rule-skill-genericity-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-rule-skill-genericity.md` 存在；未执行 commit/push |
| AC-5 | 通过 | `node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0，输出见「测试」表；本 verify.md 已逐条引用 AC-1..AC-5 并记录实际输出 |

## 结论

通过
