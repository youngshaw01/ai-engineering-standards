# Pilot：Demo App（遗留项目接入）

> **性质**：真实项目接入证据，**不是** Harness 契约正文。业务细节不得写入 `contract/`。

## 目的

记录一次遗留业务仓库使用 R0 `init` / `adopt` / `validate` 的实证，供 **R0-stable** 发布核对。

## 标准库基线

| 项 | 值 |
| --- | --- |
| 仓库 | `youngshaw01/ai-engineering-standards` |
| 发布 tag（目标） | `r0-stable-20261013` |
| 含 Pilot 修补的 commit | 见 [`validation-result.json`](validation-result.json) → `standardsCommit` |

## 范围

**纳入本 Pilot 的证据**

- 空白/遗留路径下的 `adopt --dry-run` / `adopt` / `validate --project`
- 退出码与 JSON 摘要
- 模板与契约一致性（如 `project.yaml` SSOT、adopt vs validate 禁止路径边界）

**不纳入通用契约**

- 业务域迁移方案（如 `business-field`）
- 语言工具链不可用（如 Go 环境）
- 数据库/运维操作步骤

## 使用方式

1. 工具链固定使用 **`r0-stable-20261013`（`9377838`）**（例如 `git worktree add` 检出 tag），**不要移动该 tag**。  
2. 在目标业务仓库执行 `adopt --dry-run` → `adopt` → `validate --project`，将 **真实退出码** 与 JSON 摘要写入 [`validation-result.json`](validation-result.json)；详细 stdout 可附 [`validation-run-*.json`](validation-run-20261014.json)。  
3. **Fixture（tag 工具）**：[`validation-run-20261014.json`](validation-run-20261014.json) + [`validation-result.json`](validation-result.json) → `executionScope`。  
4. **生产树（Demo App）**：[`production-run-20261014.json`](production-run-20261014.json) — 已有 R0 文件时 `adopt` / `adopt --dry-run` 为 **退出码 2（CONFLICT_EXISTS，无写入）**；`validate` 为 **退出码 0**。勿将 EXIT=2 记为 adopt 命令成功。  
5. 若有 **人工修改**（合并 AGENTS、删旧目录等），列入 `manualSteps`；不得把人工后的成功记为全自动 adopt 成功。

## 生成物与只读

本目录 `validation-result.json`、`validation-run-20261014.json`、`production-run-20261014.json` 为运行 `init`/`adopt`/`validate` 录制的生成物（生成命令见「使用方式」）：**只读，不手改**；需要更新时按「使用方式」重跑并重新录制，保留旧日期文件。

## 相关契约

- 运行：`contract/harness-contract.md`、`contract/adoption-contract.md` §6（adopt / validate 边界）  
- 设计：`contract/harness-system-design.md`（上位，不改变 runtime）
