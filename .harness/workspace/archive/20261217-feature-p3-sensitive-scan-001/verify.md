# Verify — feature-p3-sensitive-scan-001

> 验证日期：2026-12-17 · 版本：`3.31.0` · `schemaVersion`：`3.0.0`

## 变更内容概览

- 新增 `src/lib/sensitive.mjs`（高置信度凭据模式扫描，只报模式名、不回显凭据值）；`src/lib/consistency.mjs` 导出 `collectGovernanceFiles` 复用。
- `src/validate.mjs` 接入消费项目 warning；`src/lib/layer0.mjs` 接入 Layer 0 error（额外扫描 `contract/`、`templates/`、`.trae/skills/`）。
- 契约 §12 登记 `SENSITIVE_DATA_FOUND`；新增 `tests/sensitive-data.test.mjs` 与 `tests/contract.test.mjs` 登记断言；版本同步 `3.31.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 165 / pass 165 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（扫描器与接入）**：已验证。`src/lib/sensitive.mjs` 覆盖 PEM 私钥头、AWS Access Key、GitHub token、Slack token、长 Bearer token；消费项目命中为 warning、Layer 0 为 error；message 仅含模式名不回显凭据值；`docs/references/` 排除。测试断言通过。通过。
- **AC-2（契约登记与测试）**：已验证。契约 §12 warning 清单与 Layer 0 error 清单均登记 `SENSITIVE_DATA_FOUND`；`tests/sensitive-data.test.mjs` 4 用例覆盖命中/去重/不回显、干净项目 strict、references 排除、Layer 0 与仓库自检；`tests/contract.test.mjs` 代码登记断言通过；全套 165 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本同步 `3.31.0`；三项门禁退出码 0；归档后复验通过。通过。

## 未验证 / 已知边界

- 未扫描内网 IP/邮箱/手机号等低置信度信息（非目标）；未执行任何版本控制提交操作。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（165/165）。
