# P3 敏感信息/密钥扫描校验器实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p3-sensitive-scan-design.md`

- [x] 导出 `collectGovernanceFiles` 供复用
- [x] 新增 `src/lib/sensitive.mjs`（高置信度模式 + 去重 + 不回显凭据）
- [x] 接入 `src/validate.mjs`（消费项目 warning）与 `src/lib/layer0.mjs`（Layer 0 error，含 contract/templates/skills）
- [x] 契约 §12 登记 `SENSITIVE_DATA_FOUND`（warning 与 Layer 0 error）
- [x] 新增 `tests/sensitive-data.test.mjs` 并在 `tests/contract.test.mjs` 登记 code
- [x] 版本升至 `3.31.0` 并同步五处版本文件
- [x] 运行三项门禁、写 verify、归档并复验
