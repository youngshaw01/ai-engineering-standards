# Tasks — bugfix-p1-bootstrap-boundary-001

- [x] T1 写 `docs/superpowers/specs/2026-12-17-p1-bootstrap-boundary-design.md` 与 `docs/superpowers/plans/2026-12-17-p1-bootstrap-boundary.md`
- [x] T2 修订 `contract/harness-contract.md`：§2 禁止条款、新增 §2.3 自举消费例外、§12 Layer 0 error
- [x] T3 `src/lib/paths.mjs`：新增自举目录/标记常量
- [x] T4 `src/lib/layer0.mjs`：显式实现自举消费例外与 `LAYER0_SELF_HOSTING_INVALID`
- [x] T5 新增测试（自举例外、缺失标记、契约登记）
- [x] T6 同步版本 `3.5.0`、`CHANGELOG.md`、`docs/rules/charter.md`
- [x] T7 运行 validate/strict/tests 并写 verify.md 逐条引用 AC-1..AC-5
- [x] T8 归档到 `.harness/workspace/archive/20261217-bugfix-p1-bootstrap-boundary-001/`
