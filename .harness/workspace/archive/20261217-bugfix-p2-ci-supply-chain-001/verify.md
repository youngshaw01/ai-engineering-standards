# Verify — bugfix-p2-ci-supply-chain-001

> 验证日期：2026-12-17 · 版本：`3.20.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-13

## 变更内容概览

- `.github/workflows/ci.yml` 顶层新增 `permissions: contents: read`；两个 Action 固定到完整 commit SHA（注释 `v4.2.2` / `v4.4.0`）；checkout 设 `persist-credentials: false`。
- `tests/contract.test.mjs` 新增 1 用例锁定加固项。
- 版本同步 `3.20.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 149 / pass 149 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（CI 加固）**：已验证。`ci.yml` 顶层含 `permissions` 与 `contents: read`；checkout 为 `11bd71901bbe5b1630ceea73d27597364c9af683`（`# v4.2.2`）并设 `persist-credentials: false`；setup-node 为 `49933ea5288caeca8642d1e84afbd3f7d6820020`（`# v4.4.0`）。通过。
- **AC-2（守卫测试）**：已验证。新增用例「CI workflow pins actions to commit SHAs with least-privilege permissions」断言顶层权限、所有 `uses` 为 40 位 SHA、版本注释与凭据不持久化；`node --test` 149 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.20.0`；三项门禁退出码 0（149 pass）；归档至 `.harness/workspace/archive/20261217-bugfix-p2-ci-supply-chain-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 当前环境无法直连 github.com，未能用 `git ls-remote` 复核 SHA；未在 GitHub Actions 实际运行 workflow；未执行版本控制提交。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（149/149）。
