# P2-13 CI 供应链与最小权限加固实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p2-ci-supply-chain-design.md`

- [x] `.github/workflows/ci.yml` 顶层加 `permissions: contents: read`
- [x] 两个 Action 固定到完整 commit SHA 并注释版本；checkout 设 `persist-credentials: false`
- [x] `tests/contract.test.mjs` 新增 1 用例锁定加固项
- [x] 版本升 `3.20.0` 并同步五处版本文件
- [x] 三项门禁、verify、归档并复验
