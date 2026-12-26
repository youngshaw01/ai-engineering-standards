# 契约 skill 分发（§2.1）与 Java 规则型 skill 迁入设计规格

> 日期：2026-10-30
> 状态：回溯补写（实施已落地）
> 上位契约：`contract/harness-contract.md`（本设计**改动契约**：新增 §2.1，修订 §1.3 / §2 / §7）
> 范围：Layer 0 技能分发目录 `.trae/skills/` 的定位，及其与语言专项规则的分层关系
> 落地记录：commit `cd1a3b4`（2026-10-30）· 变更单元 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`

## 0. 补写说明

AGENTS.md 要求「契约修改走 spec → plan → 分 Phase 实施（产物在 `docs/superpowers/`）」。本变更的契约修订与 skill 迁入先于本文档落地（缺少 spec/plan 环节），本文档为**事后补齐**，内容与 as-built 实状逐条对齐：不含未实现的设想，不反向主张实现细节之外的范围。实施计划见 `docs/superpowers/plans/2026-10-30-contract-skill-distribution.md`。该回溯补写例外已登记于 `docs/superpowers/retros/2026-12-17-superpowers-backfill-exception.md`（P2-7 整改补记）。

## 1. 背景与问题

### 1.1 现状

三个 Java 专项 skill（`java-code-structure` / `java-transaction-management` / `java-code-review`）此前已在消费项目（Project-C）以**本机全局 skill** 形式落地，规则口径经两轮评审修订后冻结 v1.0。其规则正文只存在于 `<user-home>/.trae-cn/skills/`。

### 1.2 问题

| 问题 | 后果 |
|---|---|
| 规则正文属个人环境产物 | 换机即失效，无版本可追溯 |
| 无标准库归属 | 无法在团队间分发，其他消费项目无法引用 |
| 无覆盖层约定 | 消费项目只能整包复制，触发红线 1（标准树副本） |
| 契约无 position | `.trae/skills/` 在契约中无定义，是否合规靠推断 |

### 1.3 已有先例

`harness-adopt` / `harness-change` / `harness-flow` / `harness-vcs` 四个**流程型** skill 已在 `.trae/skills/` 落地（见 spec `2026-10-29-harness-workflow-skills-design.md`），确立了「skill 为薄指针、契约是唯一 SSOT」的口径。本设计把同一目录扩展到**规则型** skill，并为其定义不同的正文归属规则。

## 2. 已确认的决策记录

| 决策点 | 结论 |
|---|---|
| 分发目录 | `.trae/skills/` 定为 Layer 0 技能分发目录，写入契约 §2.1 |
| 两类 skill | **流程型**（薄指针，正文 SSOT 在 `contract/`）与**规则型**（规则正文在自身 `references/`） |
| 规则正文归属 | 规则型 skill 的 `references/*-rules.md` 即该规则的 SSOT，须带版本头与稳定规则编号 |
| 覆盖机制 | 消费项目在 `docs/rules/` 以 `覆盖规则: <ID 清单>` 声明薄覆盖层，禁止整包复制 |
| 唯一入口 | `java-code-review` 是审核入口；专项包只提供规则正文，加载 references 不等于启动第二套审核流程 |
| 非目标开口 | 契约 §1.3 为「经 §2.1 登记的规则型 skill 包」开例外，仍不收框架用法大全 |
| 版本策略 | `VERSION` 3.1.0 → 3.2.0（additive）；`schemaVersion` 保持 `3.0.0`，消费项目零改动 |
| 迁入范围 | 仅 Java 三包（ST/TX/RV 规则编号体系），不含 Spring / MyBatis / 单测等其他包 |

## 3. 设计明细

### 3.1 契约修订（四处）

| 位置 | 修订 |
|---|---|
| §2.1（新增） | 「技能分发（skill）」：`.trae/skills/` 定位；流程型 / 规则型对照表；规则型四条约定（唯一职责 / 覆盖层 / 版本冻结 / 扩展纪律） |
| §1.3 | 非目标增加例外句：经 §2.1 登记的规则型 skill 包属于范围，仍不收框架用法大全 |
| §2 布局树 | 新增 `.trae/skills/` 子树（`harness-*` 流程型、`java-*` 规则型 + `references/`） |
| §7 职责表 | 新增两行：`.trae/skills/harness-*`（薄指针，禁止复制契约正文）、`.trae/skills/java-*`（规则正文 SSOT，禁止混入框架大全、禁止无版本头/无稳定编号） |

### 3.2 分发内容

```
.trae/skills/
├── harness-adopt | harness-change | harness-flow | harness-vcs   # 流程型（既有）
├── java-code-structure/SKILL.md + references/structure-rules.md          # ST-01～ST-10
├── java-transaction-management/SKILL.md + references/transaction-rules.md # TX-01～TX-10
└── java-code-review/SKILL.md + references/review-rules.md                # RV-01～RV-08
```

规则编号体系：ST（结构）/ TX（事务）/ RV（审核），包内编号稳定；判定口径变更须 bump 该 skill 版本并在 CHANGELOG 记录，不得静默改语义。

### 3.3 与消费项目的分层

```
docs/rules/charter.md                                   # 项目宪法（最高）
docs/rules/detail/java-structure.md | java-transaction.md  # 项目覆盖层（薄，仅声明覆盖的规则 ID）
references/structure-rules.md | transaction-rules.md | review-rules.md  # 母版（本仓库分发）
```

`生效规则集 = 母版全集 − 被覆盖规则 + 覆盖层新增条款`；覆盖层未声明则继续使用母版。项目内**禁止**复制规则正文（红线 1）。

### 3.4 防漂移纪律

- 流程型 skill：只允许出现触发条件、步骤、校验点、引用路径，禁止复制契约正文。
- 规则型 skill：规则正文归自身 `references/`，但**不得**成为并列契约体系——契约只承认「经 §2.1 登记」的包，新增语言包须先在 §2.1 登记（名称、职责、编号前缀）。

## 4. 验收标准（AC）

> 与变更单元 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/proposal.md` 的 AC-1..AC-5 一致。

| AC ID | 验收标准 |
|---|---|
| AC-1 | `.trae/skills/` 下存在 3 个 java-* skill 包，各含 `SKILL.md` 与 `references/` 规则文件共 6 个文件，内容与迁入来源逐字节一致 |
| AC-2 | 契约四处修订齐备——§2.1 新增登记、§1.3 非目标例外、§2 布局树含 `.trae/skills/`、§7 职责表含流程型与规则型两行 |
| AC-3 | `VERSION` 为 `3.2.0`；`CHANGELOG.md` 含 `[3.2.0] - 2026-10-30` 条目，Added / Changed / Notes 三段齐备 |
| AC-4 | `node src/validate.mjs` 与 `node src/validate.mjs --project . --strict` 均退出码 0 |
| AC-5 | 消费项目零改动——`contract/project-config.schema.json` 未修改，`schemaVersion` 仍为 `3.0.0` |

## 5. 验证方式

| 项 | 方法 | 结果 |
|---|---|---|
| 规则计数 | 统计 `references/*-rules.md` 的规则标题 | ST=10、TX=10、RV=8 |
| 零回归 | `node src/validate.mjs` / `--project . --strict` | 退出码 0 / 0 error 0 warning |
| 既有测试 | `node --test tests/*.test.mjs` | 80 pass / 0 fail |
| 一致性 | 人工核对契约修订 ↔ skill 内容 ↔ CHANGELOG | 见变更单元 verify.md 逐条 AC |

## 6. 非目标（YAGNI）

- 不修改 `src/`（init / adopt / validate 逻辑零改动）。
- 不新增配置字段，`schemaVersion` 保持 `3.0.0`，消费项目零改动。
- 不迁入 Java 三包以外的语言或框架 skill 包。
- 不修改 ST/TX/RV 规则判定口径，不改任何消费项目代码。
- 不做「本机全局目录 → 仓库」的自动同步脚本；全局目录降为人工安装副本。

## 7. 风险与缓解

| 风险 | 缓解 | 现状 |
|---|---|---|
| §1.3 非目标首次为语言专项规范开口 → 范围蔓延 | 仅收「经 §2.1 登记 + 带编号体系」的包，且明文不收框架用法大全 | 已写入契约 |
| 规则正文与全局安装副本漂移 | 仓库为唯一源头，全局目录降为安装副本 | 已声明 |
| 消费项目整包复制 → 触发红线 1 | 覆盖层仅声明 `覆盖规则: <ID 清单>`，禁止复制正文 | 已写入 §2.1 |
| 换行符归一化导致「逐字节一致」失效 | 提交时 git 提示 `LF will be replaced by CRLF`；如需严格保字节，应补 `.gitattributes`（`*.md text eol=lf`） | **未处理，遗留** |

## 8. 变更单元映射

- 变更单元：`docs-java-engineering-skills-001`（type = `docs`），已归档至 `.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`。
- 产物：proposal（AC-1..AC-5）+ tasks（T1–T8 已勾选）+ verify（逐条引用 AC）。
- 提交：`cd1a3b4` `feat(skills): migrate java rule skills, add contract 2.1`。
- 本 spec 为设计依据；实施与该设计一致。
