---
name: harness-adopt
description: 在把 Harness 标准接入到新项目或存量项目时使用——判定画像（新仓 init / 已有仓 adopt）、dry-run 预览、冲突与 v1 残留退出码处置、接入后 validate 门禁，并指向可选的 bootstrap 知识梳理。当用户要求"给某项目接入 harness""初始化 harness""旧项目改造接入""adopt"时触发。不适用于已接入项目内部的日常变更（走 harness-change），也不适用于契约修订。
---

# harness-adopt：Harness 接入（新项目 / 存量项目）

## 何时使用
- 目标项目尚无 `.harness/`，需建立最小 Harness 形状
- 存量项目首次接入，或 v2（`schemaVersion: 2.0.0`）升级到 v3
- 接入后需要建立初始知识库（可选）

## 何时不使用
- 项目已接入，只是推进变更单元 → `harness-change` / `harness-flow`
- 修改 Layer 0 契约 → 走契约修订流程，非本 skill

## 步骤（正文 SSOT 在契约与模板，本文件不复制）
1. 判定画像（新仓 init / 已有仓 adopt / v2 升级）：见 `contract/harness-contract.md` §11 与 `contract/migration-guide.md`。
2. 预览与执行命令、参数与退出码：见 `contract/adoption-contract.md` §1–§4 与 `README.md`。
3. 冲突、v1 残留与 VCS 判定处置：见 `contract/adoption-contract.md` §2–§4；冲突处理原则见 `contract/harness-contract.md` §11（保守默认）。
4. 接入后校验门禁与通过标准：见 `contract/harness-contract.md` §12 与 `README.md`。
5. （存量项目可选）初始知识库梳理：见 `templates/bootstrap/README.md`。
6. 接入完成 → 后续变更交 `harness-change`（或 `harness-flow` 全流程）。

## 权威来源（唯一 SSOT，禁止复制正文）
- `contract/adoption-contract.md`
- `contract/migration-guide.md`
- `contract/harness-contract.md` §11 / §12
- `README.md`
- `templates/minimal/`（生成物模板清单）；`templates/bootstrap/`（知识梳理工作包）

## 失败回退
- 按 `contract/adoption-contract.md` §2–§4 与 `contract/harness-contract.md` §12 处置并报告。
