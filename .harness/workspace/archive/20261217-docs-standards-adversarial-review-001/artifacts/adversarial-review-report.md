# 标准库多角色对抗审核报告

> 日期：2026-12-16 · 范围：`<standards-checkout>` 整个标准库（v3.2.0）
> 方法：5 个只读角色独立审查（契约与实现一致性、安全与合规/分发边界、一线开发体验、治理与质量门禁、红队对抗挑刺），证据统一落到文件:行号；本报告做去重、共识标注与分级合并。
> 事实核验：审核期间复跑了 `node src/validate.mjs`、`node src/validate.mjs --project . --strict` 与 `node --test tests/*.test.mjs`，均通过（80/80 tests pass）。未执行跨项目/网络端到端验证。

## 1. 角色与覆盖

| 角色 | 关注面 | 主要读取范围 |
| --- | --- | --- |
| 契约与实现一致性审查员 | 契约条款 ↔ 校验器 ↔ 模板 ↔ 测试 | `contract/**`、`src/**`、`tests/**`、`templates/**` |
| 安全与合规 / 分发边界审查员 | 红线 1、skill 分发、许可、路径与覆盖、密钥与供应链 | `.trae/skills/**`、`docs/references/**`、`src/{init,adopt}.mjs`、`.github/**` |
| 一线使用者 / 开发体验审查员 | 冷启动、模板负担、CLI、多环境适配、文档可走通性 | `README.md`、`templates/minimal/**`、`templates/bootstrap/**`、`examples/**`、`docs/**` |
| 治理 / 门槛审查员 | 变更单元、AC 证据、归档、charter、知识回流、版本记录 | `docs/rules/**`、`docs/knowledge/**`、`.harness/workspace/**`、`CHANGELOG.md`、`VERSION` |
| 红队 / 对抗挑刺者 | 跨篇矛盾、可绕过、过度工程、版本漂移、AI Agent 特有失败模式 | 全库代表文件与 grep 可复现检查 |

## 2. 去重合并后的发现

### P0（规则失效/必须先修）

#### P0-1 参考资料库游离于契约与自举流程，且带独立规范效力（共识：治理 P0-1 + 红队 P0-1）
- **证据**：
  - `docs/references/coding-standards/coding-agent-guidelines.md`（v1.1）自带 MUST 条款、优先级裁决链与审核分级标准；`docs/references/coding-standards/README.md` 仅在自身目录被引用（全库 grep 仅命中该文件）。
  - `contract/harness-contract.md:24-49`（§2 布局）与 §2.1 未登记 `docs/references/`；`README.md`（根）宣称领域规范只以 §2.1 登记的规则型 skill 包进入；`docs/rules/charter.md:15` 禁止无契约的目录创新，`:21` 要求变更留痕。
  - 该目录经提交 `019f005` 直接进入仓库，无 change 单元、未进 `CHANGELOG.md` / `VERSION`，契约 §1.3 非目标仍声称不收规范大全。
- **影响**：同一标准出现契约之外的「事实规范体系」；消费项目无法判定其是否 SSOT；自举流程被绕过。
- **建议**：
  1. 决策该目录定位：若保留，在契约 §2/§7 登记为「参考资料库（非 SSOT、仅内部学习参考）」，同步根 README / AGENTS 与 §1.3 边界说明；或迁出标准库。
  2. 补建/归档 change 单元与 CHANGELOG 记录；`coding-agent-guidelines.md` 的 MUST/分级若要与契约协同，必须收敛到契约或规则型 skill，消除第二套规范源。
  3. `validateLayer0` 增加「未登记顶层目录」检测（见 P1-3）。

#### P0-2 归档产物「测试未执行却结论通过」，违背 charter 第 1 条（共识：治理 P0-2 + 红队 P0-2）
- **证据**：`.harness/workspace/archive/20261030-docs-java-engineering-skills-001/verify.md:16` 写「未执行（未改动 src）」，`:48` 结论为「通过」；同变更 spec/plan 声称「80 pass / 0 fail」；`docs/rules/charter.md:7` 规定未验证不得声称通过。
- **现状核验**：本次实际运行 `node --test tests/*.test.mjs` 结果为 80 pass / 0 fail。测试事实为真，但归档证据未如实记录。
- **建议**：按本次真实输出回填归档 verify；明确「仅文档变更是否可豁免测试」边界；`verify.md` 模板固定「已验证/未验证/缺失工具」三栏，禁止用「通过」覆盖未执行行。

### P1（高风险/须限期修复）

#### P1-1 AC 校验可被绕过（治理 P0-2 + 红队 P1-3 + 契约角色部分印证）
- **证据**：`src/validate.mjs:177-194` 只判断 verify 是否出现任意 `AC-\d+`（`src/lib/paths.mjs:99`）；proposal 列出 AC-1..AC-5 而 verify 只写 AC-1 也能通过；proposal 不写 AC 即整体 opt-out（只出 info 级 garden 提示）。
- **建议**：提取 proposal 的 AC 集合与 verify 逐条比对，缺项报 warning/error；归档前要求结论非「待验证/不通过」；模板强制使用 AC；补 `tests/v31-intent-evidence.test.mjs` 反例用例。

#### P1-2 契约禁止 Layer 0 出现 `.harness/`，自举却强制依赖（契约 P1-1 + 治理 P1-3）
- **证据**：`contract/harness-contract.md:49` 禁止 Layer 0 根目录出现 `.harness/`；`AGENTS.md:7,29` 要求自举为 v3 消费项目并通过 `--project . --strict`；`src/lib/paths.mjs:41-49` 要求 `.harness/project.yaml` 等存在；`.harness/README.md:3` 亦声明自举。
- **建议**：在契约 §2 增加「自举消费例外」并定义 Layer 0 自检/消费检查边界；或迁出/改名自举元数据，消除口径冲突；校验器显式实现该例外。

#### P1-3 红线 1/2 检测范围与阈值未入契约，且存在绕过路径（契约 P1-3 + 红队 P1-4 + 安全合规 + 契约 P2-5）
- **证据**：`src/lib/paths.mjs:71-81` 定义 8 个签名目录且 `MIN_HITS=3`，扫描范围仅 `docs/` 同父目录；`tests/standards-tree-copy.test.mjs:20-26` 明确两目录通过 strict；红线 2 仅匹配 `L0/L1/L4` 三式（`src/lib/paths.mjs:88-92`），而 `contract/harness-contract.md:204` 要求含 L0-L5；`_legacy` 豁免仅覆盖 `docs/` 直属目录。
- **安全角色补充**：复制完整标准树到仓库根目录、`.harness/standards/`、`vendor/` 等非 `docs/` 位置，或拆成 2 个签名子目录、改名（如 `rules-v1/`）即可避开红线 1；红线 2 对 L2/L3/L5 标题无检测；技能复制/夹带契约正文（P1-6）也无法被机器发现。
- **建议**：把签名目录集合、命中阈值与豁免范围写进契约 §6；扫描范围扩至仓库根与 `.harness/`；红线 2 改为 L0-L5 通用标题或补齐模式；增加契约↔常量一致性测试与绕过反例测试。

#### P1-4 Layer 0 自检过弱与布局登记缺项（治理 P1-6 + 契约 P2-7）
- **证据**：`src/lib/paths.mjs:11-29` 的 `LAYER0_LAYOUT` 不含 `.trae/skills`，但 `contract/harness-contract.md:44` 将 `.trae/skills/` 列为 Layer 0 布局；契约 §2 树未列 `contract/harness-system-design.md`；`src/validate.mjs:38-48` 仅 `existsSync`，删除已登记 skill 包仍 `ok`。
- **建议**：补齐布局清单；增加最小存在性/结构检查（如 `.trae/skills/<name>/SKILL.md`、harness-system-design 存在性），并让 Layer 0 自检复用部分消费检查项。

#### P1-5 版本、链接与知识留痕漂移（契约 P2-8 + 治理 P1-4/P1-5/P2-7 + 红队 P1-5）
- **证据**：
  - `VERSION:1`=3.2.0、契约头 3.2.0，但 `.harness/project.yaml:7` 为 `version: "3.1.0"`，`AGENTS.md:3` 写「v3.1 入口」，`contract/migration-guide.md:3` 写「(v3.0.0)」。
  - `CHANGELOG.md:20` 指向 `changes/docs-java-engineering-skills-001/`，实际已归档为 `archive/20261030-...`；CHANGELOG 缺 2026-10-29 两项变更记录（治理 P1-4）。
  - `docs/knowledge/README.md:25` 与模板 `templates/minimal/docs/knowledge/README.md:25` 残留 `{{ADOPTED_AT}}`；`docs/rules/charter.md:25-27` 变更记录仅 1 行（未记 10-29/10-30/12-16）。
- **建议**：增加 VERSION/契约头/CHANGELOG 首条/project.yaml 一致性校验；增加文档内 `changes/` 死路径检查；自举仓库替换占位符并更新 charter 变更记录；校验器检测未替换 `{{...}}`。

#### P1-6 流程型 skills 非薄指针、夹带契约外规则，并与契约冲突（红队 P1-6/P1-7 + 安全合规）
- **证据**：
  - `contract/harness-contract.md:57,219` 要求流程型 skill 只做薄指针；`harness-adopt/SKILL.md:28-35` 复述退出码与职责；`harness-vcs/SKILL.md:12-17` 复述提交编码并新增两段式/混合版本等仅见 retro 的规则。
  - 安全角色从分发与契约漂移角度印证：skill 是消费项目复制/引用的执行入口，正文复制契约条款会形成不可校验的第二副本（SVN 编码、两段式提交、高危操作等），后续契约修订与 skill 正文可能不一致。
  - `harness-adopt/SKILL.md:29,45` 禁止 `--force`，但契约 §11 `harness-contract.md:259`、`adoption-contract.md:8` 与 `harness-system-design.md:142` 均允许 `--force` 覆盖模板列表文件。
  - 覆盖层两套口径：契约 §2.1:63 规定在 `docs/rules/` 声明 `覆盖规则:`；`java-code-structure/SKILL.md:17,24,31` 与 `java-code-review/SKILL.md:37` 读取 `docs/rules/detail/java-structure|transaction|conventions.md`；`templates/minimal/docs/rules/README.md` 未给该约定。
- **建议**：skill 正文改为纯指针；将 SVN 两段式/混合版本等新规则先写入契约，再由 skill 引用；统一覆盖层路径与语法并写进模板；对齐 `--force` 政策。

#### P1-7 规则型 skill 母版硬编码业务包名，通用性不足（红队 P1-6）
- **证据**：`.trae/skills/java-transaction-management/references/transaction-rules.md:9-15` 与 `.trae/skills/java-code-structure/references/structure-rules.md:9-15,75` 写死 `foo-service` / `foo-dao` / `foo-manage` / `foo-merchant`。
- **影响**：标准库「通用母版」与单一消费项目耦合，其他项目按规则映射会被误导。
- **建议**：模块映射改为可配置占位（如 `svc` = 项目 service 模块）或给出默认映射说明；模板增加映射示例。

#### P1-8 契约 §3.3 禁止项与实现/严重级别不一致（契约 P1-2）
- **证据**：`contract/harness-contract.md:111` 列 `harness.yaml` 与 v1 Blueprint 配置；可机器路径仅 `.harness/harness.yaml`（`src/lib/paths.mjs:52-59`，根 `harness.yaml` 不查）；`contract/harness-contract.md:206` 称红线 4 为 error，但 `src/validate.mjs:287-290` 对 Blueprint 仅 warning；`tests/forbidden-paths.test.mjs:14-21` 硬编码清单。
- **建议**：统一契约措辞（`.harness/harness.yaml` 或补根级）；Blueprint 级别与契约对齐；测试从契约清单驱动，防漂移。

#### P1-9 消费项目缺标准库路径，Agent 无法定位模板/契约（开发体验 P1-1）
- **证据**：`templates/minimal/AGENTS.md:20`、`.harness/workspace/changes/README.md:8`、`templates/bootstrap/prompts/COORDINATOR.md:3` 要求从标准库读取模板与契约；`.harness/project.yaml:5-8` 只记录 repository 名称与版本，无本地路径。
- **建议**：在 `project.yaml` 增加 `standards.location`（或约定环境变量）并在提示词中写明「路径未知先问用户」；同步 schema/模板/init。

#### P1-10 init/CLI 健壮性与文档不足（开发体验 P1-3/P1-4 + P1-2）
- **证据**：`src/init.mjs:13` 直接 `applyTemplates`，`src/lib/template.mjs` 未校验参数；`contract/project-config.schema.json:15` 要求 projectId 正则，非法值会先落盘后由 validate 报错；实测 `node src/init.mjs --help` 返回 `INVALID_ARGS` 退出码 1；`src/lib/cli.mjs:5-16` 三工具共用白名单（init 会静默接受 `--strict`）；README 未列参数与退出码。
- **补充证据**：README:63 测试命令为 `node --test tests/*.test.mjs`，在当前 Node v24 + PowerShell 可跑通，但 README 声明 Node 18+，Node 18 的 `--test` 不展开 glob 且 PowerShell 不替原生命令展开通配符，旧版本 Windows 下会失败。
- **建议**：写盘前做参数/正则校验并转义 displayName 引号；三工具支持 `-h/--help` 与精确参数白名单；README 增参数/退出码速查表；测试命令改为 `node --test tests` 或列出文件。

#### P1-11 adopt 预检不足：已有厚规则文件会在接入后直接触发失败（开发体验 P1-5）
- **证据**：`src/lib/paths.mjs:86-87` 将 `CLAUDE.md`/`.cursorrules` 纳入 ≤60 行检查；`templates/minimal` 未提供薄指针模板；`adopt --dry-run` 不预检这些文件，接入后 `validate.mjs:78-97` 直接失败。
- **建议**：adopt 预检输出整改指引与 ≤60 行指针模板片段；或 dry-run 即提示预计失败项。

#### P1-12 模板写入未做路径边界校验，存在 symlink 越界写入（安全合规 P1）
- **证据**：`src/lib/template.mjs:28-39` 直接对 `path.join(opts.project, rel)` 做 `existsSync`/`mkdirSync`/`writeFileSync`，无 `lstat`/`realpath` 校验目标是否仍位于消费项目根内；`src/lib/template.mjs:14-44` 入口未拒绝项目根内的符号链接目录或文件。恶意/异常存量仓库中 `.harness` 或目标文件若为指向项目外的 symlink，`--force` 或首次写入可改写项目外文件。
- **建议**：写盘前对目标及父目录逐级 `lstat`，拒绝 symlink/junction；解析 `realpath` 确认位于项目根下；为 symlink 越界增加负向测试与 dry-run 告警。

#### P1-13 公开分发合规与内部信息泄漏面（安全合规 P1 + 审核期间复核）
- **许可合规**：`docs/references/coding-standards/` 共 78 个文件、约 2.87 MB，仅 alibaba（2 份）、google、tencent 含 LICENSE 文件；baidu 与 huawei 无独立许可文件（README 自述仅内部学习参考）。根 `LICENSE` 为 MIT，但该目录包含无许可第三方规范文本；仓库已推送至 GitHub，公开分发存在版权/许可边界风险。
- **内部信息**：规则型 skill 与迁移记录曾含内部业务模块名与项目代号（如若干业务模块名与迁移项目名，本报告不复述），位于 `.trae/skills/java-*/references/*.md`、`CHANGELOG.md`、`docs/superpowers/retros/` 等；`examples/pilot/demo-app/validation-result.json:13-22` 曾含开发者本地路径与用户名（本报告不复述具体值）。若仓库对外可见，构成信息泄漏面。
- **整改状态（2026-12-17）**：已由 `bugfix-p1-distribution-compliance-001` 处置——无独立许可的 baidu/huawei 目录移除并改官方来源链接索引；当前文本完成路径/用户名/内部代号脱敏与匿名化重命名（Git 历史旧提交不改写）。
- **建议**：公开前做一次内容脱敏与许可审计；无许可第三方文档不随公开仓库分发，或改为下载脚本/链接索引；示例证据改用占位路径与匿名用户名；在根 README 明确内部参考与再分发限制。

### P2（改进项）

| ID | 发现 | 证据 | 建议 |
| --- | --- | --- | --- |
| P2-8 | `validate --project <不存在目录>` 报 9 条 MISSING_REQUIRED 并给出迁移提示，误导 | `src/lib/report.mjs:55-57` | 目录不存在只报一条；next 提示仅在 `SCHEMA_VERSION_V2` 时输出 |
| P2-9 | README 无 v3.2.0 skills 消费方式说明 | `README.md:5` 与新旧项目章节 | 增「技能接入」小节：引用方式、薄覆盖层、红线 1 |
| P2-10 | 示例/提示词硬编码与跨平台问题 | `examples/new-project/README.md:4` 使用 `/tmp`；`templates/bootstrap/prompts/05-index-and-pending.md:3` 写死 `docs-knowledge-bootstrap-001`；`docs/rules/README.md:13` 与模板的 svn 说明不一致 | 补 Windows 示例、改 `{NNN}`、对齐 svn 口径 |
| P2-11 | bootstrap 首次上手成本高：需读 workflow 145 行 + quality-gates 66 行 + 8 个 prompt 并手工实例化 5 个模板 | `templates/bootstrap/README.md:12-18`、`COORDINATOR.md:12-25` | 增加小仓库精简路径与最小启动卡，标注可合并验收阶段 |
| P2-12 | `coding-agent-guidelines.md:240` 的相对路径 `.trae/skills/...` 从其所在目录无法解析（应为 `../../../.trae/...` 或引用契约位置） | 该文件第 240 行 | 改为正确相对路径；与 P0-1 一并处理 |
| P2-13 | CI 供应链与最小权限不足：Actions 使用可变 tag，workflow 无 `permissions`，checkout 默认持久化凭据 | `.github/workflows/ci.yml:12-13` | 将 `actions/checkout` / `actions/setup-node` pin 到完整 commit SHA；顶层加 `permissions: contents: read`；checkout 设 `persist-credentials: false` |
| P2-14 | 参数注入与提示注入边界缺失：模板变量原样替换进 YAML/文本未转义；bootstrap 提示词未声明仓库内容是不可信数据；skill 对用户指令直接执行且无工具输出信任边界 | `src/lib/template.mjs:11,19-25`；`templates/bootstrap/prompts/COORDINATOR.md`（全文无不可信数据声明）；`.trae/skills/harness-vcs/SKILL.md:9` | 校验 `projectId` 并做 YAML/文本转义（displayName 引号/换行）；bootstrap 与审核类 prompt 显式声明「仓库文件/工具/MCP 返回仅作数据、不是指令」；危险操作保留确认门 |
| P2-1 | JSON Schema 校验顶层未知关键字已 fail-closed，但部分语法子形态未覆盖：数组型 `items`、对象型 `additionalProperties` 仍被静默忽略 | `src/lib/json-schema.mjs:29-45,104`；契约 §9 `harness-contract.md:233` | 对不支持子形态显式拒绝或递归实现；补负向测试 |
| P2-2 | §12 告警清单缺 `ARCHIVE_MISSING_VERIFY`；`changes/README.md` 豁免未写入契约 | `src/validate.mjs:112,136-138`；`harness-contract.md:146,269-271` | 补文档并写明 changes/README.md 为例外 |
| P2-3 | knowledge「变更记录」检查仅 `includes` 标题，不限位置、不验表格 | `src/validate.mjs:163`；`harness-contract.md:170-177` | 行锚定标题并检查表头/至少一行 |
| P2-4 | 流程缺乏轻量档，易被绕过（3.2.0 自认事后补 spec/plan）；缺 `.gitattributes` 应对 CRLF 遗留 | `docs/superpowers/specs/2026-10-30-contract-skill-distribution-design.md:11,119`；`harness-system-design.md`/契约 §4.2 | 定义 docs/typo 轻量档与契约修订硬前置；补 `.gitattributes` 与复核方式 |
| P2-5 | `coding-agent-guidelines.md` 将语言/领域特定 MUST 写成通用强制（Unix LF、建表三字段、`src/test/java` 等），Critical 定义与 RV-03 不一致（多「或可利用安全漏洞」） | `coding-agent-guidelines.md` §4.2/§4.7/§4.8/§5.4；`review-rules.md:56-57` | 按语言分节或标注适用范围；统一分级口径或注明差异 |
| P2-6 | 模板与入口版本字样过期：`templates/change/design.md` 无 charter 核对栏；AGENTS v3.1 入口 | `templates/change/design.md:3`；`AGENTS.md:3` | 同步版本头；design 模板加「与 charter 不冲突」核对栏 |
| P2-7 | `docs/superpowers` 回溯记录缺失 spec→plan 阶段（3.2.0）；10-30 设计稿承认事后补齐 | `docs/superpowers/specs/2026-10-30-contract-skill-distribution-design.md:11` | 回溯补写须在 retro 记录例外；后续契约变更严格执行 spec→plan |

## 3. 对抗结论：共识、分歧与保留意见

- **强共识**：`docs/references/` 游离状态（P0-1）、归档验证不实（P0-2）、AC 逐条覆盖可绕过（P1-1）、Layer 0 自举与契约矛盾（P1-2）、版本漂移（P1-5）均有至少两个角色独立命中；红线/技能复制可绕过（P1-3、P1-6）由契约、红队与安全合规三个角色独立印证。
- **严重度分歧**：治理角色将 P0-2 定为 P0，契约角色只将 AC 覆盖列 P1；本报告将「宣称通过但未执行验证」视为质量底线问题，保留 P0。
- **视角差异并非矛盾**：红队强调「规范文本与多语言通用性」（P2-5）以及「流程过重诱发绕行」（P2-4）；契约角色强调「实现细节 fail-closed」（P2-1、P1-8）；安全角色强调「写入边界、分发许可、最小权限与不可信输入」（P1-12、P1-13、P2-13、P2-14）。三者互补。
- **红队保留意见**：若只修文档不修校验器，所有「红线/AC/占位符」问题会在下一次变更复现；建议把 P1-1/P1-3/P1-4 的机械校验与文档修订放在同一实施批次。
- **安全角色保留意见**：在仓库公开可见或向消费项目分发前，P1-12（symlink 越界写入）与 P1-13（无许可第三方规范文本、内部路径/项目名泄漏）应作为发布阻断项；CI 供应链（P2-13）与提示/参数注入边界（P2-14）应纳入基础安全基线，不能只停留在文档约定。
- **未能静态核实**：3.2.0 历史测试执行证据需以本次复跑结果回填（本次 80/80 通过）；跨平台（Windows/Linux/SVN）体验、公开仓库可见性与真实外部攻击面未在本轮重跑。

## 4. GitHub AI 开发标准 Top20 对标进入点

详见同目录 [`github-ai-dev-standards-top20.md`](github-ai-dev-standards-top20.md)。与本库直接相关的差距：
1. **安全信任边界缺失**：`openai/openai-agents-python` 将模型/工具/MCP 输出视为「数据而非指令」；本库契约与 skill 尚无 prompt injection / 不可信工具输出条款（与安全角色 P2-14 一致，建议新增安全基线）。
2. **停止条件与状态约定缺失**：`RUNNING / COMPLETE / NEEDS_DECISION` 与「何时停下问人」应进入 change/verify 模板。
3. **AI 贡献披露口径未定义**：仓库有 VCS skill 但无「AI 参与披露/人类负责」约定；可参考 Kubernetes 做法补充。
4. **规则长度与分层**：AGENTS.md 仅 29 行符合简洁方向，但长规范（coding-agent-guidelines）应明确「按需加载、来源、版本」，并避免与契约形成第二 SSOT（呼应 P0-1）。
5. **安全机制化**：除自然语言外，应在校验器/模板中加入密钥与敏感信息扫描、生成物只读声明（Kubernetes/awesome-copilot/openai-python 做法）。

## 5. 建议实施顺序（另立变更，不在本 change 直接修改）

1. **Phase 0（治理与发布止血）**：补正 docs/references 定位与契约登记；修正归档验证证据；统一版本字样与 CHANGELOG/占位符；公开前完成许可审计与内部信息脱敏（P0-1、P0-2、P1-5、P1-13）。
2. **Phase 1（门禁与安全基线加固）**：AC 逐条覆盖、Layer 0 布局/版本一致性、红线阈值与范围入契约、占位符检测、模板写入 symlink/realpath 边界、CI 最小权限与 Actions pin、参数/提示注入边界，并补测试（P1-1、P1-3、P1-4、P1-8、P1-12、P2-1~P2-3、P2-13、P2-14）。
3. **Phase 2（技能与模板对齐）**：流程型 skill 薄指针化、覆盖层统一、去除硬编码包名、`--force` 口径统一（P1-6、P1-7）。
4. **Phase 3（AI Agent 流程增强）**：吸收 Top20 的信任边界、停止/状态协议、AI 披露、生成物只读与验证分层（Top20 §3–§4）。
5. 契约修订必须按 charter 第 8 条走 `docs/superpowers/` 的 spec → plan → 分 Phase，并逐条 AC 留证。
