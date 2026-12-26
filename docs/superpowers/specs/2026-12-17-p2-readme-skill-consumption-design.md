# P2-9 README 技能接入说明设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-9

## 问题

根 `README.md` 仅在开头一句提到「规则型 skill 包进入 `.trae/skills/`」，新旧项目章节与正文没有 v3.2.0 引入的技能消费方式说明：消费项目如何引用 skill、如何写薄覆盖层、红线 1 的边界在哪里，均需跳读契约 §2.1 与模板才能拼出。

## 方案

在根 `README.md`「已有项目（接入）」与「校验」之间新增「技能接入（`.trae/skills/`）」小节，内容与契约 §2.1、`templates/minimal/docs/rules/README.md`、三份 java-* skill 的实际口径一致：

1. **引用方式**：`.trae/skills/` 是技能分发目录（契约 §2.1）；消费项目按客户端机制安装/链接所需 skill 到本机 skills 目录，不把技能正文复制进项目仓库（仓库为唯一源头，无自动同步脚本）。
2. **两类 skill 对照表**：流程型（`harness-adopt` / `harness-change` / `harness-flow` / `harness-vcs`，正文 SSOT 在 `contract/`，skill 为薄指针）与规则型（`java-code-structure` / `java-transaction-management` / `java-code-review`，正文在自身 `references/`，`ST`/`TX`/`RV` 稳定编号 + 版本头）。
3. **薄覆盖层**：`docs/rules/detail/<主题>.md` 声明 `覆盖规则: <ID 清单>`（可选 `模块映射: svc=...; dao=...; ctl=...; lsn=...`）；生效规则集 = `母版全集 − 被覆盖规则 + 覆盖层新增条款`；示例见 `templates/minimal/docs/rules/README.md`。
4. **唯一审核入口**：`java-code-review` 为唯一审核入口；`java-code-structure` 只提供 ST 规则，`java-transaction-management` 只提供 TX 规则；加载专项 references 不等于启动第二套审核流程。
5. **红线 1 与扩展纪律**：禁止在项目内复制标准库契约/规则树与规则型 skill 的 `references/` 正文；新增语言专项 skill 须先在契约 §2.1 登记，判定口径变更须 bump skill 版本并记 CHANGELOG。

## 守卫与版本

- `tests/skills-contract-alignment.test.mjs` 新增 1 用例，锁定 README「技能接入」小节与上述关键 token。
- 版本升至 `3.16.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）；`schemaVersion` 保持 `3.0.0`。

## 非目标

- 不改契约 §2.1 正文、不改 skill 文件、不改模板与 `src/` 工具逻辑；不处理 P2-10（示例硬编码/跨平台）与 P2-11（bootstrap 上手成本）。
