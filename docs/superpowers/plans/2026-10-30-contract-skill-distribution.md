# 契约 skill 分发（§2.1）与 Java 规则型 skill 迁入 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把已在消费项目冻结的 3 个 Java 规则型 skill 迁入 Layer 0 分发目录 `.trae/skills/`，并在契约中为其建立 position（新增 §2.1、修订 §1.3 / §2 / §7），使规则正文从个人环境产物变为可版本化、可分发的唯一源头。

**Architecture:** 契约 `.trae/skills/` 分两类——**流程型**（`harness-*`，薄指针，正文 SSOT 在 `contract/`）与**规则型**（`java-*`，规则正文在自身 `references/*-rules.md`，带版本头与稳定编号）。规则型 skill 不是并列契约体系：契约只承认「经 §2.1 登记」的包，消费项目以 `覆盖规则: <ID 清单>` 做薄覆盖层而不得整包复制（红线 1）。本变更 additive：`VERSION` 3.1.0 → 3.2.0，`schemaVersion` 保持 `3.0.0`，消费项目零改动。

**Tech Stack:** Markdown（契约 / skill / 文档）；校验与测试用仓库自带 Node 工具链 `node src/validate.mjs`、`node --test tests/*.test.mjs`（无构建、无新增依赖）。

> **补写说明（as-built）**：本 plan 由 AGENTS.md「契约修改走 spec → plan」要求触发**回溯补写**。实施已先行落地于 commit `cd1a3b4`（2026-10-30），下文步骤按已执行状态勾选，命令与产物为实际执行记录；设计依据见 `docs/superpowers/specs/2026-10-30-contract-skill-distribution-design.md`。

---

## File Structure

| 文件 | 职责 | 本次动作 |
|---|---|---|
| `contract/harness-contract.md` | 契约 SSOT：新增 §2.1，修订 §1.3 / §2 / §7 | Modify（+27 / −3） |
| `.trae/skills/java-code-structure/SKILL.md` | ST 规则入口 + 执行步骤 | Create |
| `.trae/skills/java-code-structure/references/structure-rules.md` | ST-01～ST-10 规则正文（SSOT） | Create |
| `.trae/skills/java-transaction-management/SKILL.md` | TX 规则入口 + 执行步骤 | Create |
| `.trae/skills/java-transaction-management/references/transaction-rules.md` | TX-01～TX-10 规则正文（SSOT） | Create |
| `.trae/skills/java-code-review/SKILL.md` | 唯一审核入口：流程编排 + 六维覆盖（RV） | Create |
| `.trae/skills/java-code-review/references/review-rules.md` | RV-01～RV-08 规则正文（SSOT） | Create |
| `VERSION` | 标准库版本 | Modify：3.1.0 → 3.2.0 |
| `CHANGELOG.md` | 变更记录 | Modify：新增 `[3.2.0]` 条目 |
| `README.md` | 领域规范定位说明 | Modify（1 行） |
| `.harness/workspace/changes/docs-java-engineering-skills-001/` | 本变更单元（proposal / tasks / verify） | Create → 归档 |

**前置约定**：全局安装目录（Trae 用户级 skill 目录）以下记为 `$GlobalSkills`；本机实际路径已在变更单元 verify.md 记录，不在本 plan 重复展开。

---

## Phase 1：契约修订

### Task 1: 新增契约 §2.1「技能分发（skill）」

**Files:**
- Modify: `contract/harness-contract.md`（§2 布局树之后插入 §2.1）

- [x] **Step 1: 在 §2 布局树中补 `.trae/skills/` 子树**

```text
├── tests/
├── .trae/skills/                    # 技能分发目录（见 §2.1）
│   ├── harness-*/SKILL.md           # 流程型：薄指针，正文 SSOT 在 contract/
│   └── java-*/SKILL.md + references/ # 规则型：规则正文在自身 references/
```

- [x] **Step 2: 插入 §2.1 正文（流程型 / 规则型对照表 + 规则型四条约定）**

```markdown
### 2.1 技能分发（skill）

`.trae/skills/` 是 Layer 0 的技能分发目录，两类并存：

| 类型 | 示例 | 正文 SSOT | 约束 |
| --- | --- | --- | --- |
| 流程型 | `harness-adopt` / `harness-change` / `harness-flow` / `harness-vcs` | `contract/`（skill 只做薄指针） | 禁止在 skill 内复制契约正文 |
| 规则型 | `java-code-structure` / `java-transaction-management` / `java-code-review` | skill 自身 `references/` | 规则用稳定编号（ST/TX/RV-`nn`）+ 版本头；消费项目只允许薄覆盖层 |

规则型 skill 的约定：

- **唯一职责**：`java-code-review` 是审核入口（流程、六维覆盖、证据与报告质量）；`java-code-structure` 只提供 ST 规则；`java-transaction-management` 只提供 TX 规则。加载专项 references 不等于启动第二套审核流程。
- **覆盖层**：消费项目在 `docs/rules/` 下声明 `覆盖规则: <ID 清单>`，仅替代指定母版条款，未声明继续用母版；禁止整包复制规则正文（红线 1）。
- **版本冻结**：规则编号在包内稳定；判定口径变更须 bump 该 skill 版本并在 CHANGELOG 记录，不得静默改语义。
- **扩展纪律**：新增语言专项 skill 包须先在本节登记（名称、职责、规则编号前缀），未经登记不得作为并列 SSOT。
```

- [x] **Step 3: 确认契约首部版本行与 `VERSION` 一致**

Run:
```powershell
Select-String -Path "contract\harness-contract.md" -Pattern '^> \*\*版本\*\*' ; Get-Content VERSION
```
Expected: 契约版本行与 `VERSION` 同为 `3.2.0`（本步实际在 Task 4 完成后复核）。

---

### Task 2: 修订契约 §1.3 非目标、§2 布局树说明、§7 职责表

**Files:**
- Modify: `contract/harness-contract.md`（§1.3 / §7 职责表）

- [x] **Step 1: §1.3 非目标增加例外句**

```markdown
- 语言/框架规范大全、`rules/` 并列体系、`.harness/` 内 `wiki/`/`knowledge/`/`context/`/`index/`/`agents/` 未经契约扩展不得出现。**例外**：经 §2.1 登记的语言专项规则型 skill 包（当前仅 Java 三包），且只收规则编号体系，不收框架用法大全。
```

- [x] **Step 2: §7 文件职责表新增两行**

```markdown
| `.trae/skills/harness-*`（标准库） | 流程型 skill：薄指针 | 复制契约正文 |
| `.trae/skills/java-*`（标准库） | 规则型 skill：语言专项规则正文 SSOT（§2.1） | 混入框架用法大全；无版本头与稳定编号 |
```

- [x] **Step 3: 复核四处修订齐备（支撑 AC-2）**

Run:
```powershell
Select-String -Path "contract\harness-contract.md" -Pattern '### 2\.1 技能分发','经 §2\.1 登记的','\.trae/skills/','java-\*'
```
Expected: 分别命中 §2.1 标题、§1.3 例外句、§2 布局树与 §7 职责表条目。

---

## Phase 2：规则型 skill 迁入

### Task 3: 迁入 3 个 Java 规则型 skill（6 文件）

**Files:**
- Create: `.trae/skills/java-code-structure/SKILL.md`、`.trae/skills/java-code-structure/references/structure-rules.md`
- Create: `.trae/skills/java-transaction-management/SKILL.md`、`.trae/skills/java-transaction-management/references/transaction-rules.md`
- Create: `.trae/skills/java-code-review/SKILL.md`、`.trae/skills/java-code-review/references/review-rules.md`

- [x] **Step 1: 建目录**

Run:
```powershell
@("java-code-structure","java-transaction-management","java-code-review") | ForEach-Object {
  New-Item -ItemType Directory -Force ".trae\skills\$_\references" | Out-Null
}
```

- [x] **Step 2: 从全局安装目录复制 6 个文件（保字节）**

Run:
```powershell
@(
 @{s="java-code-structure"; f=@("SKILL.md","references\structure-rules.md")},
 @{s="java-transaction-management"; f=@("SKILL.md","references\transaction-rules.md")},
 @{s="java-code-review"; f=@("SKILL.md","references\review-rules.md")}
) | ForEach-Object {
  foreach ($rel in $_.f) { Copy-Item "$GlobalSkills\$($_.s)\$rel" ".trae\skills\$($_.s)\$rel" -Force }
}
```

- [x] **Step 3: 校验逐字节一致（支撑 AC-1）**

Run:
```powershell
@(
 "java-code-structure\SKILL.md","java-code-structure\references\structure-rules.md",
 "java-transaction-management\SKILL.md","java-transaction-management\references\transaction-rules.md",
 "java-code-review\SKILL.md","java-code-review\references\review-rules.md"
) | ForEach-Object {
  $a=(Get-FileHash "$GlobalSkills\$_" -Algorithm SHA256).Hash
  $b=(Get-FileHash ".trae\skills\$_" -Algorithm SHA256).Hash
  "{0}  {1}" -f (($a -eq $b) ? "SAME" : "DIFF"), $_
}
```
Expected: 6 行全部 `SAME`。

- [x] **Step 4: 校验规则计数（支撑 AC-1）**

Run:
```powershell
(Select-String -Path ".trae\skills\java-code-structure\references\structure-rules.md" -Pattern '^#{1,4}.*ST-\d+').Count
(Select-String -Path ".trae\skills\java-transaction-management\references\transaction-rules.md" -Pattern '^#{1,4}.*TX-\d+').Count
(Select-String -Path ".trae\skills\java-code-review\references\review-rules.md" -Pattern '^#{1,4}.*RV-\d+').Count
```
Expected: `10` / `10` / `8`。

---

## Phase 3：版本与文档

### Task 4: 升版并写 CHANGELOG

**Files:**
- Modify: `VERSION`、`CHANGELOG.md`、`contract/harness-contract.md`（首部版本行）

- [x] **Step 1: `VERSION` 改为 `3.2.0`**

```text
3.2.0
```

- [x] **Step 2: 契约首部版本行同步**

```markdown
> **版本**：`3.2.0`（additive 约定层；配置 Schema 仍为 `schemaVersion 3.0.0`——本版无新配置字段，消费项目零改动）
```

- [x] **Step 3: CHANGELOG 顶部新增 `[3.2.0] - 2026-10-30` 条目（Added / Changed / Notes 三段）**

条目内容须覆盖：§2.1 新增与两类 skill 定义、Java 三包迁入与编号前缀、覆盖层与红线 1 约束、§1.3 例外、§2/§7 布局与职责、`schemaVersion` 保持 `3.0.0`、变更单元与来源说明。

- [x] **Step 4: 校验版本一致（支撑 AC-3）**

Run:
```powershell
Get-Content VERSION
Select-String -Path "CHANGELOG.md" -Pattern '^## \[3\.2\.0\] - 2026-10-30' -Context 0,2
```
Expected: `3.2.0`；CHANGELOG 命中 3.2.0 条目且下辖 Added / Changed / Notes。

---

### Task 5: README 领域规范定位说明

**Files:**
- Modify: `README.md`（第 1 段）

- [x] **Step 1: 修订定位句**

```markdown
本仓库**不是**语言/框架规范百科；领域规范只以 §2.1 登记的**规则型 skill 包**形式进入 `.trae/skills/`，用于分发给消费项目引用，不构成并列契约体系（见 `contract/harness-contract.md` §2.1）。
```

---

## Phase 4：变更单元与门禁

### Task 6: 建立变更单元

**Files:**
- Create: `.harness/workspace/changes/docs-java-engineering-skills-001/`（proposal.md / tasks.md / verify.md）

- [x] **Step 1: 依 `templates/change/proposal.md` 起草 proposal，验收标准用 `AC-<n>` 编号（AC-1..AC-5）**

- [x] **Step 2: 依 `templates/change/tasks.md` 起草 tasks（T1–T8）**

- [x] **Step 3: 命名合规自检**

Run:
```powershell
node src/validate.mjs --project . --strict
```
Expected: 退出码 0；`changes/` 下命名与产物齐备（无 `CHANGE_*` 类告警）。

---

### Task 7: 门禁取证并逐条回填 AC

**Files:**
- Modify: `.harness/workspace/changes/docs-java-engineering-skills-001/verify.md`

- [x] **Step 1: 跑 Layer 0 自检与自举严格校验**

Run:
```powershell
node src/validate.mjs ; "EXIT1=$LASTEXITCODE"
node src/validate.mjs --project . --strict ; "EXIT2=$LASTEXITCODE"
```
Expected: 均退出码 0；`--strict` 为 `errorCount: 0` / `warningCount: 0`（支撑 AC-4）。

- [x] **Step 2: 跑既有测试（未改 `src/`，作为零回归证据）**

Run:
```powershell
node --test tests/*.test.mjs
```
Expected: 全绿（本次实际 `80 pass / 0 fail`）。

- [x] **Step 3: 确认消费项目零改动（支撑 AC-5）**

Run:
```powershell
git status --short -- contract/project-config.schema.json
```
Expected: 无输出（未修改）。

- [x] **Step 4: 在 verify.md 写入构建/测试证据与 AC-1..AC-5 逐条结论（未执行的检查须如实注明）**

---

### Task 8: 归档并提交

**Files:**
- Move: `.harness/workspace/changes/docs-java-engineering-skills-001/` → `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`

- [x] **Step 1: 归档，加日期前缀（日期取变更创建日 2026-10-30）**

Run:
```powershell
Move-Item ".harness\workspace\changes\docs-java-engineering-skills-001" ".harness\workspace\archive\20261030-docs-java-engineering-skills-001"
```

- [x] **Step 2: 归档后复跑门禁**

Run:
```powershell
node src/validate.mjs ; "EXIT1=$LASTEXITCODE"
node src/validate.mjs --project . --strict ; "EXIT2=$LASTEXITCODE"
```
Expected: 归档路径命名与 verify 齐备，仍为 0 / 0 error 0 warning。

- [x] **Step 3: 按文件名暂存并提交（禁止 `git add -A` / `git add .`）**

Run:
```powershell
git add CHANGELOG.md README.md VERSION contract/harness-contract.md `
  .harness/workspace/archive/20261030-docs-java-engineering-skills-001/proposal.md `
  .harness/workspace/archive/20261030-docs-java-engineering-skills-001/tasks.md `
  .harness/workspace/archive/20261030-docs-java-engineering-skills-001/verify.md `
  .trae/skills/java-code-review/SKILL.md .trae/skills/java-code-review/references/review-rules.md `
  .trae/skills/java-code-structure/SKILL.md .trae/skills/java-code-structure/references/structure-rules.md `
  .trae/skills/java-transaction-management/SKILL.md .trae/skills/java-transaction-management/references/transaction-rules.md
git commit -m "feat(skills): migrate java rule skills, add contract 2.1"
```
Expected: 提交 `cd1a3b4`，13 files changed。

- [x] **Step 4: 推送（本机需显式代理，Git 不读 Windows 系统代理）**

Run:
```powershell
git -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897 push origin main
```
Expected: `ac5b023..cd1a3b4  main -> main`，随后 `git status -sb` 无 ahead/behind。

---

## Self-Review

**1. Spec coverage**（对照 `2026-10-30-contract-skill-distribution-design.md`）

| Spec 项 | 对应 Task | 状态 |
|---|---|---|
| §3.1 契约四处修订 | Task 1、Task 2 | 覆盖 |
| §3.2 分发内容（6 文件 + 编号体系） | Task 3 | 覆盖 |
| §3.3 与消费项目分层（覆盖层） | Task 1（写入契约 §2.1） | 覆盖 |
| §4 AC-1..AC-5 | Task 3（AC-1）/ Task 2（AC-2）/ Task 4（AC-3）/ Task 7（AC-4、AC-5） | 覆盖 |
| §7 风险（换行符 / `.gitattributes`） | 无 Task | **未覆盖**——遗留项，见下 |

**2. Placeholder scan**：无 `TBD` / `TODO` / 「类似 Task N」；所有步骤含实际命令与期望输出。

**3. Type consistency**：规则编号前缀全篇一致（ST / TX / RV）；路径一致（`.trae/skills/java-*/`、`.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`）；版本号一致（`VERSION=3.2.0`、`schemaVersion=3.0.0`）。

**遗留项（未纳入本期）**：换行符归一化风险——提交时提示 `LF will be replaced by CRLF`，若 `core.autocrlf=true`，未来检出后 6 个 skill 文件字节将变化，AC-1「逐字节一致」不再成立。缓解方案为新增 `.gitattributes`（`*.md text eol=lf`），须另立变更单元。

---

## Execution Handoff

本 plan 为**回溯补写**：Task 1–8 全部已执行并落地于 commit `cd1a3b4`（2026-10-30），无待执行步骤，故不提供 subagent-driven / inline 执行选择。后续如需处理「遗留项」（`.gitattributes`），应另建变更单元并单独出 plan。
