# Proposal — bugfix-p0-governance-remediation-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P0-1、P0-2
> 设计依据：`docs/superpowers/specs/2026-12-17-p0-remediation-design.md`

## Why

- **P0-1**：`docs/references/coding-standards/` 与 `coding-agent-guidelines.md` 未在契约登记且带有独立 MUST/优先级/分级体系，形成第二 SSOT 风险；Layer 0 自检无法发现未登记目录。
- **P0-2**：归档变更 `docs-java-engineering-skills-001` 的 `verify.md` 测试未执行却结论「通过」，违反 `docs/rules/charter.md` 第 1 条；`templates/change/verify.md` 缺少未验证/缺失工具的统一口径。

## What Changes

- 契约 `contract/harness-contract.md`：§1.3/§2/§2.2/§4.2/§7 登记 `docs/references/` 为非 SSOT 参考资料库，并明确 verify 的「已验证 / 未验证 / 缺失工具」口径。
- 根 `README.md`、`AGENTS.md` 与 `docs/references/coding-standards/` 两份文档补充非 SSOT / non-normative 效力声明。
- Layer 0 自检：`src/lib/paths.mjs` 登记参考文献路径与允许顶层目录；新增 `src/lib/layer0.mjs` 实现未登记顶层目录检测（error）；`src/validate.mjs` 接入；补测试。
- `templates/change/verify.md` 增加「未验证 / 缺失工具」段与状态口径；归档 verify 补记 2026-12-16 真实测试复核结果。
- `VERSION`/契约版本头/`.harness/project.yaml` → `3.3.0`；`CHANGELOG.md` 新增 3.3.0；`docs/rules/charter.md` 变更记录补登。

## Out of Scope

- 不处理审核报告中的 P1/P2 发现（另立变更）。
- 不删除或外迁 `docs/references/` 内容；不改契约 §2.1 规则型 skill 正文与 `.trae/skills/**`。
- 不修改 `schemaVersion`（保持 `3.0.0`）。
- 不归档前提交版本控制（commit/push）。

## 验收标准

- [ ] AC-1：`docs/references/` 在契约 §2/§2.2/§7 与 §1.3 中登记为「非 SSOT 参考资料库」，根 `README.md`、`AGENTS.md`、`coding-standards/README.md`、`coding-agent-guidelines.md` 均明确其非规范性/非 SSOT 效力。
- [ ] AC-2：`validateLayer0` 对未登记非隐藏顶层目录报 error `UNREGISTERED_LAYER0_DIR`；`LAYER0_LAYOUT` 包含 `docs/references/coding-standards`；新增正/负向测试通过。
- [ ] AC-3：`templates/change/verify.md` 固定「已验证 / 未验证 / 缺失工具」口径；归档 `docs-java-engineering-skills-001/verify.md` 已如实补记 2026-12-16 测试结果（80/80 pass），不再出现「未执行却结论通过」。
- [ ] AC-4：`VERSION`、契约版本头、`.harness/project.yaml` 同步为 `3.3.0`；`CHANGELOG.md` 含 3.3.0 变更条目；`docs/rules/charter.md` 与 `docs/references/coding-standards/README.md` 留有变更记录；`docs/superpowers/` 存在 spec 与 plan。
- [ ] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict` 与 `node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 契约 additive 变更（新增 §2.2 与 verify 口径），`schemaVersion` 不变，消费项目零改动。
- 标准库 Layer 0 自检更严格：标准库根目录出现未登记非隐藏目录将失败。
- `docs/references/` 由游离资料变为契约登记的非 SSOT 参考；其内存量文档内容不变，仅补充效力声明。
- 归档 verify 为历史证据补记，保留原事实行并追加复核说明。
