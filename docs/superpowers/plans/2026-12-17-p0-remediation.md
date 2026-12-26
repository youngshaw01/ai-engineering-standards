# 审核 P0 整改 Implementation Plan

**Goal:** 按审核报告 P0-1/P0-2 完成参考资料库契约登记、Layer 0 未登记目录检测与 verify 证据口径整改。

**Architecture:** 契约作为唯一 SSOT 增加 §2.2；`docs/references/` 降级为非规范性参考资料；`validateLayer0` 拆入 `src/lib/layer0.mjs` 以便单测；verify 模板与归档证据统一区分已验证/未验证/缺失工具。

**Tech Stack:** Node.js 标准库（零第三方依赖）、Markdown（契约/模板/文档）。

**Spec:** `docs/superpowers/specs/2026-12-17-p0-remediation-design.md`

---

## File Structure

| 文件 | 职责 |
| --- | --- |
| `.harness/workspace/changes/bugfix-p0-governance-remediation-001/` | 变更单元（proposal/tasks/verify） |
| `contract/harness-contract.md` | §1.3/§2/§2.2/§4.2/§7 登记与口径 |
| `README.md`、`AGENTS.md` | 根入口说明参考资料库非 SSOT |
| `docs/references/coding-standards/README.md`、`coding-agent-guidelines.md` | 非规范性声明与效力限定 |
| `src/lib/paths.mjs`、`src/lib/layer0.mjs`、`src/validate.mjs` | Layer 0 自检与布局清单 |
| `tests/layer0-layout.test.mjs`、`tests/contract.test.mjs` | 正/负向测试 |
| `templates/change/verify.md` | 已验证/未验证/缺失工具口径 |
| `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/verify.md` | 归档证据补记 |
| `VERSION`、`CHANGELOG.md`、`.harness/project.yaml`、`docs/rules/charter.md` | 版本与变更留痕 |

---

### Task 1: 建立变更单元与设计文档

- [x] Step 1: 写 spec 与 plan（`docs/superpowers/`）
- [x] Step 2: 创建 change 目录并写 `proposal.md`、`tasks.md`

### Task 2: 契约与文档整改（P0-1）

- [ ] Step 1: 修订 `contract/harness-contract.md`（§1.3、§2、§2.2、§4.2、§7）
- [ ] Step 2: 更新 `README.md`、`AGENTS.md`
- [ ] Step 3: 更新 `docs/references/coding-standards/README.md` 与 `coding-agent-guidelines.md` 非规范性声明

### Task 3: Layer 0 自检增强（P0-1）

- [ ] Step 1: `src/lib/paths.mjs` 增加 `docs/references/coding-standards` 与 `LAYER0_TOP_LEVEL_DIRS`
- [ ] Step 2: 新增 `src/lib/layer0.mjs`，`src/validate.mjs` 引用
- [ ] Step 3: 补充 `tests/layer0-layout.test.mjs`、`tests/contract.test.mjs` 测试

### Task 4: verify 证据口径（P0-2）

- [ ] Step 1: 更新 `templates/change/verify.md`
- [ ] Step 2: 补记归档 verify（`docs-java-engineering-skills-001`）真实测试结果
- [ ] Step 3: 同步版本/CHANGELOG/charter 变更记录

### Task 5: 验证与归档

- [ ] Step 1: 运行 `node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs`
- [ ] Step 2: 写 `verify.md` 逐条引用 AC-1..AC-5
- [ ] Step 3: 归档 change 到 `.harness/workspace/archive/20261217-bugfix-p0-governance-remediation-001/`
