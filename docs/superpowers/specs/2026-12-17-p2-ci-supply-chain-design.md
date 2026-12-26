# P2-13 CI 供应链与最小权限加固设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-13

## 问题

`.github/workflows/ci.yml` 的 `actions/checkout@v4` 与 `actions/setup-node@v4` 使用可变 tag，存在 tag 被重指向的供应链风险；workflow 未声明 `permissions`（继承默认令牌权限）；checkout 默认持久化凭据到 `.git/config`。

## 方案

1. `.github/workflows/ci.yml`：
   - 顶层新增 `permissions: contents: read`（最小权限）。
   - `actions/checkout` 固定到完整 commit SHA `11bd71901bbe5b1630ceea73d27597364c9af683`（注释标注 `v4.2.2`），并设置 `with.persist-credentials: false`。
   - `actions/setup-node` 固定到完整 commit SHA `49933ea5288caeca8642d1e84afbd3f7d6820020`（注释标注 `v4.4.0`）。
2. `tests/contract.test.mjs` 新增 1 用例：断言 workflow 存在顶层 `permissions` 与 `contents: read`、两个 `uses:` 均为 40 位十六进制 SHA 且带版本注释、checkout 关闭凭据持久化。
3. 版本升 `3.20.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）。

## 证据与限制

- 当前环境无法直连 github.com 取证；SHA 取自公开资料（LLVM CI 最佳实践与 Apache 仓库 dependabot 提交记录），已在 workflow 中注释对应版本便于后续用 `git ls-remote` 复核。CI 未在本地实际运行（无 GitHub Actions 环境）。

## 非目标

- 不改 job 结构、Node 版本与校验/测试命令；不处理 P2-14 及以后项；不提交版本控制。
