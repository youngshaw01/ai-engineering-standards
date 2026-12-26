# charter — 项目宪法（不可协商原则）

> 契约 §5.4。一次定义、跨 change 稳定；修改须经人工确认。与 `docs/rules/` 其他规则冲突时以本文件为准。

## 质量底线

1. **未验证不得声称通过**：verify.md 无证据的"完成"一律无效；
2. **不依赖生成器自证**：校验器独立于 init/adopt 实现，结构合规以 validate 为准；
3. **零第三方依赖**：工具链仅用 Node.js 标准库（消费项目侧无运行时依赖）。

## 技术禁区

4. **禁止在项目内复制标准树**（红线 1）：规范引用标准库，不做厚副本；
5. **禁止新增平行 SSOT**：同一事实只有一个权威位置（§7 文件职责表）；
6. **禁止无契约的目录创新**：新结构先改契约，后落模板与校验。

## 协作纪律

7. **保守默认**：工具不删改用户内容；存在即跳过并报告冲突；
8. **契约修改走 spec → plan → 分 Phase 实施**，产物落 `docs/superpowers/`；
9. **每个变更留痕**：change 单元 + 归档 + knowledge 变更记录，链可反查。

## 变更记录

| 日期 | 来源 change-id | 摘要 |
| --- | --- | --- |
| 2026-10-19 | feature-harness-v31-intent-evidence-001 | 初始建立（v3.1 落地，自举示范） |
| 2026-10-29 | feature-harness-workflow-skills-001 | 新增 `harness-change` / `harness-vcs` / `harness-flow` 薄编排 skill（补记归档） |
| 2026-10-29 | feature-harness-adopt-skill-002 | 新增 `harness-adopt` 接入 skill 与 `harness-flow` 前置指向（补记归档） |
| 2026-10-30 | docs-java-engineering-skills-001 | Java 三包规则型 skill 迁入 Layer 0 分发（补记归档） |
| 2026-12-17 | bugfix-p0-governance-remediation-001 | 审核 P0-1/P0-2 整改：参考资料库契约登记、Layer 0 未登记目录检测、verify 证据口径 |
| 2026-12-17 | bugfix-p1-validator-hardening-001 | 审核 P1-1/P1-3/P1-4 整改：AC 逐条覆盖与结论守卫、红线 1/2 范围阈值入契约并补 L0-L5、Layer 0 布局与 skill 结构检查 |
| 2026-12-17 | bugfix-p1-bootstrap-boundary-001 | 审核 P1-2 整改：契约 §2.3 自举消费例外与检查边界、Layer 0 `.harness/` 标记校验（`LAYER0_SELF_HOSTING_INVALID`） |
| 2026-12-17 | bugfix-p1-version-drift-governance-001 | 审核 P1-5 整改：版本一致性/消费版本漂移、文档 `changes/` 死路径与未替换占位符校验、自举遗留清理 |
| 2026-12-17 | bugfix-p1-skill-contract-alignment-001 | 审核 P1-6 整改：流程型 skill 薄指针化、契约 §11.1 提交协议、覆盖层与 `--force` 口径统一 |
| 2026-12-17 | bugfix-p1-rule-skill-genericity-001 | 审核 P1-7 整改：TX/ST 规则母版模块映射去项目化（通用模块代号 + 覆盖层 `模块映射:`）与模板示例 |
| 2026-12-17 | bugfix-p1-forbidden-path-alignment-001 | 审核 P1-8 整改：契约 §3.3 禁止路径表/禁止配置表、v1 Blueprint 校验升级为 error、测试从契约解析防漂移 |
| 2026-12-17 | bugfix-p1-standards-location-001 | 审核 P1-9 整改：project.yaml 新增可选 `standards.location`，init/adopt 自动写入，模板与 Prompt 增加「路径未知先问用户」兜底 |
| 2026-12-17 | bugfix-p1-cli-robustness-001 | 审核 P1-10 整改：写盘前参数校验与 YAML 转义、三工具 `-h/--help` 与参数白名单、README 参数/退出码速查与 `node --test` 测试命令 |
| 2026-12-17 | bugfix-p1-adopt-preflight-001 | 审核 P1-11 整改：adopt/dry-run 输出 `preflight.thickAiRules` 预计失败项与整改指引，新增薄指针模板 `templates/adapters/thin-ai-rules.md` |
| 2026-12-17 | bugfix-p1-template-path-boundary-001 | 审核 P1-12 整改：模板写盘前逐级 `lstat` 拒绝 symlink/junction 与越界 realpath（`UNSAFE_PATH` 退出码 1） |
| 2026-12-17 | bugfix-p1-distribution-compliance-001 | 审核 P1-13 整改：移除无许可 baidu/huawei 规范改官方链接索引、根 README/契约补非再分发边界、当前文本脱敏与匿名化重命名 |
| 2026-12-17 | bugfix-p2-validate-missing-dir-001 | 审核 P2-8 整改：`validate --project` 缺失目录仅报单条 `PROJECT_NOT_FOUND`；迁移提示仅在 `SCHEMA_VERSION_V2` 时输出 |
| 2026-12-17 | docs-p2-readme-skill-consumption-001 | 审核 P2-9 整改：README 补「技能接入」小节（两类 skill 引用方式、薄覆盖层、唯一审核入口、红线 1） |
| 2026-12-17 | docs-p2-example-prompt-hardcode-001 | 审核 P2-10 整改：新项目示例补 PowerShell；bootstrap prompt 05 改 `{NNN}` 占位符；`docs/rules/README.md` SVN 措辞与模板对齐 |
| 2026-12-17 | docs-p2-bootstrap-onboarding-001 | 审核 P2-11 整改：bootstrap 增小仓库最小启动卡与精简路径，标注可合并验收阶段（G1+G2、G4 并入 G3） |
| 2026-12-17 | docs-p2-guidelines-skill-path-001 | 审核 P2-12 整改：`coding-agent-guidelines.md` 审核 skill 引用改为可解析相对路径并加测试锁定 |
| 2026-12-17 | bugfix-p2-ci-supply-chain-001 | 审核 P2-13 整改：CI 顶层最小权限、Actions 固定 commit SHA、checkout 不持久化凭据 |
| 2026-12-17 | bugfix-p2-prompt-injection-boundary-001 | 审核 P2-14 整改：协调提示词与审核/提交 skill 声明不可信数据边界与确认门 |
| 2026-12-17 | bugfix-p2-json-schema-subforms-001 | 审核 P2-1 整改：数组型 `items`、对象型 `additionalProperties` 子形态改为 fail-closed 并补负向测试 |
| 2026-12-17 | bugfix-p2-contract-warning-sync-001 | 审核 P2-2 整改：契约 §12 补 `ARCHIVE_MISSING_VERIFY` 与 `changes/README.md` 豁免措辞 |
| 2026-12-17 | bugfix-p2-knowledge-changelog-anchor-001 | 审核 P2-3 整改：knowledge 变更记录检查行锚定标题并校验表头/分隔行/数据行 |
| 2026-12-17 | docs-p2-workflow-lightweight-eol-001 | 审核 P2-4 整改：契约 §4.5 定义 docs/typo 轻量档与契约修订硬前置；新增根 `.gitattributes` 固定 LF |
| 2026-12-17 | docs-p2-guidelines-scope-severity-001 | 审核 P2-5 整改：参考规范标注语言/技术栈适用范围；Critical 与 RV-03 口径差异注明 |
| 2026-12-17 | docs-p2-design-charter-check-001 | 审核 P2-6 整改：design 模板新增 Charter 核对栏；AGENTS 入口版本以 `VERSION` 为准 |
| 2026-12-17 | docs-p2-superpowers-backfill-retro-001 | 审核 P2-7 整改：新增 retro 登记 10-30 spec/plan 回溯补写例外并在 spec §0 关联 |
| 2026-12-17 | docs-p3-agent-stop-status-001 | Top20 增强：契约 §4.3 与 change 模板新增 NEEDS_DECISION 状态、停止条件与阻塞说明 |
| 2026-12-17 | docs-p3-ai-disclosure-readonly-001 | Top20 增强：契约 §11.1 增 AI 贡献披露口径；§4.2 增生成物只读声明并落示例 README |
| 2026-12-17 | feature-p3-sensitive-scan-001 | Top20 增强：新增高置信度敏感信息/密钥扫描校验（`SENSITIVE_DATA_FOUND`，消费 warning / Layer 0 error），契约 §12 登记 |
| 2026-12-26 | feature-agents-md-safety-floor-001 | 通用 AGENTS.md 规格与安全编辑底线：AGENTS 校验、verify/tasks 底线、文档死链、适配层扩容、charter 起始模板（v3.32.0） |
| 2026-12-26 | docs-nested-agents-guidance-001 | 嵌套 AGENTS.md 模块级指引（契约 §8.1）与模板 `templates/nested/AGENTS.md`（v3.33.0） |
