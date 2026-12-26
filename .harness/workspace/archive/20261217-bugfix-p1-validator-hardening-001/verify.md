# Verify — bugfix-p1-validator-hardening-001

> 归档前必备。状态口径：**已验证 / 未验证 / 缺失工具**；未验证不得声称通过，未执行的检查不得列入「已验证」，必须在「未验证 / 缺失工具」段如实列明原因与影响（契约 §4.2）。

## 构建

| 命令 | 结果 | 证据（日志/输出位置） |
| --- | --- | --- |
| 无构建步骤（Node.js 标准库直接运行） | 已验证：无需构建 | 仓库零第三方依赖 |

## 测试

| 范围 | 命令 | 结果 | 证据 |
| --- | --- | --- | --- |
| 全套单元/集成测试 | `node --test tests/*.test.mjs` | 已验证：98 pass / 0 fail | 终端输出 `tests 98 / pass 98 / fail 0`（2026-12-17，Windows / Node v24.22.3） |
| Layer 0 自检 | `node src/validate.mjs` | 已验证：exit 0，`ok: true`，findings `[]` | 终端 JSON 输出 |
| 自举严格校验 | `node src/validate.mjs --project . --strict` | 已验证：exit 0，errorCount 0 / warningCount 0 | 终端 JSON 输出 |

新增/更新的测试覆盖：
- `tests/v31-intent-evidence.test.mjs`：进行中无 AC → `PROPOSAL_AC_MISSING`；归档历史无 AC grandfather；verify 仅覆盖部分 AC → `VERIFY_AC_UNCOVERED` 列出缺失 ID；结论待验证 → `VERIFY_CONCLUSION_NOT_PASS`。
- `tests/standards-tree-copy.test.mjs`：仓库根/`vendor`/`.harness` 复制、签名变体、非 `docs/_legacy/` 不豁免。
- `tests/thick-copy.test.mjs`：L2/L3/L5 标题命中；薄指针正文提及 `L0-L5` 不误报。
- `tests/layer0-layout.test.mjs`：`LAYER0_SKILL_INVALID` / `MISSING_LAYER0_SKILL`；Layer 0 复用红线 1/2。
- `tests/contract.test.mjs`：契约 ↔ 常量一致性（签名目录、阈值、跳过目录、60 行、L0-L5 模式、AI 规则文件名、finding 码、布局）。

## 未验证 / 缺失工具

| 检查项 | 状态（未验证 / 缺失工具） | 原因与影响 |
| --- | --- | --- |
| Linux/macOS 环境复跑 | 未验证 | 本机为 Windows PowerShell 5 + Node v24.22.3；仓库无跨平台 CI 配置，未在 Linux/macOS 执行。路径使用 `path` 与相对路径规范化，预期无平台差异但未实测 |
| 外部消费项目全量回归 | 未验证 | 仅以 `src/init.mjs` 生成的临时 v3 项目进行校验器反例测试，未对仓库外真实消费项目运行 |

## 人工核查

| AC ID | 结论 | 证据 |
| --- | --- | --- |
| AC-1 | 通过 | `src/validate.mjs` `checkVerifyAcCoverage`：进行中 proposal 无 AC 报 `PROPOSAL_AC_MISSING`；逐条比对 proposal AC 集合，缺项 `VERIFY_AC_UNCOVERED` 且 message 列出缺失 ID；`## 结论` 命中待验证/待补充/不通过/未通过报 `VERIFY_CONCLUSION_NOT_PASS`；归档历史无 AC 不报 `PROPOSAL_AC_MISSING`；契约 §4.4 / §12 已同步；`tests/v31-intent-evidence.test.mjs` 用例通过 |
| AC-2 | 通过 | `src/lib/redlines.mjs` 从仓库根递归扫描（含 `.harness/`、`vendor/`），跳过 `.git`/`.svn`/`node_modules`，签名目录支持 `<签名>-*`/`<签名>_*`，仅 `docs/_legacy/` 子树豁免，阈值 3；`THICK_RULE_PATTERNS` 增加 `^#{1,6}\s*L[0-5]\b`；契约 §6 写明范围/签名/阈值/变体/跳过/豁免/AI 规则文件名与 L0-L5；`tests/contract.test.mjs` 常量一致性断言与 `tests/standards-tree-copy.test.mjs` / `tests/thick-copy.test.mjs` 绕过反例通过 |
| AC-3 | 通过 | `src/lib/paths.mjs` `LAYER0_LAYOUT` 含 `.trae/skills`、`contract/harness-system-design.md`、`src/lib`；`src/lib/layer0.mjs` 校验 `LAYER0_REQUIRED_SKILLS` 缺失报 `MISSING_LAYER0_SKILL`、skill 目录缺 `SKILL.md` 报 `LAYER0_SKILL_INVALID`，并调用 `checkStandardsTreeCopy` / `checkThickAiRules` 复用红线 1/2；契约 §2 树与 §12 已同步；`tests/layer0-layout.test.mjs` 新用例通过 |
| AC-4 | 通过 | `VERSION` = `3.4.0`；`contract/harness-contract.md` 版本头 `3.4.0`；`.harness/project.yaml` `standards.version: "3.4.0"`；`CHANGELOG.md` 新增 `[3.4.0] - 2026-12-17`；`docs/rules/charter.md` 补登 `bugfix-p1-validator-hardening-001`；`docs/superpowers/specs/2026-12-17-p1-validator-hardening-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-validator-hardening.md` 存在；工作区未执行 commit/push |
| AC-5 | 通过 | 上述三条命令均退出码 0，输出见「测试」表；本 verify.md 已逐条引用 AC-1..AC-5 并记录实际输出 |

## 结论

通过
