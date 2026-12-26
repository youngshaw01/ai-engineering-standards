# P2-11 bootstrap 小仓库上手精简路径设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-11

## 问题

bootstrap 首次上手成本高：需阅读 workflow 手册 145 行、质量门槛 66 行与 8 个 prompt，并手工实例化 5 个模板；小仓库没有精简路径与最小启动卡。

## 方案

不削减证据标准，仅提供路径收敛与启动卡：

1. `templates/bootstrap/README.md` 新增「最小启动卡（小仓库精简路径）」：
   - 适用画像（入口少、业务域少、技术栈单一）；4 步启动卡（建变更单元 + STATUS、实例化 `artifacts/` 模板、粘贴 `COORDINATOR.md` 并声明精简路径、按门槛验收）。
   - **可合并验收阶段**：G1 Recon + G2 能力地图合并验收（两节清单逐项勾选，仍分别产出清单与计数勾稽）；G4 横切并入 G3 领域文档末尾（允许单份横切文档）。
   - **不可合并**：G0、G3 证据/调用链、G5 索引、G6 独立审计、Final；仍禁止一次性生成全部知识库。
2. `templates/bootstrap/prompts/COORDINATOR.md`：阶段模型下补充小仓库精简路径与不可合并约束。
3. `templates/bootstrap/workflow/quality-gates.md`：顶部声明可合并验收组合与不减门槛。
4. `tests/bootstrap-templates.test.mjs` 新增 1 用例锁定 README/COORDINATOR/quality-gates 关键标注。
5. 版本升 `3.18.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）。

## 非目标

- 不改各阶段 prompt 的分析要求与 `artifacts/` 模板结构；不处理 P2-12 及以后项。
