# Verify — bugfix-p1-skill-contract-alignment-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过，未执行的检查不得列入「已验证」，必须在「未验证 / 缺失工具」段如实列明原因与影响（契约 §4.2）。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| 无构建步骤（Node.js 标准库直接运行） | 已验证：无需构建 | 仓库零第三方依赖 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 全套单元/集成测试 | `node --test tests/*.test.mjs` | 已验证：112 pass / 0 fail | 终端输出 `tests 112 / pass 112 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| Layer 0 自检 | `node src/validate.mjs` | 已验证：exit 0，`ok: true`，findings `[]` | 终端 JSON 输出 |
| 自举严格校验 | `node src/validate.mjs --project . --strict` | 已验证：exit 0，errorCount 0 / warningCount 0 | 终端 JSON 输出 |

新增测试覆盖：
- `tests/skills-contract-alignment.test.mjs`：流程型 skill（`harness-adopt` / `harness-change` / `harness-flow` / `harness-vcs`）剥离 frontmatter 后不含复制的契约条款/错误码/命令/`--force`；`harness-vcs` 指向契约 §11.1 与 `adoption-contract.md` §4.1 且保留触发词；契约 §11.1 含 git/SVN 全部提交规则；`--force` 政策在契约 §11、`adoption-contract.md` §2 与 `harness-adopt` 间一致；覆盖层 `docs/rules/detail/` + `覆盖规则: <ID 清单>` 在契约 §2.1、模板 README 与 Java 规则型 skill 中统一。

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux/macOS 环境复跑 | 未验证 | 本机为 Windows PowerShell 5 + Node v24.22.3；仓库无跨平台 CI 配置，未在 Linux/macOS 执行。本次仅文档/skill/测试变更，测试使用 Node 标准库与 path API，预期无平台差异但未实测 |
| 真实外部消费项目回归 | 未验证 | 未对仓库外真实消费项目运行；覆盖层路径统一为规范说明，不改变校验器行为，但消费项目读取 skill 时需按指针访问契约文件 |

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | `contract/harness-contract.md` 新增 `### 11.1 提交协议`（git：Conventional Commits、禁止 `git add -A` / `git add .`、明确指令与高危确认；svn：两段式提交、编码引用 `adoption-contract.md` §4.1、`svn log --xml`、`E200009`、`E155040`）；`.trae/skills/harness-vcs/SKILL.md` 正文仅保留 `git`/`svn` 分支指针与权威来源，未复制条款；`tests/skills-contract-alignment.test.mjs` 对应用例通过 |
| AC-2 | 通过 | `.trae/skills/harness-adopt/SKILL.md`、`.trae/skills/harness-flow/SKILL.md` 正文删除退出码、禁止路径、校验命令等复述，改为契约/模板指针；契约 §11 写「仅当用户明确确认时可用 `--force` 覆盖模板列表内文件，不得触碰业务目录」；`contract/adoption-contract.md` §2 同步 `--force` 语义；`harness-adopt` 正文不再出现 `--force`；对应用例通过 |
| AC-3 | 通过 | 契约 §2.1 与 `templates/minimal/docs/rules/README.md` 均写入 `docs/rules/detail/`、`覆盖规则: <ID 清单>`、生效规则集与红线 1；`.trae/skills/java-code-review/SKILL.md` 覆盖层统一为 `docs/rules/detail/java-structure.md` / `java-transaction.md` / `java-conventions.md` / `java-exception.md`，异常语义引用补齐 `docs/rules/detail/` 路径；对应用例通过 |
| AC-4 | 通过 | 新增 `tests/skills-contract-alignment.test.mjs` 5 个用例，全套 112 pass / 0 fail；`VERSION` = `3.7.0`、契约版本头 `3.7.0`、`.harness/project.yaml` `version: "3.7.0"`；`CHANGELOG.md` 新增 `[3.7.0] - 2026-12-17`；`docs/rules/charter.md` 补登本次变更；`docs/superpowers/specs/2026-12-17-p1-skill-contract-alignment-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-skill-contract-alignment.md` 存在；未执行 commit/push |
| AC-5 | 通过 | `node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0，输出见「测试」表；本 verify.md 已逐条引用 AC-1..AC-5 并记录实际输出 |

## 结论

通过
