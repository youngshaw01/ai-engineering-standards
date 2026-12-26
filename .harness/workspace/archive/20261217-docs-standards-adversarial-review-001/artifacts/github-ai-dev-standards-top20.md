# GitHub AI 开发标准 Top 20 学习提取

> 采集日期：2026-12-16。方法：用 GitHub API 核验 20 个来源的存在性、默认分支与星数；读取其中代表性仓库的根 `AGENTS.md` / `README.md` 章节；结合公开研究（GitHub Blog 对 2,500+ 仓库 `agents.md` 的分析、arXiv 对 22,854 个仓库 `AGENTS.md`/`CLAUDE.md` 的普查）交叉印证。星数为 API 查询近似值（四舍五入），Top 排序为「影响力 + 对 AI 开发规范的可借鉴度」，非纯星数排名。

## 1. 选型标准与分类

- **标准/格式层**：跨厂商通用指令文件、Skill/Agent 开放格式与官方工具约定。
- **工程方法论层**：把开发纪律沉淀为可组合 skills 或 SDD 流程的开源项目。
- **标杆仓库层**：在真实大规模仓库中维护根 `AGENTS.md`、可直接对照条款质量的样本。
- 选入要求：公开可访问、维护活跃（或标准类长期有效）、内容直接约束 AI coding agent 的开发/审核行为。

## 2. Top 20 清单

| # | 来源 | 类别 | 星数(约) | 核验到的关键内容 |
| --- | --- | --- | --- | --- |
| 1 | [mattpocock/skills](https://github.com/mattpocock/skills) | 工程 skills 集合 | 34.9 万 | 「真实工程而非 vibe coding」；技能小而可组合、可改造；grill 系列在动手前追问需求，TDD/诊断/评审配套 |
| 2 | [obra/superpowers](https://github.com/obra/superpowers) | 工程方法论框架 | 33.9 万 | 先澄清需求 → 分块确认规格 → 写实施计划（含 TDD/YAGNI/DRY）→ subagent 驱动执行并审查；skills 可自动触发 |
| 3 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 行为约束 skill | 24.1 万 | 四条原则：Think Before Coding（先说明假设、有歧义先问）、Simplicity First、Surgical Changes、Goal-Driven Execution |
| 4 | [anthropics/skills](https://github.com/anthropics/skills) | 官方 Skill 格式与示例 | 20.9 万 | `SKILL.md` 结构、技能触发描述、渐进式加载 references/scripts 的官方范式 |
| 5 | [anthropics/claude-code](https://github.com/anthropics/claude-code) | 工具官方约束 | 15.9 万 | `CLAUDE.md` 项目记忆与权限/安全模式；说明为何项目规则应短、稳定、可执行 |
| 6 | [github/spec-kit](https://github.com/github/spec-kit) | 规格驱动开发 | 15.6 万 | Spec → Plan → Tasks → Implement 的阶段化流程，强调「规格先行、可验证」 |
| 7 | [vercel/next.js](https://github.com/vercel/next.js) | 标杆仓库 AGENTS.md | 14.4 万 | 根 `AGENTS.md` 约 536 行，兼作贡献者手册；说明大仓可渐进扩展，但必须有清晰导航 |
| 8 | [openai/codex](https://github.com/openai/codex) | 工具官方约束 | 13.9 万 | `AGENTS.md` 体系与嵌套就近生效、项目指令加载边界等工具层约定 |
| 9 | [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes) | 标杆仓库 AGENTS.md | 12.8 万 | 约 39 行：沟通偏好（不奉承、直接）、生成文件只读、聚焦改动、测试要求、AI 贡献披露与人类责任、命令前置 |
| 10 | [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | 工具官方约束 | 11.0 万 | `GEMINI.md` 上下文文件与工具权限边界，跨厂商指令文件事实标准的又一实现 |
| 11 | [zed-industries/zed](https://github.com/zed-industries/zed) | 标杆仓库 AGENTS.md | 9.7 万 | 约 190 行：构建/测试命令、crate 结构与规则均给出可执行路径，而非抽象倡议 |
| 12 | [cline/cline](https://github.com/cline/cline) | 工具官方约束 | 7.2 万 | `.clinerules` 项目规则、计划/执行模式与工具审批边界 |
| 13 | [astral-sh/ruff](https://github.com/astral-sh/ruff) | 标杆仓库 AGENTS.md | 5.2 万 | 约 250 行：先读 CONTRIBUTING、命令与测试子集、性能/基准与生成代码约束 |
| 14 | [apache/airflow](https://github.com/apache/airflow) | 标杆仓库 AGENTS.md | 4.8 万 | Always / Ask first / Never 边界；不手改生成物、不做破坏性 Git 操作、工具缺失不搭替代环境 |
| 15 | [github/awesome-copilot](https://github.com/github/awesome-copilot) | 官方社区集合 | 4.2 万 | 分类维护 agents / instructions / skills / hooks / prompts；有自身 `AGENTS.md` 与生成流水线（生成物不手改） |
| 16 | [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | 规则集合 | 4.1 万 | 按技术栈组织的 `.cursorrules` 示例库，体现「场景化小规则」的复用方式 |
| 17 | [openai/openai-python](https://github.com/openai/openai-python) | 标杆仓库 AGENTS.md | 3.2 万 | 约 60 行：SDK 生成物归属、编码 Agent 安全要求（脱敏、依赖审查、CI 最小权限、禁止长期令牌、CODEOWNERS 审核）、分层验证命令 |
| 18 | [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | 标杆仓库 AGENTS.md | 3.1 万 | 约 107 行：授权与分支/提交边界、停止条件、状态标签（RUNNING/COMPLETE/NEEDS_DECISION）、代码审核「须给出具体后果」、安全检查清单 |
| 19 | [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | 开放标准 | 2.6 万 | `AGENTS.md` 官方规范：面向 Agent 的项目 README、嵌套文件就近生效、跨工具互操作 |
| 20 | [temporalio/sdk-java](https://github.com/temporalio/sdk-java) | 标杆仓库 AGENTS.md | 约 450 | 不改公共 API 签名、PR 说明 What/Why/兼容性、新功能与缺陷修复必须补测试 |

> 覆盖：开放标准 1、官方工具约束 5、官方/社区集合 4、工程方法论 3、标杆仓库 7；20 个仓库均于 2026-12-16 通过 GitHub API 核验可达。

## 3. 学习提取：可复用实践

1. **单一入口 + 兼容指针**：`AGENTS.md` 已是跨工具事实标准（arXiv 普查：26.3% 活跃仓库采用、最受关注仓库 59.6%；同时存在 `CLAUDE.md` 时通常指向 `AGENTS.md`）。项目规则不要维护两套正文，用软链/薄指针收敛。
2. **短、具体、可验证**：GitHub Blog 与多份实践建议根指令文件控制在 40–150 行；每行都应是 Agent 不写就会做错的事。现有本库根 `AGENTS.md`（29 行）方向正确，但参考资料与详细规则需分层承载、避免把长文塞回根文件。
3. **命令前置**：把构建、测试、lint、验证命令放在最前并带参数示例（Kubernetes、openai-python、betterclaw 模板一致）；没有命令的规范很难被执行。
4. **三级边界 Always / Ask first / Never**：GitHub Blog 对 2,500+ 仓库分析的结论；`apache/airflow` 同构。本库 `coding-agent-guidelines.md` 2.1 已具备，建议在消费项目模板中也给出最小骨架。
5. **明确授权、停止条件与完成状态**：`openai/openai-agents-python` 要求只在授权范围提交、明确何时停下问人，并使用 `RUNNING / COMPLETE / NEEDS_DECISION` 标签；`temporalio/sdk-java` 要求 PR 写明 What/Why/Breaking changes。直接补强本库「未验证不得声称通过」与「信息不足先提问」。
6. **安全信任边界（本库当前最明显缺口）**：`openai/openai-agents-python` 明确把模型/工具/MCP 返回视为**数据而非指令**，要求追踪攻击者输入穿过信任边界；`openai/openai-python` 要求日志/示例脱敏、依赖审查、CI 最小权限、禁止长期令牌并走 CODEOWNERS。这应上升为 AI Agent 标准条款，而非只放在编码规范。
7. **生成物归属与只读声明**：Kubernetes 标出生成文件只读并指向生成器命令；`awesome-copilot`、`openai-python` 均有生成流水线；本库校验器/站点类内容应显式声明「不手改生成物」并在变更检查中覆盖。
8. **验证分层与证据不可替代**：`openai-python` 将 policy check / 类型检查 / 单测 / 集成测试分层，并强调「策略检查证明一致性，不证明决策正确」；与本库 AC→verify→garden 的设计同向，建议在 verify 模板中要求「实际命令 + 输出摘要 + 未执行项」。
9. **审核意见必须落到具体后果**：`openai-agents-python` 要求每条 review 意见给出可实现触发条件与具体后果，不为推测性问题提意见；`kubernetes` 要求错误信息可操作。可直接约束本库 code-review 输出质量，降低误报。
10. **AI 贡献披露与人类责任**：Kubernetes 要求 PR 披露 AI 辅助并明确「人类作者对结果负责」；arXiv 普查发现 commit 规则多禁止 AI 署名、PR 规则多要求披露，口径不统一。建议本库明确默认口径（提交信息不写 AI 署名；对外交付/PR 披露 AI 参与，人类负责）。
11. **最小改动与反过度设计**：Karpathy 四原则（先思后写、简单优先、外科手术式改动、目标驱动验证）与 `superpowers` 的 TDD/YAGNI/DRY、`sdk-java` 的公共 API 兼容约束一致；可作为本库「最小改动、保持兼容」的跨来源背书。
12. **小步任务与子代理并行**：`superpowers` 的计划后 subagent 执行、`mattpocock/skills` 的 grill 追问，说明「先澄清规格、再拆分小步、可并行处并行」有效；但需配套审阅与验收，避免只是并行产出更多未验证代码。
13. **规则要解释「为什么」并持续演化**：arXiv 普查显示 74% 指令不给理由、约四分之三规则在创建后被编辑；GitHub Blog 与 Codex 实践建议「重复犯错后复盘并更新规则」。本库已有复盘沉淀条款，建议补充「生命周期与失效复核」。
14. **安全靠机制而非纯文本**：公开实践反复指出自然语言约束不足，需权限、hooks、CI、脚本扫描（密钥/内网地址/敏感信息）兜底；本库 `validate` + AC 门禁符合此方向，可增加对模板/技能文本的敏感信息扫描。
15. **集合型资产需要内容治理**：`awesome-copilot` 用结构化目录 + 生成流水线 + 自身 `AGENTS.md` 维护数千条内容；本库 `docs/references/coding-standards/` 作为资料库同样需要来源、许可、采集日期与索引治理，并纳入契约登记，避免游离在 SSOT 之外。

## 4. 与本库的映射（差距 → 建议）

| 差距/观察 | 来源证据 | 建议落点 |
| --- | --- | --- |
| `docs/references/` 未在主契约布局/职责中登记，README 又声称领域规范只以规则型 skill 进入 | 本库 Grep：仅 `docs/references/coding-standards/README.md` 出现该路径 | 修订契约 §2/§7 与根 README 登记「参考资料库（非 SSOT）」，或迁移位置；走 spec→plan |
| 缺少对模型/工具/MCP 输出作为数据、prompt injection 防线的明确条款 | `openai-agents-python` 安全清单；公开分析多次提及 | 补入契约安全基线或 `coding-agent-guidelines.md` 安全条款 |
| 缺少停止条件与任务状态机（何时停、如何标记） | `openai-agents-python` 状态标签与停止条件 | 在流程类 skill 与 change 模板中增加 `NEEDS_DECISION` / 阻塞说明字段 |
| AI 贡献披露/署名口径未定义 | Kubernetes AI 披露；arXiv 普查口径分歧 | 在项目宪法或 VCS 提交协议中明确默认口径 |
| 长参考文档与根指令文件的分层不足 | GitHub Blog/Anthropic 长度建议；arXiv 74% 无理由 | 根 AGENTS.md 保持薄；长规范按需加载并写清引用来源 |
| 验证证据要求已有，但「未执行项/工具缺失」呈现不统一 | `openai-python` 分层验证；`airflow` 工具缺失处理 | 在 verify 模板固化「已验证/未验证/缺失工具」三段 |

## 5. 参考链接

- [How to write a great agents.md: Lessons from over 2,500 repositories — GitHub Blog](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/)
- [What Open-Source Projects Tell Their Coding Agents: A Census of AGENTS.md and CLAUDE.md (arXiv:2610.31715)](https://arxiv.org/abs/2610.31715)
- [AGENTS.md 官方站点](https://agents.md/)
- [AGENTS.md Best Practices (2026) — BetterClaw](https://www.betterclaw.io/blog/agents-md-best-practices)
- [OpenAI Codex AGENTS.md 文档](https://developers.openai.com/codex/guides/agents-md)
- [Anthropic Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)
