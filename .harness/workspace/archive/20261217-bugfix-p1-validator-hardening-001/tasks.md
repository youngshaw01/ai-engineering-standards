# Tasks — bugfix-p1-validator-hardening-001

- [x] T1 写 `docs/superpowers/specs/2026-12-17-p1-validator-hardening-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-validator-hardening.md`
- [x] T2 修订 `contract/harness-contract.md`：§2 / §4.4 / §6 / §12 与版本头
- [x] T3 增强 `src/lib/paths.mjs`：布局、登记 skill、跳过目录、L0-L5 模式
- [x] T4 新增 `src/lib/redlines.mjs` 并接入 `src/validate.mjs`
- [x] T5 增强 `src/lib/layer0.mjs`：skill 结构检查 + 复用红线 1/2
- [x] T6 加固 `checkVerifyAcCoverage`：逐条 AC、`PROPOSAL_AC_MISSING`、`VERIFY_CONCLUSION_NOT_PASS`
- [x] T7 更新/新增测试（红线 1/2 反例、AC 反例、Layer0 skill、契约一致性）
- [x] T8 同步版本 `3.4.0`、`CHANGELOG.md`、`docs/rules/charter.md`
- [x] T9 运行 validate/strict/tests 并写 verify.md 逐条引用 AC-1..AC-5
- [x] T10 归档到 `.harness/workspace/archive/20261217-bugfix-p1-validator-hardening-001/`
