---
name: harness-flow
description: 需要"按 Harness 流程完整走一遍"时使用——把变更单元生命周期、校验门禁、提交协议编排为一条单 Agent 顺序清单。当用户说"按 harness 流程走一次变更""跑一遍 harness 工作流"时触发。
---

# harness-flow：工作流编排（单 Agent 顺序执行）

> 本 flow 是**单 Agent 顺序清单**，不是多 Agent 编排。

## 前置
读 `.harness/project.yaml` 确认 `vcs`；确认已接入 Harness（`.harness/workspace/` 存在）。
- 未接入 → 先加载 `harness-adopt` 完成接入与校验门禁，再回到本清单第 1 步。

## 顺序清单
1. 加载 `harness-change`，推进变更单元至 `verify`（校验点与 AC 要求见 `contract/harness-contract.md` §4）。
2. 按 `contract/harness-contract.md` §11 生命周期命令表执行校验门禁；通过标准见 §12（未通过则回到第 1 步）。
3. 加载 `harness-vcs`，按 `vcs` 分派提交（规则见契约 §11.1）。
4. 归档 +（可选）retro + 知识回流登记：见 `harness-change` 与契约 §4.3 / §5.2。

## 引用
- 同级 skill：`harness-adopt`、`harness-change`、`harness-vcs`
- 契约 `contract/harness-contract.md` §4 / §11 / §12
