# Verify — bugfix-p0-governance-remediation-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过，未执行的检查不得列入「已验证」。仅文档变更不自动豁免测试（契约 §4.2）。
> 验证日期：2026-12-17；工作目录：标准库仓库根；环境：Windows PowerShell 5 + Node `v24.22.3`。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| `node src/validate.mjs`（Layer 0 自检） | 退出码 0，`ok: true`，`missing: []`，`findings: []` | 本文件「命令输出」段 |
| `node src/validate.mjs --project . --strict`（自举严格校验） | 退出码 0，`ok: true`，`errorCount: 0`，`warningCount: 0` | 本文件「命令输出」段 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 标准库单元测试（含新增未登记顶层目录正/负向与契约登记断言） | `node --test tests/*.test.mjs` | 退出码 0，tests 84 / pass 84 / fail 0 | 本文件「命令输出」段 |

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux CI（`.github/workflows/ci.yml`）执行 | 未验证 | 本轮仅在本地 Windows 执行 validate 与测试；未触发远端 CI，不影响本地验收结论，待提交后由 CI 复核 |

## 人工核查

> 逐条引用 proposal 的 AC 编号（契约 §4.4）；未执行的检查不得列入。

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | 契约新增 §2.2 参考资料库并同步 §1.3 非目标、§2 布局树、§7 职责表（`contract/harness-contract.md`）；根 `README.md`、`AGENTS.md`、`docs/references/coding-standards/README.md`、`docs/references/coding-standards/coding-agent-guidelines.md` 均补充非 SSOT / non-normative 声明，MUST 与优先级裁决链限定为「项目采纳后生效」 |
| AC-2 | 通过 | `src/lib/paths.mjs` 的 `LAYER0_LAYOUT` 新增 `docs/references/coding-standards`，新增 `LAYER0_TOP_LEVEL_DIRS`；`src/lib/layer0.mjs` 对未登记非隐藏顶层目录报 error `UNREGISTERED_LAYER0_DIR`，`src/validate.mjs` 引用；`tests/layer0-layout.test.mjs` 新增负向与隐藏目录测试，`tests/contract.test.mjs` 新增契约与模板断言；84/84 通过，两项 validate 通过 |
| AC-3 | 通过 | `templates/change/verify.md` 固定「已验证 / 未验证 / 缺失工具」口径并新增「未验证 / 缺失工具」段；契约 §4.2 同步；归档 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/verify.md` 已保留原事实并新增「补记（2026-12-17）」记录 2026-12-16 复核 `tests 80 / pass 80 / fail 0`，结论不再以未执行项支撑通过 |
| AC-4 | 通过 | `VERSION`、契约版本头、`.harness/project.yaml` 均同步为 `3.3.0`；`CHANGELOG.md` 新增 `[3.3.0] - 2026-12-17`；`docs/rules/charter.md` 与 `docs/references/coding-standards/README.md` 变更记录补登；`docs/superpowers/specs/2026-12-17-p0-remediation-design.md` 与 `docs/superpowers/plans/2026-12-17-p0-remediation.md` 存在且已写 |
| AC-5 | 通过 | 两条 validate 命令与测试命令均退出码 0（见「命令输出」）；本文件逐条引用 AC-1..AC-5 并记录实际输出 |

## 命令输出

```text
$ node src/validate.mjs
{
  "tool": "validate",
  "target": "layer0",
  "strict": false,
  "ok": true,
  "missing": [],
  "findings": []
}
(exit code 0)

$ node src/validate.mjs --project . --strict
{
  "tool": "validate",
  "target": "<standards-checkout>",
  "strict": true,
  "ok": true,
  "missing": [],
  "configErrors": [],
  "findings": [],
  "errorCount": 0,
  "warningCount": 0,
  "projectId": "ai-engineering-standards",
  "vcs": "git",
  "legacy": []
}
(exit code 0)

$ node --test tests/*.test.mjs
ℹ tests 84
ℹ suites 0
ℹ pass 84
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
(exit code 0)
```

## 结论

通过。P0-1 与 P0-2 已按审核报告整改并通过本地验证；未提交版本控制（commit/push 需用户另行指令）。
