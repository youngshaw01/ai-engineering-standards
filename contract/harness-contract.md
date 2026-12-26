# Harness Contract v3

> **版本**：`3.33.0`（新增嵌套 AGENTS.md 模块级指引与模板；配置 Schema 仍为 `schemaVersion 3.0.0`）  
> **配置 Schema**：[`project-config.schema.json`](project-config.schema.json)（校验解析后的对象）  
> **接入**：[`adoption-contract.md`](adoption-contract.md) · **v2 → v3 升级**：[`migration-guide.md`](migration-guide.md)

## 1. 目的、范围与非目标

### 1.1 目的

为消费项目提供 **可验证、可复制** 的工程管理结构：机器可读配置、短入口 `AGENTS.md`、变更单元工作流（proposal → tasks → verify → archive）、领域知识标准落位与追溯约定。

### 1.2 适用范围

- Git 或 SVN 工作副本上的应用/库仓库。  
- 通过本仓库 `src/init.mjs`、`src/adopt.mjs`、`src/validate.mjs` 生成与校验（**不得**依赖 v1 封板树内脚本）。

### 1.3 非目标

- 语言/框架规范大全、`rules/` 并列体系、`.harness/` 内 `wiki/`/`knowledge/`/`context/`/`index/`/`agents/` 未经契约扩展不得出现。**例外**：经 §2.1 登记的语言专项规则型 skill 包（当前仅 Java 三包），且只收规则编号体系，不收框架用法大全。  
- `docs/references/` 仅作**非 SSOT 参考资料库**（§2.2），仅限内部学习参考，不构成规范体系，不得替代契约、模板或规则型 skill 的强制效力。  
- MCP、插件自动同步、多 Agent 编排、跨仓库索引。  
- 自动搬迁业务源码或删除用户目录；知识内容的自动化质量判定（机器只管结构）。

## 2. 标准库仓库（Layer 0）布局

```
ai-engineering-standards/
├── README.md
├── VERSION
├── CHANGELOG.md
├── LICENSE
├── contract/
│   ├── harness-contract.md          # 本文件（SSOT）
│   ├── harness-system-design.md     # 系统设计与实现边界
│   ├── project-config.schema.json
│   ├── adoption-contract.md
│   └── migration-guide.md           # v2 → v3 升级指南
├── templates/
│   ├── minimal/                     # 消费项目骨架模板
│   ├── change/                      # 变更单元产物模板（proposal/tasks/design/verify）
│   ├── bootstrap/                   # 初始知识梳理流水线（标准库内读取，不复制进项目）
│   ├── adapters/                    # 薄 AI 规则适配层指针模板（adopt 预检引用，不自动写入）
│   └── nested/                      # 嵌套 AGENTS.md 模块级模板（按需手动复制，不自动写入）
├── src/init.mjs | adopt.mjs | validate.mjs
├── src/lib/                        # 校验/模板/红线等内部库
├── examples/new-project/ | existing-project/
├── tests/
├── docs/
│   └── references/                  # 非 SSOT 参考资料库（见 §2.2；仅内部学习参考）
├── .trae/skills/                    # 技能分发目录（见 §2.1）
│   ├── harness-*/SKILL.md           # 流程型：薄指针，正文 SSOT 在 contract/
│   └── java-*/SKILL.md + references/ # 规则型：规则正文在自身 references/
```

**禁止** Layer 0 根目录出现从其他项目复制的 `.harness/` 元副本、`archive/`、v1 章节目录作为活动实现；本仓库自举为 v3 消费项目时的受控例外见 §2.3。

### 2.1 技能分发（skill）

`.trae/skills/` 是 Layer 0 的技能分发目录，两类并存：

| 类型 | 示例 | 正文 SSOT | 约束 |
| --- | --- | --- | --- |
| 流程型 | `harness-adopt` / `harness-change` / `harness-flow` / `harness-vcs` | `contract/`（skill 只做薄指针） | 禁止在 skill 内复制契约正文 |
| 规则型 | `java-code-structure` / `java-transaction-management` / `java-code-review` | skill 自身 `references/` | 规则用稳定编号（ST/TX/RV-`nn`）+ 版本头；消费项目只允许薄覆盖层 |

规则型 skill 的约定：

- **唯一职责**：`java-code-review` 是审核入口（流程、六维覆盖、证据与报告质量）；`java-code-structure` 只提供 ST 规则；`java-transaction-management` 只提供 TX 规则。加载专项 references 不等于启动第二套审核流程。
- **覆盖层**：消费项目在 `docs/rules/detail/` 下按主题建立薄文件（`java-structure.md`、`java-transaction.md`、`java-conventions.md`、`java-exception.md` 等），文件内声明 `覆盖规则: <ID 清单>`；仅替代指定母版条款，未声明继续用母版；禁止整包复制规则正文（红线 1）。模板约定见 `templates/minimal/docs/rules/README.md`。
- **模块映射**：规则型 skill 的模块代号（`svc`/`dao`/`ctl`/`lsn`）由母版定义默认约定；消费项目可在覆盖层文件声明 `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>` 描述实际模块归属，未声明时按母版默认约定判定，映射不改变规则语义。
- **版本冻结**：规则编号在包内稳定；判定口径变更须 bump 该 skill 版本并在 CHANGELOG 记录，不得静默改语义。
- **扩展纪律**：新增语言专项 skill 包须先在本节登记（名称、职责、规则编号前缀），未经登记不得作为并列 SSOT。

### 2.2 参考资料库（docs/references/）

- **定位**：采集外部厂商公开规范与提炼文档的参考资料集，**非 SSOT**；不进入契约、模板或规则型 skill 的规范体系，不得作为校验、审核或变更验收的强制依据。  
- **效力**：`coding-agent-guidelines.md` 等文档中的 MUST/SHOULD/MAY 仅为参考强度，不具强制效力；确需项目强制采纳的规则须收敛到 `docs/rules/` 或 §2.1 登记的规则型 skill。  
- **分发边界**：版权归原厂商所有，仅限内部学习参考，不得对外分发或再分发；无独立许可/未授权第三方文本不随仓库分发（仅保留官方来源链接）。目录内 README 须记录来源、采集日期、许可状态与分发状态。  
- **变更留痕**：新增/替换参考资料须通过变更单元并在 `CHANGELOG.md` 记录；Layer 0 自检对未登记的顶层目录报 error（`UNREGISTERED_LAYER0_DIR`），`docs/references/coding-standards` 须列入 `LAYER0_LAYOUT`。

### 2.3 自举消费例外（Layer 0 self-hosting）

本仓库同时自举为 v3 消费项目（`AGENTS.md` 入口 + `node src/validate.mjs --project . --strict` 门禁），允许且仅允许在 Layer 0 根目录存在 `.harness/` 自举元数据：

- `.harness/` 必须含 `.harness/project.yaml` 作为自举标记；缺失（或 `.harness` 非目录）时 Layer 0 自检报 error `LAYER0_SELF_HOSTING_INVALID`（§12）。
- 自举 `.harness/` 只承载消费侧元数据与 `workspace/` 变更产物；§3.3 禁止路径（如 `.harness/rules/`、`.harness/skills/`）仍禁止，红线 1 仍扫描 `.harness/`。
- **检查边界**：Layer 0 自检（`validate.mjs` 无 `--project`）只校验 §2 布局、§2.1 skill 结构、红线 1/2 与自举标记，不重复校验消费项目结构；消费结构由 `validate.mjs --project . --strict` 独立校验（§3）。

## 3. 消费项目（Layer 1）布局

### 3.1 必需

| 路径 | 必需 |
| --- | --- |
| `AGENTS.md` | 是（init/adopt 生成，可编辑） |
| `.harness/project.yaml` | 是（`schemaVersion: 3.0.0`） |
| `.harness/README.md` | 是 |
| `.harness/workspace/changes/` | 是（目录存在即可） |
| `.harness/workspace/archive/` | 是（目录存在即可） |
| `docs/knowledge/README.md` | 是（知识索引） |
| `docs/rules/README.md` | 是（项目特化规则索引） |

### 3.2 标准布局（生成 + 推荐）

```
AGENTS.md
.harness/
├── project.yaml
├── README.md
└── workspace/
    ├── changes/                   # 进行中的变更单元（可多个并行）
    │   └── {type}-{slug}-{NNN}/   # 如 feature-pci-module-split-001
    │       ├── proposal.md        # 必备
    │       ├── design.md          # 可选（跨模块/架构级变更）
    │       ├── tasks.md           # 必备
    │       ├── verify.md          # 归档前必备
    │       └── artifacts/         # 可选（该变更专属脚本/SQL/报告）
    └── archive/                   # 已完成归档（只读）
        └── {YYYYMMDD}-{type}-{slug}-{NNN}/
docs/
├── knowledge/                     # 领域知识：系统"是什么"
│   ├── README.md                  # 索引（必备）
│   └── business.md / architecture.md / database.md / deployment.md（推荐初始集）
└── rules/                         # 项目特化规则："必须怎么做"
    ├── README.md
    └── *.md                       # 如 svn.md、pci-compliance.md；charter.md（推荐，项目宪法，见 §5.4）
```

推荐初始集文件按需创建；运行 bootstrap 流水线（§5.3）时以其产物结构（recon / capability-map / domains / flows / data / integrations 等）扩展 `docs/knowledge/`。`workspace/.gitkeep`（v2 遗留占位）不再生成。

### 3.3 禁止（未经扩展不得作为并列 SSOT）

**禁止路径**（文件或目录存在即命中；`validate` 报 error `FORBIDDEN_PATH`，红线 4）：

| 禁止路径 | 类型 |
| --- | --- |
| `.harness/harness.yaml` | 文件 |
| `.harness/rules/` | 目录 |
| `.harness/skills/` | 目录 |
| `.harness/knowledge/` | 目录 |
| `.harness/wiki/` | 目录 |
| `.standards/` | 目录 |

**禁止配置内容**（非路径，由 `scanLegacy` 检测；`validate` 按下列级别报告）：

| 形态 | 信号 | 级别 |
| --- | --- | --- |
| `.harness/project.yaml` 含 v1 `apiVersion: harness.blueprint/v1`（或非 `schemaVersion: 2.0.0` 却含 `apiVersion`） | `LEGACY_V1_BLUEPRINT` | error（红线 4） |
| `.harness/project.json`（v2 过渡格式） | `LEGACY_V2_JSON` | warning |

- `.harness/harness.yaml` 同时是 v1 阻断信号：`adopt` 未 `--acknowledge-legacy` 时退出码 3；`validate` 报 `FORBIDDEN_PATH` error 外仍报告 `LEGACY_V1_HARNESS_YAML` warning。
- 校验器路径集合与 `FORBIDDEN_LEGACY_PATHS`（`src/lib/paths.mjs`）及测试一致；测试从本节「禁止路径」表解析清单，禁止维护硬编码第二份清单。

## 4. workspace 工作流契约（变更单元模型）

### 4.1 change-id 命名

- 进行中：`{type}-{slug}-{NNN}`，如 `feature-pci-module-split-001`。  
- `type` ∈ `feature | bugfix | refactor | docs | ops`；项目可通过 `project.yaml` → `workflow.types` 覆盖默认清单。  
- `slug`：kebab-case 英文小写；`NNN`：三位序号，项目内递增。  
- 归档：目录移入 `archive/` 并加 `{YYYYMMDD}-` 前缀（日期取变更**创建**日）。

### 4.2 产物分级

| 产物 | 要求 | 说明 |
| --- | --- | --- |
| `explore.md` | 可选 | 意图前置：写代码前的探索/讨论记录（问题 / 选项 / 约束 / 待决问题 / 结论）；大需求或方向不明时启用 |
| `proposal.md` | 必备 | Why / What Changes / Out of Scope / 验收标准（条目用 `AC-<n>` 编号，见 §4.4）/ Impact；头部状态字段与阻塞时「阻塞说明」见 §4.3 |
| `tasks.md` | 必备 | 任务清单（checkbox）；小变更可仅 3 行 |
| `design.md` | 可选 | 跨模块 / 影响架构 / 修改接口的变更才要求 |
| `verify.md` | 归档前必备 | 构建/测试/验证记录；按「已验证 / 未验证 / 缺失工具」口径如实记录（`templates/change/verify.md`），仅文档变更不自动豁免测试，未执行不得标为通过；人工核查逐条引用 proposal 的 AC ID，且 AC 行的「结论」「证据」不得为空（§4.4） |
| `retro.md` | 可选 | 归档复盘：做得好的 / 踩坑 / 改进项 / AI 协作复盘与规则回写；有持久价值部分回流 `docs/knowledge/`，可机械化的规则升级为校验器/lint |
| `artifacts/` | 可选 | 变更专属产物；禁止散落 workspace 根 |

模板：标准库 `templates/change/`（项目内不保留副本，创建 change 时引用）。

**验证真实性与安全编辑底线**：验证记录的命令/输出/产物位置须为实际执行结果，未执行不得列入「已验证」；禁止删除或弱化既有测试、跳过钩子、关闭检查规则或伪造结果来让门禁“通过”。

**生成物只读声明**：由脚本/命令生成的产物（验证录制 JSON、导出报告、生成索引等）须在其所在目录 README 或文件头声明「生成命令 + 只读，不手改」；修改生成物必须改生成器并重新生成，不得直接手改；变更新增生成物须在 proposal/design 记录归属与再生成方式。

### 4.3 生命周期

```
[explore 可选] → 创建 change（proposal + tasks）→ [design 可选] → 实现（勾选 tasks）
→ verify（记录证据，逐条引用 AC）→ archive（移入 archive/，加日期前缀）
→ [retro 可选] → [可选] 知识回流：已验证认知合并进 docs/knowledge/ 并登记变更记录
```

- `workspace/changes/` 根目录禁止散落文件（产物必须位于 change 目录内）；仅 `changes/README.md` 索引文件例外（不报 `CHANGES_STRAY_FILE`）。  
- 知识回流为人工动作；回流时 **必须** 在目标 knowledge 文档"变更记录"登记一行（§5.2）。
- **状态标记**：proposal 头部 `状态` 取值 `draft | accepted | implemented | archived`；需人工决策或外部条件时使用 `blocked (NEEDS_DECISION)`，并在 proposal「阻塞说明」记录待决问题 / 已尝试与证据 / 建议选项；`tasks.md` 未完成且阻塞的任务标 `[阻塞]`。
- **停止条件（停下问人，不得硬推）**：出现任一情况必须停下并在 change 内留下 `NEEDS_DECISION` 记录，不得伪造通过或绕过：需求/范围歧义或信息不足；需修改契约 / charter / 超出授权范围；需执行高危或不可恢复操作（删除、覆盖、强推等）；需安装或升级依赖、修改 CI/部署/数据库；验证失败原因不明或连续两次修复无效；权限 / 环境 / 工具缺失无法取证。
- **恢复**：获得人工答复后，将 proposal 状态恢复为 `accepted`（或按结论调整范围）并保留阻塞说明历史；仍无法继续时保持 change 留在 `changes/`，并在 `verify.md` 按「未验证 / 缺失工具」如实记录，不得标为通过。

### 4.4 验收证据 ID（AC）

- proposal 验收标准条目使用稳定编号：`AC-1`、`AC-2`…；编号在变更生命周期内不变。
- **进行中 change 强制采用 AC 编号**（`templates/change/proposal.md` 已内置）；proposal 未含 `AC-<n>` 时校验器报 warning `PROPOSAL_AC_MISSING`（§12），不允许以 opt-out 规避验收核对。
- verify.md 的人工核查与测试证据 **必须逐条引用 proposal 中的全部 AC ID**，使"验收标准 → 证据"可机器核对；缺任一项报 warning `VERIFY_AC_UNCOVERED` 并列出缺失 ID（§12）。
- verify 的 `## 结论` 段不得为「待验证 / 待补充 / 不通过 / 未通过」；命中时报 warning `VERIFY_CONCLUSION_NOT_PASS`（§12）。
- **verify 结构与证据底线**：进行中 change 的 `verify.md` 必须含非空 `## 结论` 段（缺失或为空报 warning `VERIFY_CONCLUSION_MISSING`）；`## 人工核查` 中每个 `AC-<n>` 行须有非空的「结论」与「证据」列（缺少行或任一列为空报 warning `VERIFY_EVIDENCE_MISSING`）。
- **归档任务完成**：归档 change 的 `tasks.md` 不得残留未勾选任务（`- [ ]` / `* [ ]`，含 `[阻塞]`）；命中报 warning `ARCHIVE_TASKS_UNCHECKED`。
- **生效日与祖父条款**：上述归档 change 的 verify 底线与 `ARCHIVE_TASKS_UNCHECKED` 仅适用于归档目录日期前缀 **≥ `20261226`**（`SAFETY_FLOOR_EFFECTIVE_DATE`）的 change；更早历史归档不追溯报错（沿用 AC 祖父原则）。
- 历史归档中未采用 AC 的旧变更不追溯报错，由 `validate --garden` 的 `GARDEN_AC_NOT_ADOPTED` 观测。

### 4.5 轻量档与契约修订前置

- **轻量档（docs/typo）**：Layer 0 内仅限笔误、链接失效修复、非规范性文案措辞等**不改变契约条文 / 模板行为 / 校验器规则 / skill 规则判定 / 版本号**的改动，可走精简流程：仅建单个 change 单元（proposal 简要 Why/What + AC、tasks、verify），可免 explore/design 与独立 spec/plan；proposal 须标注 `轻量档: docs/typo`。
- **契约修订硬前置**：凡修改 `contract/**`、模板行为、校验器规则、skill 规则正文或版本号，**不得**走轻量档；必须先落 `docs/superpowers/specs/<YYYY-MM-DD>-<slug>-design.md` 与 `docs/superpowers/plans/<YYYY-MM-DD>-<slug>.md`，再实施与归档；禁止事后补写（历史回溯补写须在对应 change 的 `retro.md` 记录例外原因与日期）。
- **换行符**：Layer 0 根 `.gitattributes` 设 `* text=auto`，并固定 `*.md`/`*.mjs`/`*.json`/`*.yml`/`*.yaml` 为 `eol=lf`；复核方式：`git ls-files --eol -- <路径>` 或 `git check-attr eol -- <路径>`，索引与工作区应显示 `lf`。

## 5. 知识与规则落位

### 5.1 落位标准

| 内容类型 | 标准位置 | 判定 |
| --- | --- | --- |
| 领域知识（业务/架构/DB/部署/术语） | `docs/knowledge/` | 描述系统"是什么" |
| 项目特化规则（SVN 规范、合规、路径约定） | `docs/rules/` | 描述"必须怎么做"；项目特有才放此 |
| 通用工程规则（L0-L5 等） | **不落项目**；引用标准库/全局规则 | AI 适配层只做薄指针 |
| 过程产物 | `.harness/workspace/` | 变更单元生命周期内 |
| v1 遗产 | `workspace/archive/` 封存 或 `docs/_legacy/` 只读 | 禁止留在活动路径 |

### 5.2 追溯约定（变更记录）

每个 `docs/knowledge/*.md` 尾部 **必须** 含：

```markdown
## 变更记录
| 日期 | 来源 change-id | 摘要 |
| --- | --- | --- |
| 2026-10-17 | bootstrap | 初始梳理（bootstrap 流水线） |
```

- 初始梳理来源记 `bootstrap`；日常回流记归档后的 change-id。  
- 追溯链：`archive/`（过程证据）⇄ knowledge 变更记录（当前态 + 来源）⇄ VCS 历史。
- 校验器按行锚定独立标题行 `## 变更记录`（行内提及不算），并检查表头含 `日期` / `来源 change-id` / `摘要`、分隔行与至少一行数据；不满足报 warning `KNOWLEDGE_NO_CHANGELOG`（§12）。

### 5.3 初始知识梳理（bootstrap，可选阶段）

存量项目可启用业务代码驱动的初始梳理：标准库 `templates/bootstrap/` 提供 6 阶段流水线（recon → capability-map → domain-analysis → cross-cutting → index → audit）+ 交付收尾。

- 形态：AI 辅助梳理 + **人工审定**；逐阶段验收后推进（门槛见 `templates/bootstrap/workflow/quality-gates.md`）。  
- Prompt 与规程在 **标准库内读取**，不复制进项目（红线 1）。  
- 进度状态 `STATUS.md` 写入变更单元 `.harness/workspace/changes/docs-knowledge-bootstrap-{NNN}/`。  
- 产物落 `docs/knowledge/`，变更记录来源记 `bootstrap`。  
- 对已有旧文档的项目：定位为"校验现有文档与代码一致性 + 补缺口"，非从零重写。

### 5.4 项目宪法（charter）

- 落位：`docs/rules/charter.md`（推荐，非必备）；一次定义、跨 change 稳定的**不可协商原则**（质量底线、技术禁区、协作纪律）。`init`/`adopt` 生成起始模板 `templates/minimal/docs/rules/charter.md`（含通用质量/安全底线与变更记录，可编辑；已存在时按 §11 保守默认跳过，不覆盖）。
- 与 `docs/rules/` 其他规则的关系：charter 是原则层（"什么永不做"），rules 是执行层（"必须怎么做"）；冲突时以 charter 为准并修订 rules。
- `AGENTS.md` **应**指向 charter；change 的 proposal 不得与 charter 冲突（架构设计审查时核对）。
- 修改 charter 视为契约级决策：须经人工确认，且可在变更记录中追溯。

## 6. 红线

| # | 红线 | 执行方式 |
| --- | --- | --- |
| 1 | 禁止在项目内复制标准库契约/规则树 | 机器强制（error `REDLINE_STANDARDS_TREE`）：全仓库递归扫描（含仓库根、`.harness/`、`docs/`、`vendor/` 等；跳过 `.git`/`.svn`/`node_modules`），同一父目录下出现 ≥3 个签名目录即命中；签名目录：`rules`、`skills`、`checks`、`workflows`、`governance`、`specs`、`adapters`、`mcp`（忽略大小写，含 `<签名>-*` / `<签名>_*` 变体）；豁免仅 `docs/_legacy/` 子树 |
| 2 | AI 规则适配层（`AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md`）必须为薄指针 | 机器强制（error `REDLINE_THICK_AI_RULES`）：>60 行（去除末尾空行）或含 `L0`–`L5` 章节结构特征（Markdown 标题 `#{1,6}` + `L0..L5`，或 L0/L1/L4 典型标题文字）；薄指针模板见 `templates/adapters/thin-ai-rules.md`；`adopt` / `adopt --dry-run` 输出 `preflight.thickAiRules` 预计失败项与整改指引（不自动改写） |
| 3 | `workspace/` 内禁止永久规范正文 | 人工审查（机器不作正文内容判定） |
| 4 | §3.3 禁止路径与禁止配置内容（v1 Blueprint） | 机器强制（error `FORBIDDEN_PATH` / `LEGACY_V1_BLUEPRINT`） |

## 7. 文件职责（SSOT）

| 路径 | 唯一职责 | 禁止 |
| --- | --- | --- |
| `AGENTS.md` | Agent 通用标准入口；SHOULD ≤120 行（超长 warning `AGENTS_TOO_LONG`，非 error；§8） | 长 SOP、仓库概览/目录清单、复制契约正文、重复 project.yaml 字段表 |
| `.harness/project.yaml` | 身份、`vcs`、标准库版本引用与 `standards.location`（可选，本地路径）、workflow 定制 | 业务模块表、密钥 |
| `.harness/workspace/` | 变更单元与过程产物 | 永久规范正文 |
| `docs/knowledge/` | 领域知识当前态 + 变更记录 | 过程产物、规则正文 |
| `docs/rules/` | 项目特化规则 | 标准库规则副本 |
| `docs/rules/charter.md` | 项目宪法（不可协商原则，一次定义） | 与 proposal 冲突；过程产物 |
| `contract/*`（标准库） | 契约 SSOT | 项目内复制整份契约 |
| `.trae/skills/harness-*`（标准库） | 流程型 skill：薄指针 | 复制契约正文 |
| `.trae/skills/java-*`（标准库） | 规则型 skill：语言专项规则正文 SSOT（§2.1） | 混入框架用法大全；无版本头与稳定编号 |
| `docs/references/`（标准库） | 非 SSOT 参考资料库（§2.2）：外部规范采集与内部学习参考 | 作为契约/规则效力依据；对外分发未授权第三方内容 |

**重复内容**：业务事实以代码/测试为准；契约只定义 Harness 形状，不定义业务规则正文。

## 8. AGENTS.md

面向支持 Agent 入口的所有编码工具（开放格式，不绑定单一工具）。根 `AGENTS.md` 是通用标准入口：**目录 + 运行手册**，不是百科。

- **必须包含（机器校验按 `## <Name>` 标题匹配，可带括号/冒号后缀；章节不得为空）**：
  1. 身份与入口声明：项目名称 / 一句话职责 / 技术栈及版本；入口声明（如 `v3 当前入口`，标准版本以 `VERSION` 为准）。
  2. `## Commands`：安装 / 构建 / 测试（或单测）/ lint 或类型检查命令（带完整参数），以及**项目校验门禁命令**（必须含 `validate.mjs --project .`，建议追加 `--strict`；标准库路径取自 `.harness/project.yaml` → `standards.location`，缺失、无法解析或路径不存在时**先问用户**，禁止猜测）。
  3. `## Workflow`：变更单元工作流入口（`workspace/changes/`、`archive/`、`AC-<n>`、verify 证据、停止条件 §4.3）。
  4. `## Boundaries`：**Always / Ask first / Never** 三档；`Never` 至少覆盖：提交或输出密钥/敏感信息、手改生成物、删除或弱化既有测试/绕过校验门禁、未确认的破坏性操作。
  5. `## Map`：指向 `.harness/project.yaml`、`.harness/workspace/changes/README.md`、`docs/knowledge/README.md`、`docs/rules/README.md`；存在 `docs/rules/charter.md` 时指向它（可选：README / 标准库契约 / 模板）。
- **不得**：复制 `harness-contract.md` 正文或标准树；写仓库概览、目录清单、长教程（应链接到 `docs/knowledge/` 等）；由 LLM 未经人工审校整文件自动生成（可由 `/init` 类工具生成草稿，须人工裁剪）。
- **长度**：SHOULD 50–120 行；超过 **120 行**报 warning `AGENTS_TOO_LONG`（非 error；§7「≤120 行」按本口径执行）。
- **机器校验**（warning，`--strict` 失败；§12）：`AGENTS_MISSING_SECTION`、`AGENTS_VALIDATE_CMD_MISSING`、`AGENTS_TOO_LONG`、`AGENTS_LINK_DEAD`（相对 markdown 链接目标须存在；跳过 http/https/mailto/锚点/绝对路径/含模板占位符）。`adopt` / `init` 预检 `preflight.agentsMd` 复用同一检查，不改写已有 `AGENTS.md`。

### 8.1 嵌套 `AGENTS.md`（monorepo 模块级，按需）

大项目**按需**为模块建立嵌套 `AGENTS.md`，不是每个模块都建；根 `AGENTS.md` 仍是全局规则唯一来源。模板：`templates/nested/AGENTS.md`（手动复制到模块目录；`init`/`adopt` 不自动生成）。

- **何时建立**（满足任一）：模块有独立的构建/测试/lint/包管理器或技术栈；模块有局部不变量或禁区（计费、权限、迁移、生成物、敏感路径等）；模块有局部知识/技能入口；AI 在该目录反复犯错（同一错误第二次再写）。粒度以 monorepo 顶层 app/package/service 为主，不逐目录复制。
- **何时不建**：只是目录介绍/API 清单（放 `docs/knowledge/` 或 README）；与根规则相同（不复制）；多步流程或专项角色（放 skills / 子 agent）；可被 lint 或校验器表达的规则（优先机器检查）。
- **写法**：开头声明继承关系（示例：`本文件仅追加 <path> 局部规则，继承根 AGENTS.md；冲突以根为准并停下报告`）；只写模块职责一行、模块命令（带完整参数）、局部边界（`Ask first` / `Never`）、局部 Gotchas（≤5）、局部文档入口；**不重复**根 `Workflow`、全局 `Boundaries`、契约正文或仓库概览；建议 20–60 行；根 `Map` 可列主要模块入口索引。
- **只增不冲突**：不同工具的合并语义不同（Copilot 就近优先、Codex 从根向下拼接且后者覆盖、OpenCode 合并但不解决冲突），嵌套文件不得重写全局规则，否则会产生工具间行为差异；冲突时按 §4.3 停下并记录 `NEEDS_DECISION`。
- **机器校验**：必需章节（`Commands` / `Workflow` / `Boundaries` / `Map`）只强制根 `AGENTS.md`；嵌套文件同样受 `AGENTS_TOO_LONG`（>120 warning）与 `AGENTS_LINK_DEAD` 检查。

## 9. project.yaml

- **格式**：YAML。  
- **Schema**：`project-config.schema.json`（`schemaVersion` **必须**为 `3.0.0`）；校验器 **必须**按该 JSON Schema 文件执行验证（`src/lib/json-schema.mjs`），不得维护与之冲突的平行规则集；**未实现**的 JSON Schema 关键字或子形态（如数组型 `items`、对象型 `additionalProperties`）须 **fail-closed**（拒绝加载或校验），不得静默忽略。  
- **必填**：`schemaVersion`、`projectId`、`vcs`（`git` | `svn`）、`standards.repository`、`standards.version`。  
- **可选**：`workflow.types`（string[]，覆盖默认 type 清单）。  
- **默认**：`standards.contract` 缺省视为 `contract/harness-contract.md`（校验器按此补全后验证）。  
- **版本策略**：不兼容变更 bump `schemaVersion`；工具拒绝未知主版本。

## 10. 优先级（消费项目内）

1. 代码、迁移、可重复测试/门禁日志  
2. `.harness/project.yaml`  
3. 本仓库 `contract/`（引用，非项目内第二副本）  
4. v1 Git 封板 `v1-sealed-20261013`（**仅人工阅读**，工具 **禁止**读取）

## 11. 生命周期

| 操作 | 命令 | 失败码 |
| --- | --- | --- |
| 新项目 | `node src/init.mjs --project <dir> ...` | 1=参数非法, 2=冲突, 4=VCS 歧义 |
| 已有项目 | `node src/adopt.mjs --project <dir> ...` | 1=参数非法, 2=冲突, 3=legacy 未确认, 4=VCS 歧义 |
| 校验 Layer 0 | `node src/validate.mjs` | 1=参数非法或失败 |
| 校验消费项目 | `node src/validate.mjs --project <dir> [--report text]` | 1=参数非法或失败 |
| 巡检（garden） | `node src/validate.mjs --project <dir> --garden` | info 级缺口报告；不影响退出码 |
| 帮助 | `node src/<init\|adopt\|validate>.mjs -h` / `--help` | 0=输出该工具用法与退出码 |
| v2 → v3 升级 | 见 `migration-guide.md`：`adopt --dry-run` → 人工升级 → `validate` 迭代 | — |
| 回滚 | 用户 VCS 回滚；工具不写回滚逻辑 | — |
| 退出 | 删除 `.harness/` 与 AGENTS.md（人工）；工具不提供 uninstall | — |

三工具仅接受各自参数白名单（`init`/`adopt` 不接受 `--strict`/`--report`；`validate` 不接受建项目参数）；`init`/`adopt` 写盘前校验 `projectId` 正则与 `displayName` 非空/单行并转义 YAML 双引号，非法参数不落盘。

**保守默认**：存在目标文件则 **跳过** 并报告 `CONFLICT_EXISTS`；仅当用户明确确认时可用 `--force` 覆盖模板列表内文件，不得触碰业务目录（`src/`、`java/` 等）。

**写盘边界**：`init`/`adopt` 写盘前对模板目标路径逐级 `lstat`，任一分量为 symlink/junction（无论指向项目内或项目外）或 `realpath` 越出规范化项目根即返回 `UNSAFE_PATH`（退出码 1），不写任何文件；`--dry-run` 同样拒绝告警。

### 11.1 提交协议（流程型 skill `harness-vcs` 的正文 SSOT）

流程型 skill 只做指针，提交规则以本节与 `adoption-contract.md` §4.1 为准。先读 `.harness/project.yaml` 的 `vcs` 字段（`git` | `svn`）分派：

**AI 贡献披露（git / svn 共用）**

- 提交信息不得添加 AI 署名/协作者标记（如 AI `Co-Authored-By` 或生成器水印），人类提交人对提交内容负责。
- 对外交付说明、PR/MR 描述或 change `verify.md` 中应如实披露 AI 参与范围（如「AI 辅助生成/修改，已人工审核」）。
- AI 生成的代码与文档同样须通过验证门禁，未验证不得声称通过。

**git 分支**

- 提交信息用 Conventional Commits：`feat:` / `fix:` / `docs:` / `chore:` / `refactor:` / `test:`。
- **禁止** `git add -A` / `git add .`；必须按文件名添加。
- 用户明确指令的常规提交（commit / push / tag）直接执行，不再二次确认；AI **主动提议**的提交需先确认。
- 高危操作（`push --force` / `reset --hard` / `rebase` / `branch -D` / 删除分支）需明确确认后才执行。

**svn 分支**

- 两段式提交：第一段提交主体改动 + 归档目录；第二段回填 `tasks.md` / `verify.md` 中的版本号并提交。
- 中文提交信息编码：AI 用 `svn commit -F <UTF-8 文件> --encoding UTF-8`（文件无 BOM）；人工 GBK 控制台用 `--encoding gbk`。损坏模式、修复与实证见 `adoption-contract.md` §4.1。
- 提交后对中文日志做字节级校验：`svn log --xml -r <REV>`，确认无损。
- 整树 move 必须与子路径改动放在同一提交事务（否则 `E200009` 路径不存在错误）；结构调度与纯内容分批提交。
- 混合版本工作副本批量 move 触发 `E155040`：先 `svn status -v` 确认无本地改动，再对目标路径局部 `svn update`，**禁止**整工作副本 update；同类同险可沿用既有授权。
- `svn log --xml` 校验发现日志乱码 → 停止后续提交并报告（客户端不可自行修复，需 SVN 管理员启用 `pre-revprop-change` hook）。

## 12. 校验器规则与通过标准

`validate.mjs` **独立**于 `init`/`adopt` 实现（单独模块校验路径与 Schema）。输出分级 findings（`--report text|json`，默认 json）。

**error**（失败）：

- `--project` 目标目录不存在：仅报一条 `PROJECT_NOT_FOUND`，不展开 `MISSING_REQUIRED` 清单；§3.1 必需结构缺失 `MISSING_REQUIRED`；`project.yaml` 解析/Schema 校验失败（`schemaVersion: 2.0.0` 另报 `SCHEMA_VERSION_V2` 并输出 `migration-guide.md` 升级指引）；§3.3 禁止路径 `FORBIDDEN_PATH`；§3.3 禁止配置 `LEGACY_V1_BLUEPRINT`（v1 Blueprint，红线 4）；红线 1/2/4（`REDLINE_STANDARDS_TREE` / `REDLINE_THICK_AI_RULES` 等）。

**warning**（`--strict` 模式下失败）：

- change 目录命名不合规（type 不在清单 / 格式错误 / 归档目录缺日期前缀）；`changes/` 根散落文件（`CHANGES_STRAY_FILE`；`changes/README.md` 例外）；归档 change 缺 `verify.md`（`ARCHIVE_MISSING_VERIFY`）；`docs/knowledge/**/*.md` 缺独立 `## 变更记录` 标题行或表头/分隔行/至少一行数据（`KNOWLEDGE_NO_CHANGELOG`）；进行中 change 缺 `proposal.md` 或 `tasks.md`；进行中 proposal 未采用 AC 编号（`PROPOSAL_AC_MISSING`）；verify.md 缺少 proposal AC 中任一项的证据（`VERIFY_AC_UNCOVERED`，列出缺失 ID）；verify `## 结论` 为待验证/待补充/不通过（`VERIFY_CONCLUSION_NOT_PASS`）；消费项目 `project.yaml standards.version` 与已安装标准库 `VERSION` 不一致（`STANDARDS_VERSION_DRIFT`）；用户面文档（`CHANGELOG.md` + `docs/**/*.md`，跳过 `docs/superpowers/`、`docs/references/`、`docs/_legacy/`）引用不存在于 `changes/` 的 `.harness/workspace/changes/<change-id>` 路径（`DEAD_CHANGE_PATH`，若可匹配归档则提示归档路径）；用户面文档/配置残留未替换 `{{UPPER_CASE}}` 占位符（`PLACEHOLDER_UNRESOLVED`；扫描根 `AGENTS.md`/`README.md`/`CHANGELOG.md`/`.harness/project.yaml`/`.harness/README.md` 与 `docs/**/*.md`，跳过同上前缀，Layer 0 不扫描 `templates/`）；用户面文档/配置含高置信度凭据，如 PEM 私钥头标记、AWS Access Key、GitHub/Slack token、长 Bearer token（`SENSITIVE_DATA_FOUND`；扫描范围同上，`docs/references/` 不扫描；Layer 0 额外扫描 `contract/`、`templates/`、`.trae/skills/` 且为 error；finding 只报模式名、不回显凭据值）；v1/v2 残留提示 `LEGACY_V1_HARNESS_YAML`（与禁止路径 `FORBIDDEN_PATH` error 并存）、`LEGACY_V2_JSON`（`LEGACY_V1_BLUEPRINT` 已升级为 error，见上）。
- 通用 `AGENTS.md` 规格（§8）：缺必需章节或章节为空 `AGENTS_MISSING_SECTION`；缺项目校验命令 `AGENTS_VALIDATE_CMD_MISSING`；超过 120 行 `AGENTS_TOO_LONG`；相对 markdown 链接死链 `AGENTS_LINK_DEAD`（根与嵌套 `AGENTS.md` 均检查长度/链接，跳过 http/https/mailto/锚点/绝对路径/占位符与代码块）。
- 验证与归档底线（§4.4）：进行中 change（或归档日期前缀 ≥ `20261226` 的 change）的 verify 缺非空 `## 结论` → `VERIFY_CONCLUSION_MISSING`；`## 人工核查` 缺 AC 行或「结论」「证据」列为空 → `VERIFY_EVIDENCE_MISSING`；归档 change（日期前缀 ≥ `20261226`）的 `tasks.md` 残留未勾选任务 → `ARCHIVE_TASKS_UNCHECKED`。
- 用户面文档相对 markdown 死链 `DOC_DEAD_LINK`（扫描 `README.md`、`docs/knowledge/**/*.md`、`docs/rules/**/*.md`；跳过代码块、外链、锚点、绝对路径与占位符；`docs/superpowers/`、`docs/references/`、`docs/_legacy/` 不在范围）。

**Layer 0 自检**（`validate.mjs` 无 `--project`）：

- error：`MISSING_LAYER0`（§2 布局必需路径缺失）、`UNREGISTERED_LAYER0_DIR`（未登记非隐藏顶层目录）、`MISSING_LAYER0_SKILL` / `LAYER0_SKILL_INVALID`（§2.1 登记 skill 缺失或包内无 `SKILL.md`）、`LAYER0_SELF_HOSTING_INVALID`（§2.3 `.harness/` 自举元数据缺 `project.yaml` 标记）、`VERSION_DRIFT`（`VERSION` 与契约版本头、`CHANGELOG.md` 首条或自举 `project.yaml standards.version` 不一致）、`DEAD_CHANGE_PATH` / `PLACEHOLDER_UNRESOLVED`（范围同上，Layer 0 为 error）、`SENSITIVE_DATA_FOUND`（高置信度凭据扫描，额外覆盖 `contract/`、`templates/`、`.trae/skills/`，Layer 0 为 error）；并复用对应消费项目的红线 1/2 检查。

**通过**：`ok = errors.length === 0 && (!strict || warnings.length === 0)`；失败退出码 1。

**text 报告 next 提示**：`next: v2 → v3 upgrade steps — contract/migration-guide.md` 仅在 findings 含 `SCHEMA_VERSION_V2` 时输出；`next: warnings fail under --strict` 仅在无 error 且存在 warning 时输出。

**garden 巡检**（`--garden`，info 级，不影响 `ok` 与退出码）：

- `GARDEN_AC_NOT_ADOPTED`：change 的 proposal 未采用 AC 编号（约定普及度观测）；
- `GARDEN_VERIFY_AC_GAP`：采用 AC 但 verify 未引用（与 `VERIFY_AC_UNCOVERED` 同源的汇总视图）；
- `GARDEN_RETRO_MISSING`：archived change 无 `retro.md`；
- `GARDEN_RETRO_AI_REVIEW_MISSING`：archived change 有 `retro.md` 但缺 `## AI 协作复盘` 小节（AI 卡壳/规则回写观测）。

## 13. 兼容性

- v3 **不**向后兼容 v2 workspace 预期：v2 项目缺 `changes/`/`archive/`/`docs/` 结构 → 差距报告 + `migration-guide.md` 升级路径。  
- v2 → v3 的 `project.yaml` 仅需 bump `schemaVersion`（v3 新增字段均可选）。  
- v1 残留语义沿袭 `adoption-contract.md`。
