# Proposal — feature-p3-sensitive-scan-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`github-ai-dev-standards-top20.md` §3.14 与 §4 差距映射「安全靠机制而非纯文本」
> 设计依据：`docs/superpowers/specs/2026-12-17-p3-sensitive-scan-design.md`

## Why

契约禁止输出/传播密钥与敏感信息但缺少机器兜底；模板、技能与用户面文档可能误带真实凭据，需高置信度扫描机制。

## What Changes

- 新增 `src/lib/sensitive.mjs`：高置信度凭据模式扫描（PEM 私钥头、AWS Access Key、GitHub token、Slack token、长 Bearer token），不回显密码值。
- 接入 `validate`：消费项目报 warning `SENSITIVE_DATA_FOUND`（`--strict` 失败）；Layer 0 自检报 error，并额外覆盖 `contract/`、`templates/`、`.trae/skills/`。
- 契约 §12 登记该 code；新增 `tests/sensitive-data.test.mjs` 与契约登记断言；版本升至 `3.31.0`。

## Out of Scope

- 不扫描内网 IP/邮箱/手机号等低置信度信息；不自动修复/轮换密钥；不提交版本控制；不改 `schemaVersion`。

## 验收标准

- [x] AC-1：新增 `src/lib/sensitive.mjs` 并接入消费项目与 Layer 0 校验；命中 `SENSITIVE_DATA_FOUND`（消费 warning / Layer 0 error），message 不回显凭据值，`docs/references/` 等排除目录不误报。
- [x] AC-2：契约 §12 登记 `SENSITIVE_DATA_FOUND`；新增测试覆盖命中/干净项目/排除目录/strict 失败/Layer 0，且全套 `node --test` 通过。
- [x] AC-3：版本同步 `3.31.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 新增校验器模块与 warning 级 finding；不影响既有项目结构与 `schemaVersion`（`3.0.0`）。
