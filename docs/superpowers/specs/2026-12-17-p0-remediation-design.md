# 审核 P0 整改设计规格（P0-1 / P0-2）

> 日期：2026-12-17
> 状态：已批准（随变更单元 `bugfix-p0-governance-remediation-001` 实施）
> 依据：`docs-standards-adversarial-review-001` 审核报告 P0-1、P0-2
> 范围：参考资料库契约登记、Layer 0 未登记目录检测、verify 证据口径与归档补记

## 1. 背景

多角色对抗审核报告确认两个 P0：

- **P0-1**：`docs/references/coding-standards/` 与 `coding-agent-guidelines.md` 未在契约登记，且自带 MUST/优先级/分级体系，可能形成契约之外的第二 SSOT；Layer 0 自检也无法发现未登记目录。
- **P0-2**：归档变更 `docs-java-engineering-skills-001` 的 `verify.md` 在测试「未执行」的情况下结论写「通过」，违反 `docs/rules/charter.md` 第 1 条；`templates/change/verify.md` 缺少未验证/缺失工具的固定口径。

## 2. 决策

| 决策点 | 结论 |
| --- | --- |
| 参考资料库去留 | 保留在 `docs/references/`，契约 §2.2 登记为**非 SSOT 内部学习参考**，不具契约/规则效力 |
| 规范效力收敛 | `coding-agent-guidelines.md` 增加非规范性声明；MUST/SHOULD/MAY 仅在项目规则或规则型 skill 采纳后生效；不再作为标准库第二规范源 |
| Layer 0 目录治理 | `validateLayer0` 增加未登记顶层目录检测（error `UNREGISTERED_LAYER0_DIR`）；`LAYER0_LAYOUT` 登记 `docs/references/coding-standards` |
| verify 证据口径 | 模板固定「已验证 / 未验证 / 缺失工具」口径；仅文档变更不自动豁免测试；归档 verify 如实补记 2026-12-16 复跑证据 |
| 版本 | bump `3.3.0`（契约 additive + Layer 0 自检增强）；`schemaVersion` 保持 `3.0.0`，消费项目零改动 |

## 3. 变更内容

### 3.1 契约（`contract/harness-contract.md`）

- §1.3 非目标补充：`docs/references/` 为非规范性参考资料库，不得替代契约/规则效力。
- §2 布局树增加 `docs/references/`；新增 §2.2 定义定位、效力、分发边界与变更留痕。
- §4.2 `verify.md` 行补充「已验证 / 未验证 / 缺失工具」口径与文档变更不自动豁免。
- §7 文件职责表增加 `docs/references/` 行（禁止作为规范依据/对外分发未授权内容）。

### 3.2 根文档与参考资料

- `README.md` 说明 `docs/references/` 非 SSOT 定位。
- `AGENTS.md`（Layer 0）Project 段增加参考资料库非 SSOT 提示。
- `docs/references/coding-standards/README.md` 增加效力定位与治理记录。
- `docs/references/coding-standards/coding-agent-guidelines.md` 增加 non-normative 声明并限定 MUST/优先级裁决链的适用条件。

### 3.3 Layer 0 自检

- `src/lib/paths.mjs`：`LAYER0_LAYOUT` 增加 `docs/references/coding-standards`；新增 `LAYER0_TOP_LEVEL_DIRS`（非隐藏已登记顶层目录清单）。
- `src/lib/layer0.mjs`：抽出 `validateLayer0(root)`，校验必需路径与未登记顶层目录。
- `src/validate.mjs`：改用 `src/lib/layer0.mjs`，layer0 输出包含未登记目录 error。
- `tests/layer0-layout.test.mjs`：新增未登记顶层目录负向测试；`tests/contract.test.mjs` 增加参考资料库登记断言。

### 3.4 P0-2 证据整改

- `templates/change/verify.md`：增加状态口径与「未验证 / 缺失工具」表。
- `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/verify.md`：更新测试行为真实复核结果，新增「补记（2026-12-17）」段，不改写历史事实。
- 版本/记录：`VERSION`、契约版本头、`.harness/project.yaml` → `3.3.0`；`CHANGELOG.md` 新增 3.3.0；`docs/rules/charter.md` 变更记录补登。

## 4. 验收标准

与变更单元 proposal 的 AC-1..AC-5 一一对应；实现后以 `node src/validate.mjs`、`node src/validate.mjs --project . --strict` 与 `node --test tests/*.test.mjs` 实测为准。

## 5. 非目标

- 不处理 P1/P2 审核发现（另立变更）。
- 不删除或外迁 `docs/references/` 内容。
- 不修改契约 §2.1 规则型 skill 正文与 `.trae/skills/**`。
- 不提交版本控制。

## 6. 风险与缓解

| 风险 | 缓解 |
| --- | --- |
| 新增 Layer 0 顶层目录检查误报本地隐藏目录 | 仅检查非隐藏目录；隐藏基础设施目录（`.git`/`.github`/`.trae`/`.harness`）跳过 |
| 归档 verify 被修改影响历史证据可信度 | 保留原行事实，仅追加复核结果与「补记」说明 |
| 版本 bump 与自举配置漂移 | 同步 `VERSION`、契约头、`project.yaml` 与 `CHANGELOG.md` |
