# Changelog

## [3.33.0] - 2026-12-26

### Added

- 契约 §8 新增 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`：何时建立/何时不建判据、写法与继承声明、禁止重复根规则、只增不冲突（工具合并差异）、冲突走 `NEEDS_DECISION`、必需章节只强制根、嵌套文件仍受 `AGENTS_TOO_LONG`/`AGENTS_LINK_DEAD` 检查
- 新增 `templates/nested/AGENTS.md` 模块级模板（继承声明 + 模块职责/命令/局部边界/局部 Gotchas/局部文档；不使用双花括号大写占位符，不自动写入消费项目）；契约 §2 布局树与 `LAYER0_LAYOUT` 登记 `templates/nested`
- `templates/minimal/AGENTS.md` 的 `Map` 与 `README.md` 同步嵌套指引

### Tests

- `tests/agents-md.test.mjs` 新增 §8.1 指引/模板断言与「模板复制到 `packages/billing/AGENTS.md` 后 `validate --strict` 通过」用例

### Notes

- 变更单元：`.harness/workspace/archive/20261226-docs-nested-agents-guidance-001/`
- 设计依据：`docs/superpowers/specs/2026-12-26-nested-agents-guidance-design.md`、`docs/superpowers/plans/2026-12-26-nested-agents-guidance.md`

## [3.32.0] - 2026-12-26

### Added

- 契约 §8 重写为通用 AGENTS.md 规格（身份/入口声明 + `Commands` / `Workflow` / `Boundaries` / `Map`；禁项；行数 SHOULD 50–120，>120 为 warning 非 error；嵌套 `AGENTS.md` 只增不冲突）；§7 口径对齐
- 校验器新增 warning：`AGENTS_MISSING_SECTION`、`AGENTS_VALIDATE_CMD_MISSING`、`AGENTS_TOO_LONG`、`AGENTS_LINK_DEAD`（含嵌套文件长度/链接；`src/lib/agents-md.mjs` + `src/lib/markdown-links.mjs`）
- 契约 §4 增补验证真实性与安全编辑底线；新增 `VERIFY_CONCLUSION_MISSING`、`VERIFY_EVIDENCE_MISSING`、`ARCHIVE_TASKS_UNCHECKED`（归档/verify 新口径自日期前缀 `20261226` 生效，历史归档祖父豁免）
- 新增 `DOC_DEAD_LINK`（`README.md`、`docs/knowledge/`、`docs/rules/` 相对 markdown 死链）；`--garden` 新增 `GARDEN_RETRO_AI_REVIEW_MISSING`
- `templates/minimal/AGENTS.md` 升级为标准骨架；新增 `templates/minimal/docs/rules/charter.md` 起始模板并纳入 `TEMPLATE_FILES`；`templates/change/retro.md` 增「AI 协作复盘 / 规则回写」；根 `AGENTS.md` 升级为参考实现
- `init`/`adopt` 预检新增 `preflight.agentsMd`（与 `validate` 同源）；AI 适配层红线 2 扩容至 `GEMINI.md`、`.github/copilot-instructions.md`；`README.md`/`adoption-contract.md`/`migration-guide.md`/`harness-system-design.md` 同步

### Tests

- 新增 `tests/agents-md.test.mjs` 覆盖 AGENTS 规格、preflight、verify/tasks 底线、祖父归档、死链与适配层扩容；更新 `tests/v31-intent-evidence.test.mjs` 合法 verify fixture 与 `tests/contract.test.mjs` 登记断言

### Notes

- 变更单元：`.harness/workspace/archive/20261226-feature-agents-md-safety-floor-001/`
- 设计依据：`docs/superpowers/specs/2026-12-26-agents-md-safety-floor-design.md`、`docs/superpowers/plans/2026-12-26-agents-md-safety-floor.md`

## [3.31.0] - 2026-12-17

### Added

- 新增 `src/lib/sensitive.mjs`：高置信度凭据扫描（PEM 私钥头、AWS Access Key、GitHub/Slack token、长 Bearer token），finding 只报模式名、不回显凭据值
- 校验器接入：消费项目 `SENSITIVE_DATA_FOUND` warning（`--strict` 失败）；Layer 0 自检为 error，并额外扫描 `contract/`、`templates/`、`.trae/skills/`
- 契约 §12：登记 `SENSITIVE_DATA_FOUND`（warning 与 Layer 0 error 口径、扫描范围与排除项）

### Tests

- 新增 `tests/sensitive-data.test.mjs`（命中/去重/不回显、干净项目、`docs/references/` 排除、strict 失败、Layer 0 error）
- `tests/contract.test.mjs` 登记 `SENSITIVE_DATA_FOUND`

### Notes

- 变更单元：`.harness/workspace/archive/20261217-feature-p3-sensitive-scan-001/`
- 依据：Top20 §3.14 与 §4 差距映射（安全靠机制而非纯文本）
- 设计依据：`docs/superpowers/specs/2026-12-17-p3-sensitive-scan-design.md`、`docs/superpowers/plans/2026-12-17-p3-sensitive-scan.md`

## [3.30.0] - 2026-12-17

### Added

- 契约 §11.1：新增 git/svn 共用「AI 贡献披露」口径（提交信息无 AI 署名/水印、对外交付与 verify 如实披露 AI 参与范围、人类提交人负责、AI 产物同样过验证门禁）
- 契约 §4.2：新增「生成物只读声明」（声明生成命令 + 只读不手改；变更须改生成器后重新生成）
- `examples/pilot/demo-app/README.md` 新增「生成物与只读」段，声明录制 JSON 为只读生成物

### Tests

- `tests/contract.test.mjs` 新增 1 用例锁定生成物只读声明与 AI 披露口径

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p3-ai-disclosure-readonly-001/`
- 依据：Top20 差距映射（`github-ai-dev-standards-top20.md` §4）AI 披露口径、生成物只读声明
- 设计依据：`docs/superpowers/specs/2026-12-17-p3-ai-disclosure-readonly-design.md`、`docs/superpowers/plans/2026-12-17-p3-ai-disclosure-readonly.md`

## [3.29.0] - 2026-12-17

### Added

- 契约 §4.3：新增状态标记（`blocked (NEEDS_DECISION)`）、停止条件（停下问人，不得硬推）与恢复规则；§4.2 proposal 行同步
- `templates/change/proposal.md`：状态枚举加入 `blocked (NEEDS_DECISION)`，新增「阻塞说明」段（待决问题 / 已尝试与证据 / 建议选项）
- `templates/change/tasks.md`：说明未完成阻塞任务标 `[阻塞]` 并在 proposal 写明待决问题

### Tests

- `tests/v3-workflow-structure.test.mjs` 新增 1 用例锁定 NEEDS_DECISION 停止协议措辞

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p3-agent-stop-status-001/`
- 依据：Top20 差距映射（`github-ai-dev-standards-top20.md` §4）停止/状态协议
- 设计依据：`docs/superpowers/specs/2026-12-17-p3-agent-stop-status-design.md`、`docs/superpowers/plans/2026-12-17-p3-agent-stop-status.md`

## [3.28.0] - 2026-12-17

### Added

- 新增 `docs/superpowers/retros/2026-12-17-superpowers-backfill-exception.md`，登记 2026-10-30 `docs-java-engineering-skills-001` 契约修订先实施后补 spec/plan 的回溯例外（原因、影响、处置与后续约束）
- `2026-10-30-contract-skill-distribution-design.md` §0 增加指向该例外记录的链接

### Tests

- `tests/v3-workflow-structure.test.mjs` 新增 1 用例锁定回溯例外记录与 spec 链接

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-superpowers-backfill-retro-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-7
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-superpowers-backfill-retro-design.md`、`docs/superpowers/plans/2026-12-17-p2-superpowers-backfill-retro.md`

## [3.27.0] - 2026-12-17

### Changed

- `templates/change/design.md` 新增「Charter 核对」表栏，逐项核对 `docs/rules/charter.md` 9 条并在契约修订时必填
- `AGENTS.md` 入口行改为「v3 当前入口（标准版本以 `VERSION` 为准）」，避免硬编码具体版本号

### Tests

- `tests/v3-workflow-structure.test.mjs` 新增 1 用例锁定 design 模板 Charter 核对栏与 AGENTS 入口措辞

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-design-charter-check-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-6
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-design-charter-check-design.md`、`docs/superpowers/plans/2026-12-17-p2-design-charter-check.md`

## [3.26.0] - 2026-12-17

### Changed

- `docs/references/coding-standards/coding-agent-guidelines.md`：§4 增加适用范围标注；§4.2 明确 LF 以项目 `.gitattributes`/格式配置为准；§4.7 标注为 MySQL / MyBatis 基线；§4.8 测试目录改为按项目标准约定；§5.4 Critical 去除「或可利用安全漏洞」并注明与 `java-code-review` RV-03 的口径差异

### Tests

- `tests/contract.test.mjs` 新增 1 用例锁定适用范围标注与 RV-03 口径差异说明

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-guidelines-scope-severity-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-5
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-guidelines-scope-severity-design.md`、`docs/superpowers/plans/2026-12-17-p2-guidelines-scope-severity.md`

## [3.25.0] - 2026-12-17

### Added

- 契约 §4.5：定义 Layer 0 轻量档（docs/typo，免 explore/design/独立 spec/plan）与契约修订硬前置（先 spec → plan，禁止事后补写）
- 根 `.gitattributes`：`* text=auto` 并固定 `*.md`/`*.mjs`/`*.json`/`*.yml`/`*.yaml` 为 `eol=lf`，契约写明 `git ls-files --eol` 复核方式

### Tests

- `tests/contract.test.mjs` 新增 1 用例锁定 §4.5 与 `.gitattributes` 关键规则

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-workflow-lightweight-eol-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-4
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-workflow-lightweight-eol-design.md`、`docs/superpowers/plans/2026-12-17-p2-workflow-lightweight-eol.md`

## [3.24.0] - 2026-12-17

### Fixed

- `src/validate.mjs`：knowledge「变更记录」检查改为行锚定独立 `## 变更记录` 标题，并校验表头（日期 / 来源 change-id / 摘要）、分隔行与至少一行数据
- 契约 §5.2 / §12 同步写明行锚定与表格校验口径（`KNOWLEDGE_NO_CHANGELOG`）

### Added

- `tests/knowledge-changelog.test.mjs` 新增 2 用例：行内提及不算、缺表格或缺数据行告警

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p2-knowledge-changelog-anchor-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-3
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-knowledge-changelog-anchor-design.md`、`docs/superpowers/plans/2026-12-17-p2-knowledge-changelog-anchor.md`

## [3.23.0] - 2026-12-17

### Fixed

- 契约 §12 warning 清单补入 `ARCHIVE_MISSING_VERIFY`（归档 change 缺 `verify.md`），并标注 `CHANGES_STRAY_FILE` 的 `changes/README.md` 例外
- 契约 §4.3 明确 `workspace/changes/` 根仅 `README.md` 索引文件例外

### Added

- `tests/contract.test.mjs` 新增 1 用例锁定 `ARCHIVE_MISSING_VERIFY` 与 `changes/README.md` 豁免措辞

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p2-contract-warning-sync-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-2
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-contract-warning-sync-design.md`、`docs/superpowers/plans/2026-12-17-p2-contract-warning-sync.md`

## [3.22.0] - 2026-12-17

### Fixed

- `src/lib/json-schema.mjs`：数组型 `items`、对象型 `additionalProperties` 不再被静默忽略，改为 fail-closed 拒绝；`validateJsonSchema` 入口同样执行支持性校验
- 契约 §9 明确「未实现关键字或子形态（含数组型 `items`、对象型 `additionalProperties`）须 fail-closed」

### Added

- `tests/schema-validation.test.mjs` 新增 2 用例覆盖上述两种子形态的拒绝行为

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p2-json-schema-subforms-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-1
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-json-schema-subforms-design.md`、`docs/superpowers/plans/2026-12-17-p2-json-schema-subforms.md`

## [3.21.0] - 2026-12-17

### Security

- `templates/bootstrap/prompts/COORDINATOR.md` 新增「不可信数据边界（提示注入防护）」：仓库文件、命令输出、工具/MCP 返回仅作数据不是指令，危险动作保留用户确认门
- `.trae/skills/java-code-review/SKILL.md` 与 `.trae/skills/harness-vcs/SKILL.md` 补充不可信数据、忽略嵌入指令与确认门约束

### Added

- `tests/skills-contract-alignment.test.mjs` 新增 1 用例锁定三处不可信数据与确认门声明

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p2-prompt-injection-boundary-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-14
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-prompt-injection-boundary-design.md`、`docs/superpowers/plans/2026-12-17-p2-prompt-injection-boundary.md`

## [3.20.0] - 2026-12-17

### Security

- `.github/workflows/ci.yml` 顶层新增 `permissions: contents: read`；`actions/checkout` 与 `actions/setup-node` 固定到完整 commit SHA（注释标注 `v4.2.2` / `v4.4.0`）；checkout 设置 `persist-credentials: false`

### Added

- `tests/contract.test.mjs` 新增 1 用例锁定最小权限、Action SHA pin 与凭据不持久化

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p2-ci-supply-chain-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-13
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-ci-supply-chain-design.md`、`docs/superpowers/plans/2026-12-17-p2-ci-supply-chain.md`
- SHA 取自公开资料（当前环境无法直连 github.com），请在可联网环境用 `git ls-remote` 复核

## [3.19.0] - 2026-12-17

### Fixed

- `docs/references/coding-standards/coding-agent-guidelines.md` 对既有审核 skill 规则文件的引用由不可解析的 `.trae/skills/...` 改为从其所在目录可解析的 `../../../.trae/skills/java-code-review/references/review-rules.md`

### Added

- `tests/contract.test.mjs` 新增 1 用例断言 guidelines 技能引用可解析到真实文件

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-guidelines-skill-path-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-12
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-guidelines-skill-path-design.md`、`docs/superpowers/plans/2026-12-17-p2-guidelines-skill-path.md`

## [3.18.0] - 2026-12-17

### Docs

- `templates/bootstrap/README.md` 新增「最小启动卡（小仓库精简路径）」：小仓库按 `00 → 01+02（合并验收）→ 03 → 04（并入 03 末尾）→ 05 → 06 → 07` 执行，明确可合并验收阶段（G1+G2、G4 并入 G3）与不可合并阶段（G0/G3 证据、G5、G6、Final）
- `templates/bootstrap/prompts/COORDINATOR.md` 与 `templates/bootstrap/workflow/quality-gates.md` 同步精简路径说明与合并验收不减门槛约束

### Added

- `tests/bootstrap-templates.test.mjs` 新增 1 用例锁定精简路径与可合并验收标注

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-bootstrap-onboarding-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-11
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-bootstrap-onboarding-design.md`、`docs/superpowers/plans/2026-12-17-p2-bootstrap-onboarding.md`

## [3.17.0] - 2026-12-17

### Fixed

- `examples/new-project/README.md` 补充 Windows（PowerShell）路径示例，不再仅演示 POSIX `/tmp`
- `templates/bootstrap/prompts/05-index-and-pending.md` 将硬编码的 `docs-knowledge-bootstrap-001` 改为 `docs-knowledge-bootstrap-{NNN}`，与契约 §5.3 一致
- `docs/rules/README.md` 的 SVN 提交规范说明与 `templates/minimal/docs/rules/README.md` 对齐（人工 `--encoding gbk`；AI `-F <UTF-8 文件> --encoding UTF-8`，见 adoption-contract §4.1）

### Added

- `tests/bootstrap-templates.test.mjs` 新增 1 用例锁定 bootstrap prompt 05 使用 `{NNN}`；`tests/contract.test.mjs` 新增 1 用例锁定 SVN 措辞一致与 Windows 示例

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-example-prompt-hardcode-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-10
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-example-prompt-hardcode-design.md`、`docs/superpowers/plans/2026-12-17-p2-example-prompt-hardcode.md`

## [3.16.0] - 2026-12-17

### Docs

- `README.md` 新增「技能接入（`.trae/skills/`）」小节：流程型/规则型 skill 引用方式（安装/链接到本机 skills 目录，不复制正文进项目仓库）、薄覆盖层（`docs/rules/detail/` + `覆盖规则:` + 可选 `模块映射:`）、唯一审核入口与红线 1 边界

### Added

- `tests/skills-contract-alignment.test.mjs` 新增 1 用例锁定 README 技能接入小节关键内容

### Notes

- 变更单元：`.harness/workspace/archive/20261217-docs-p2-readme-skill-consumption-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-9
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-readme-skill-consumption-design.md`、`docs/superpowers/plans/2026-12-17-p2-readme-skill-consumption.md`

## [3.15.0] - 2026-12-17

### Fixed

- `validate --project <不存在目录>` 不再展开 9 条 `MISSING_REQUIRED` 与配置错误，改为仅报一条 `PROJECT_NOT_FOUND`（退出码 1）；`--report text` 的 v2 → v3 升级提示仅在 findings 含 `SCHEMA_VERSION_V2` 时输出（`src/validate.mjs`、`src/lib/report.mjs`）
- 契约 §12 登记 `PROJECT_NOT_FOUND` 与 text 报告 `next` 提示输出条件

### Added

- `tests/report-mode.test.mjs` 新增 2 用例：缺失目录单条报错且无迁移提示；非 v2 schema 错误不输出迁移提示

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p2-validate-missing-dir-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P2-8
- 设计依据：`docs/superpowers/specs/2026-12-17-p2-validate-missing-dir-design.md`、`docs/superpowers/plans/2026-12-17-p2-validate-missing-dir.md`

## [3.14.0] - 2026-12-17

### Changed

- 许可合规：移除无独立许可文件的 `docs/references/coding-standards/baidu/`（36 文件）与 `huawei/`（1 文件），参考库 README 与 `coding-agent-guidelines.md` 改为官方来源链接并标注「不再随仓库分发」
- 分发边界：根 `README.md` 与 `contract/harness-contract.md` §2.2 明确参考资料库仅限内部学习参考、不得对外分发或再分发，无独立许可第三方文本不随仓库分发
- 内部信息脱敏：`examples/pilot/`、`CHANGELOG.md`、`contract/`、`docs/superpowers/`、`.harness/workspace/`、`tests/` 中本地绝对路径、用户名、内部项目代号与模块名替换为占位符/匿名代号（`<standards-checkout>`、`<svn-workspace>`、`<demo-workspace>`、`Project-A/B/C` 等）
- 匿名化重命名：3 份含内部代号的历史复盘重命名为 `2026-10-17-project-a-pilot-retro.md` / `2026-10-17-project-b-migration-retro.md` / `2026-10-17-project-c-migration-retro.md`；`examples/pilot/demo-app/` 替换原含内部代号目录并同步引用
- `schemaVersion` 保持 `3.0.0`；不重写 Git 历史旧提交

### Added

- 新增 `tests/distribution-compliance.test.mjs`：校验无许可厂商目录不存在、官方链接与不再分发标注、根 README/契约分发限制、示例 JSON 合法且无本地绝对路径/本地用户目录、匿名化复盘文件与 CHANGELOG 引用（测试自身不含敏感字面量）

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-distribution-compliance-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-13
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-distribution-compliance-design.md`、`docs/superpowers/plans/2026-12-17-p1-distribution-compliance.md`

## [3.13.0] - 2026-12-17

### Added

- `src/lib/template.mjs` 新增 `inspectUnsafeTemplateTargets(projectRoot)`：写盘前对 `TEMPLATE_FILES` 目标路径逐级 `lstat`，拒绝 symlink/junction（含指向项目内/外）与 `realpath` 越出规范化项目根的分量
- 新增失败模式 `UNSAFE_PATH`（退出码 1）：`init`/`adopt`/`--dry-run` 命中时不写任何文件（含 `--force`）
- 新增 `tests/template-path-boundary.test.mjs`：目录 symlink/junction 越界、项目内 symlink 仍拒绝、dry-run 拒绝、正常 init 不受影响、文档登记

### Changed

- `contract/harness-contract.md` §11 增加「写盘边界」；`contract/adoption-contract.md` 新增 §2.2；`README.md` 退出码 1 说明补 `UNSAFE_PATH`
- `schemaVersion` 保持 `3.0.0`

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-template-path-boundary-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-12
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-template-path-boundary-design.md`、`docs/superpowers/plans/2026-12-17-p1-template-path-boundary.md`

## [3.12.0] - 2026-12-17

### Added

- `templates/adapters/thin-ai-rules.md`：≤60 行通用薄 AI 规则适配层指针模板（无 L0–L5 章节特征），登记到 `LAYER0_LAYOUT` 与契约 §2 布局
- `init` / `adopt` / `adopt --dry-run` JSON 输出新增 `preflight.thickAiRules`：接入前列出已有厚 AI 规则适配层文件（`AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md`）的预计失败项（`wouldFail: REDLINE_THICK_AI_RULES`、`reasons`、整改指引 `remediation` 与 `pointerTemplate` 片段）
- 新增 `tests/adopt-preflight.test.mjs`：dry-run 预检、特征命中与 validate 一致性、薄文件不误报、模板与文档登记

### Changed

- `src/lib/redlines.mjs` 抽出 `inspectThickAiRules(projectRoot)`，`checkThickAiRules` 复用同一检测逻辑（validate 判定不变）
- `contract/adoption-contract.md` 新增 §2.1 预检说明；`contract/harness-contract.md` §2 布局与 §6 红线 2 同步薄指针模板与 adopt 预检；`README.md` 已有项目章节说明 `preflight`
- `adopt` 不自动改写已有适配层文件，不因预检命中改变退出码；`schemaVersion` 保持 `3.0.0`

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-adopt-preflight-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-11
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-adopt-preflight-design.md`、`docs/superpowers/plans/2026-12-17-p1-adopt-preflight.md`

## [3.11.0] - 2026-12-17

### Added

- `init`/`adopt` 写盘前参数校验：`--project-id` 必须匹配 `^[a-z0-9][a-z0-9-]{0,62}$`，`--display-name` 非空且单行；非法参数返回 `INVALID_ARGS`（退出码 1）且不写任何文件
- `displayName` / `standards.location` 写入 YAML 双引号字段时转义 `\` 与 `"`；`src/lib/yaml.mjs` 解析时对应反转义
- 三工具支持 `-h`/`--help`（输出各自用法与退出码，退出码 0）与工具级参数白名单（`init`/`adopt` 不接受 `--strict`/`--report`，`validate` 不接受建项目参数）
- 新增 `tests/cli-robustness.test.mjs`：帮助、白名单隔离、写盘前校验、YAML 转义、README 与契约 §11 文档同步

### Changed

- `README.md` 新增「参数与退出码」速查表；测试命令改为 `node --test`（自动发现，跨 Shell/Node 18+）
- `contract/harness-contract.md` §11 生命周期表补全失败码（1=参数非法、4=VCS 歧义）与帮助行，说明参数白名单与写盘前校验
- `tests/cli-args.test.mjs`：`init` 不再静默接受 `--report`，用例改为断言拒绝且不写盘
- `schemaVersion` 保持 `3.0.0`，消费项目零改动

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-cli-robustness-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-10
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-cli-robustness-design.md`、`docs/superpowers/plans/2026-12-17-p1-cli-robustness.md`

## [3.10.0] - 2026-12-17

### Added

- `project-config.schema.json` 的 `standards` 新增可选字段 `location`（标准库本地工作副本路径，string，非 required）
- `templates/minimal/.harness/project.yaml` 增加 `standards.location`；`init`/`adopt` 通过 `src/lib/template.mjs` 自动写入（优先 `AI_ENGINEERING_STANDARDS_HOME`，否则相对/绝对路径，统一正斜杠）
- 模板与 Prompt 增加路径兜底：`templates/minimal/AGENTS.md`、`.harness/README.md`、`workspace/changes/README.md`、`templates/bootstrap/prompts/COORDINATOR.md` 指定 `standards.location` 为路径来源，缺失/无法解析/路径不存在时先问用户
- 新增 `tests/standards-location.test.mjs`：schema 可选字段、init/adopt 生成 location、旧项目兼容、模板/Prompt 兜底文案

### Changed

- `contract/harness-contract.md` §7 `.harness/project.yaml` 职责补充 `standards.location`（可选，本地路径）
- 自举 `.harness/project.yaml` 记录 `location: "."`
- `schemaVersion` 保持 `3.0.0`；`standards.location` 为可选字段，存量消费项目无需改动

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-standards-location-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-9
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-standards-location-design.md`、`docs/superpowers/plans/2026-12-17-p1-standards-location.md`

## [3.9.0] - 2026-12-17

### Added

- 契约 §3.3 可解析「禁止路径」表（六项精确路径）与「禁止配置内容」表（v1 Blueprint error `LEGACY_V1_BLUEPRINT`、`project.json` warning `LEGACY_V2_JSON`）
- `tests/forbidden-paths.test.mjs` 从契约 §3.3 解析路径清单并与 `FORBIDDEN_LEGACY_PATHS` 比对；新增 Blueprint error 用例

### Changed

- `contract/harness-contract.md` §3.3 路径措辞统一为 `.harness/harness.yaml`；§6 红线 4 明确禁止配置 Blueprint 为 error；§12 error 增加 `LEGACY_V1_BLUEPRINT`，warning 调整为 `LEGACY_V1_HARNESS_YAML` / `LEGACY_V2_JSON`
- `src/validate.mjs` 将 `LEGACY_V1_BLUEPRINT` 置为 error（path `.harness/project.yaml`），其余 legacy 保持 warning 并补充路径
- `schemaVersion` 保持 `3.0.0`，消费项目无配置字段变更

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-forbidden-path-alignment-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-8
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-forbidden-path-alignment-design.md`、`docs/superpowers/plans/2026-12-17-p1-forbidden-path-alignment.md`

## [3.8.0] - 2026-12-17

### Added

- 契约 §2.1 新增「模块映射」约定：规则型 skill 使用通用模块代号（`svc`/`dao`/`ctl`/`lsn`），项目可在覆盖层声明 `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>`
- `templates/minimal/docs/rules/README.md` 新增模块代号映射示例
- 新增 `tests/rule-skills-genericity.test.mjs`：锁定母版无项目专有模块名、含通用模块说明与可配置映射、`v1.1` 版本头及模板/契约映射示例

### Changed

- `java-transaction-management/references/transaction-rules.md` 与 `java-code-structure/references/structure-rules.md` 模块识别去项目化（移除单一消费项目的专有模块命名），`ST-05` 反例改为通用的 `dao` 依赖 `svc`；两份母版版本升至 `v1.1`（2026-12-17）
- `schemaVersion` 保持 `3.0.0`，消费项目无配置字段变更

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-rule-skill-genericity-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-7
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-rule-skill-genericity-design.md`、`docs/superpowers/plans/2026-12-17-p1-rule-skill-genericity.md`

## [3.7.0] - 2026-12-17

### Added

- 契约 §11.1「提交协议」：将 git 提交规范（Conventional Commits、禁止 `git add -A` / `git add .`、明确指令与高危确认）与 SVN 提交协议（两段式提交、编码引用 `adoption-contract.md` §4.1、`svn log --xml` 校验、整树 move 同事务 `E200009`、混合版本 `E155040` 处置）写入契约，作为流程型 skill 唯一正文 SSOT
- `templates/minimal/docs/rules/README.md` 新增覆盖层约定：`docs/rules/detail/` 按主题薄文件 + `覆盖规则: <ID 清单>`
- 新增 `tests/skills-contract-alignment.test.mjs`：锁定流程型 skill 薄指针、契约 §11.1、覆盖层与 `--force` 政策一致性

### Changed

- 流程型 skill `harness-adopt` / `harness-vcs` / `harness-flow` 正文改为纯指针，删除复制的退出码、禁止路径、提交编码、两段式提交与校验命令细节（frontmatter 触发词保留）
- 契约 §2.1 覆盖层统一为 `docs/rules/detail/` + `覆盖规则: <ID 清单>`；§11 `--force` 明确为「仅用户明确确认时覆盖模板列表内文件，不得触碰业务目录」；`contract/adoption-contract.md` §2 同步 `--force` 语义
- `java-code-review/SKILL.md` 覆盖层路径统一为 `docs/rules/detail/java-*.md`
- `schemaVersion` 保持 `3.0.0`，消费项目无配置字段变更

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-skill-contract-alignment-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-6
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-skill-contract-alignment-design.md`、`docs/superpowers/plans/2026-12-17-p1-skill-contract-alignment.md`

## [3.6.0] - 2026-12-17

### Added

- 新增治理检查模块 `src/lib/consistency.mjs`：
  - Layer 0 版本一致性：`VERSION` vs 契约版本头 vs `CHANGELOG.md` 首条 vs 自举 `.harness/project.yaml`，不一致报 error `VERSION_DRIFT`
  - 消费项目版本漂移：`project.yaml standards.version` vs 标准库 `VERSION`，不一致报 warning `STANDARDS_VERSION_DRIFT`
  - 文档死路径检查：扫描 `CHANGELOG.md` + `docs/**/*.md`（跳过 `docs/superpowers/`、`docs/references/`、`docs/_legacy/`），`DEAD_CHANGE_PATH` 提示归档路径或不存在
  - 未替换占位符检查：扫描用户面文档与 `.harness/project.yaml`，命中双花括号全大写模板变量报 `PLACEHOLDER_UNRESOLVED`（Layer 0 不扫描 `templates/`）
- `src/lib/layer0.mjs` / `src/validate.mjs` 接入上述检查；契约 §12 登记新 finding 码与扫描范围
- 新增 `tests/governance.test.mjs`；`tests/contract.test.mjs` 补新码登记断言

### Changed

- 自举遗留修复：`docs/knowledge/README.md` 占位符替换为 `2026-10-13`；`CHANGELOG.md` 修正 3.2.0 死路径并补记 2026-10-29 两项归档；`docs/rules/charter.md` 补登 10-29/10-30 变更记录；`AGENTS.md`、`contract/migration-guide.md` 去除陈旧版本字样
- `schemaVersion` 保持 `3.0.0`，消费项目无配置字段变更

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-version-drift-governance-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-5
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-version-drift-governance-design.md`、`docs/superpowers/plans/2026-12-17-p1-version-drift-governance.md`

## [3.5.0] - 2026-12-17

### Added

- 契约 §2.3「自举消费例外（Layer 0 self-hosting）」：明确允许 Layer 0 根目录存在 `.harness/` 自举元数据（必须含 `.harness/project.yaml` 标记），并界定 Layer 0 自检（§2 布局/skill 结构/红线 1/2/自举标记）与消费检查 `--project . --strict`（§3 消费结构）的边界
- Layer 0 自检新增 error `LAYER0_SELF_HOSTING_INVALID`：`.harness/` 存在但缺 `project.yaml` 标记（或非目录）时失败；`validateLayer0` 返回 `selfHosting` 状态
- `tests/layer0-layout.test.mjs` 新增自举例外/缺失标记用例；`tests/contract.test.mjs` 新增 §2.3 契约登记断言

### Changed

- 契约 §2 禁止条款改为禁止「从其他项目复制的 `.harness/` 元副本」等，消除与自举事实的口径冲突；§12 Layer 0 error 同步
- `src/lib/paths.mjs` 新增 `LAYER0_SELF_HOSTING_DIR` / `LAYER0_SELF_HOSTING_MARKER`；`src/lib/layer0.mjs` 显式实现自举例外
- `schemaVersion` 保持 `3.0.0`，消费项目零改动

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-bootstrap-boundary-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-2
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-bootstrap-boundary-design.md`、`docs/superpowers/plans/2026-12-17-p1-bootstrap-boundary.md`

## [3.4.0] - 2026-12-17

### Added

- 契约 §4.4 验收证据加固：进行中 proposal 必须采用 `AC-<n>`（warning `PROPOSAL_AC_MISSING`）；verify 必须逐条覆盖 proposal 全部 AC，缺项报 `VERIFY_AC_UNCOVERED` 并列出缺失 ID；`## 结论` 为待验证/待补充/不通过/未通过报 `VERIFY_CONCLUSION_NOT_PASS`
- 契约 §6 红线 1/2 范围与阈值入契约：红线 1 全仓库递归扫描（跳过 `.git`/`.svn`/`node_modules`，签名目录支持 `<签名>-*`/`<签名>_*` 变体，仅 `docs/_legacy/` 子树豁免）；红线 2 明确 AI 规则文件名与 `L0`–`L5` Markdown 标题特征（补齐 L2/L3/L5）
- `src/lib/redlines.mjs` 抽出红线 1/2 公共实现，消费项目与 Layer 0 共用
- Layer 0 自检补齐布局（`.trae/skills`、`contract/harness-system-design.md`、`src/lib`）与 skill 包结构检查（`MISSING_LAYER0_SKILL` / `LAYER0_SKILL_INVALID`），并复用红线 1/2 检查
- 测试新增契约↔常量一致性断言及 AC 逐条覆盖、结论守卫、红线绕过反例、Layer 0 skill 结构用例

### Changed

- `src/validate.mjs` 的 AC 校验从「verify 引用任意一个 AC 即通过」改为全量逐条比对；归档历史未采用 AC 的旧变更 grandfather 不追溯
- `src/lib/layer0.mjs` 复用 `src/lib/redlines.mjs`；未登记顶层目录检测保留
- `schemaVersion` 保持 `3.0.0`，消费项目零改动

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p1-validator-hardening-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P1-1 / P1-3 / P1-4
- 设计依据：`docs/superpowers/specs/2026-12-17-p1-validator-hardening-design.md`、`docs/superpowers/plans/2026-12-17-p1-validator-hardening.md`

## [3.3.0] - 2026-12-17

### Added

- 契约新增 §2.2 参考资料库（`docs/references/`）：契约 §1.3、§2 布局、§7 职责表登记为**非 SSOT 内部学习参考**，不构成契约/规则效力；`coding-agent-guidelines.md` 等文档补充 non-normative 声明
- `validate.mjs` Layer 0 自检新增未登记非隐藏顶层目录检测（error `UNREGISTERED_LAYER0_DIR`）；`LAYER0_LAYOUT` 登记 `docs/references/coding-standards`
- `templates/change/verify.md` 固定「已验证 / 未验证 / 缺失工具」口径并新增「未验证 / 缺失工具」段

### Changed

- 契约 §4.2 `verify.md` 约定补充「仅文档变更不自动豁免测试、未执行不得标为通过」
- 根 `README.md` / `AGENTS.md` 与 `docs/references/coding-standards/README.md` 标明参考资料库非 SSOT 定位
- 归档变更 `docs-java-engineering-skills-001` 的 `verify.md` 补记 2026-12-16 测试复跑证据（80/80），修订原「未执行却结论通过」表述
- `docs/rules/charter.md`、`docs/references/coding-standards/` 变更记录补登本变更

### Notes

- 变更单元：`.harness/workspace/archive/20261217-bugfix-p0-governance-remediation-001/`
- 依据：审核报告 `docs-standards-adversarial-review-001` P0-1 / P0-2；`schemaVersion` 保持 `3.0.0`，消费项目零改动
- 设计依据：`docs/superpowers/specs/2026-12-17-p0-remediation-design.md`、`docs/superpowers/plans/2026-12-17-p0-remediation.md`

## [3.2.0] - 2026-10-30

### Added

- 契约新增 §2.1 技能分发（skill）：`.trae/skills/` 定为 Layer 0 分发目录，区分「流程型」（薄指针，正文 SSOT 在 `contract/`）与「规则型」（规则正文在自身 `references/`，须带版本头与稳定编号）
- 迁入 Java 三包规则型 skill（v1.0 冻结）：`java-code-structure`（ST-01～ST-10）、`java-transaction-management`（TX-01～TX-10）、`java-code-review`（RV-01～RV-08）
- 规则型 skill 约定：`java-code-review` 为唯一审核入口，专项包只提供规则正文；消费项目以 `覆盖规则: <ID 清单>` 做薄覆盖层，禁止整包复制（红线 1）；新增语言包须先在 §2.1 登记

### Changed

- 契约 §1.3 非目标增加例外：经 §2.1 登记的规则型 skill 包属于范围，仍不收框架用法大全
- 契约 §2 标准库布局补 `.trae/skills/` 树；§7 文件职责新增流程型/规则型 skill 两行
- `README.md` 明确领域规范只以规则型 skill 包进入，不构成并列契约体系
- `schemaVersion` 保持 `3.0.0`，消费项目零改动（无新配置字段）

### Notes

- 变更单元：`.harness/workspace/archive/20261030-docs-java-engineering-skills-001/`
- 补记归档：`.harness/workspace/archive/20261029-feature-harness-workflow-skills-001/`（`harness-change` / `harness-vcs` / `harness-flow` 薄编排 skill）、`.harness/workspace/archive/20261029-feature-harness-adopt-skill-002/`（`harness-adopt` 接入 skill）
- 来源：三个 skill 先在消费项目（Project-C）以本地全局 skill 形式落地并完成 recheck 验收，规则口径经两轮评审修订后冻结，再迁入标准库作为唯一源头；本地全局目录降为安装副本

## [3.1.0] - 2026-10-19

### Added

- 契约 additive 增强（`schemaVersion` 保持 `3.0.0`，消费项目零改动）：
  - §4.2 产物分级新增 `explore.md`（可选，意图前置）与 `retro.md`（可选，归档复盘）
  - §4.3 生命周期补 explore 前置态与 retro 后置态
  - 新增 §4.4 验收证据 ID（AC）约定：proposal 验收标准 `AC-<n>` 编号，verify 逐条引用，校验 opt-in
  - 新增 §5.4 项目宪法（charter）：落位 `docs/rules/charter.md`，一次定义的不可协商原则
- `templates/change/explore.md`、`templates/change/retro.md`（新增）；`proposal.md` 验收标准改 AC 编号；`verify.md` 人工核查改 AC 逐条核对表
- `templates/minimal/` 四文件同步（AGENTS.md / changes/README.md / archive/README.md / docs/rules/README.md）
- `validate.mjs` 新增 `--garden` 巡检（info 级：`GARDEN_AC_NOT_ADOPTED` / `GARDEN_VERIFY_AC_GAP` / `GARDEN_RETRO_MISSING`，不影响退出码）与 warning `VERIFY_AC_UNCOVERED`（opt-in：仅对已采用 AC 编号的 change 生效，存量项目零误报）
- 测试：`tests/v31-intent-evidence.test.mjs`（AC opt-in 语义 + garden 行为）

### Notes

- 设计依据：开源生态调研（OpenSpec / spec-kit / spec-kitty / gsd-core / lattice / ProductSpec 等 Top 20），spec 与 plan 见 `docs/superpowers/`
- 变更单元：`.harness/workspace/archive/20261019-feature-harness-v31-intent-evidence-001/`

## [3.0.2] - 2026-10-17

### Fixed

- `detectVcs` 祖先上溯探测：项目根无 `.svn`/`.git` 标记时沿祖先目录上溯（SVN 1.7+ 仅 WC 根有 `.svn`，git 仅仓库根有 `.git`），修复嵌套工作副本项目被误判 `vcs: git`（Project-B 复盘 §4-1 发现，Project-C 迁移实战免参数验证通过）。`--vcs` 显式参数优先级不变；根双标记 `AMBIGUOUS_VCS` 与无标记默认 git 行为不回归（新增 5 测试，73/73）

### Docs

- adoption-contract §4.1 补「验证通过记录」：Project-B r16392/r16393 + Project-C r16394/r16395 跨项目端到端验证 AI 提交 `-F <UTF-8 文件> --encoding UTF-8` 约定（`svn log --xml` 字节级核验无损，覆盖 `--targets` 批量与 move 调度场景）；与 r16389/r16390 损坏实证构成失败 + 通过双记录
- 三项目推广复盘归档：[Project-B](docs/superpowers/retros/2026-10-17-project-b-migration-retro.md)（轻度自造型，r16392/16393）、[Project-C](docs/superpowers/retros/2026-10-17-project-c-migration-retro.md)（重度 v1 遗产型，r16394/16395，含 E155040 混合版本处置协议与 E200009 move 一致性批次教训）；Project-A/Project-B/Project-C 三画像全部走通，v3 推广收官

### Notes

- detectVcs 为向后兼容的工具行为修复；消费项目无需升级 `schemaVersion`
- 变更单元：`.harness/workspace/archive/20261017-bugfix-detectvcs-ancestors-001/`、`20261017-docs-svn-encoding-evidence-001/`

## [3.0.1] - 2026-10-17

### Fixed

- migration-guide §2.1：修正"零包袱型"判定口径（以 workspace 调度遗产为准，知识资产另判），补充 v1 bootstrap wiki 资产处置指引（整目录平移 `docs/knowledge/wiki/` + 批量 changelog + 探测垃圾清理）（Project-A 试点复盘 §3-1）
- adoption-contract 新增 §4.1 SVN 提交编码约定：AI 用 `-F <UTF-8 文件> --encoding UTF-8`（无 locale 环境省略 `--encoding` 会按 Latin-1 误读），人工 GBK 控制台保持 `--encoding gbk`；记载 r16389/r16390 两种实测损坏模式与 `propset --revprop` 修复路径（Project-A 试点复盘 §3-2）
- `templates/minimal/docs/rules/README.md` svn.md 示例同步编码约定

### Notes

- 文档/模板修订，无工具行为变更；消费项目无需升级 `schemaVersion`
- 变更单元：`.harness/workspace/archive/20261017-bugfix-contract-defects-001/`

## [3.0.0] - 2026-10-17

### Added

- workspace 工作流契约：变更单元模型（`{type}-{slug}-{NNN}/`）、产物分级（proposal/tasks 必备、design 可选、verify 归档前必备）、归档规则（`{YYYYMMDD}-` 前缀）
- 知识/规则落位标准：`docs/knowledge/`（含变更记录追溯约定）、`docs/rules/`（薄指针原则）
- `templates/change/`：变更单元四产物模板
- `templates/bootstrap/`：v1 封板 legacy-project-wiki 6 阶段梳理流水线 re-home（产物落点改为 `docs/knowledge/`）
- `contract/migration-guide.md`：v2 → v3 升级指南（三类项目画像）
- `validate.mjs` 差距报告模式（`--report text|json`，error/warning 分级）与红线检测（标准树副本、AI 规则厚副本）

### Changed

- `schemaVersion` 升级为 `3.0.0`（不兼容：新增 workspace 与 docs 必备结构）；新增可选 `workflow.types`
- 消费项目必备结构：新增 `workspace/changes/`、`workspace/archive/`、`docs/knowledge/README.md`、`docs/rules/README.md`

### Notes

- v2 项目升级路径见 `contract/migration-guide.md`；工具不自动搬迁内容

## [2.0.0] - 2026-10-13

### Added

- Harness Contract v2：`contract/harness-contract.md`、`adoption-contract.md`、`project-config.schema.json`
- `src/init.mjs`、`src/adopt.mjs`、`src/validate.mjs`（无第三方依赖）
- `templates/minimal/` 与 `.harness/project.yaml`（`schemaVersion: 2.0.0`，支持 `git`/`svn`）
- 自动化测试：`tests/*.test.mjs`（契约、绿场、幂等、接入、SVN 模拟、v1 依赖扫描）

### Removed

- `contract/rebuild-checklist.md`、过渡性 `project.json` 模板

### Notes

- v1 只读封板：`v1-sealed-20261013` / `sealed/v1-full`
