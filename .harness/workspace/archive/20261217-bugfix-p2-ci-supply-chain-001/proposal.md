# Proposal — bugfix-p2-ci-supply-chain-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-13
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-ci-supply-chain-design.md`

## Why

CI workflow 使用可变 Action tag、未声明最小权限且 checkout 默认持久化凭据，存在供应链与令牌滥用面。

## What Changes

- `.github/workflows/ci.yml`：顶层 `permissions: contents: read`；`actions/checkout` 与 `actions/setup-node` 固定到完整 commit SHA（注释版本）；checkout 设 `persist-credentials: false`。
- `tests/contract.test.mjs` 新增 1 用例锁定上述加固。
- 版本升 `3.20.0`；补 spec/plan/change 产物。

## Out of Scope

- 不改 job 结构、Node 版本与校验/测试命令；不处理 P2-14 及以后项；不提交版本控制。

## 验收标准

- [x] AC-1：`ci.yml` 顶层声明 `permissions` 且 `contents: read`；`actions/checkout` 固定为 `11bd71901bbe5b1630ceea73d27597364c9af683`（# v4.2.2）并设 `persist-credentials: false`；`actions/setup-node` 固定为 `49933ea5288caeca8642d1e84afbd3f7d6820020`（# v4.4.0）。
- [x] AC-2：`tests/contract.test.mjs` 新增用例断言最小权限、40 位 SHA pin 与凭据不持久化，全套测试通过。
- [x] AC-3：版本同步 `3.20.0`；三项门禁退出码 0；verify 逐条引用 AC-1..AC-3；归档并复验通过。

## Impact

- 仅 CI 配置与测试/文档；不改校验器行为与 `schemaVersion`（`3.0.0`）。SHA 取自公开资料，需在可联网环境复核。
