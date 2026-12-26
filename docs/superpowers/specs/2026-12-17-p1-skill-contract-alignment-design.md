# P1-6 流程型 skill 薄指针化与契约对齐设计

> 日期：2026-12-17 · 变更：`bugfix-p1-skill-contract-alignment-001` · 依据：审核报告 P1-6

## 问题

1. 流程型 skill 非薄指针：`harness-adopt` 复述退出码、禁止路径与校验细节；`harness-vcs` 在正文复制提交编码并在 skill 内新增两段式提交、E200009/E155040 等仅见 retro 的规则；`harness-flow` 复述校验命令与顺序细节。契约 §2.1 要求流程型 skill 只做薄指针，禁止在 skill 内复制契约正文。
2. `--force` 口径冲突：`harness-adopt` 禁止 `--force`，而契约 §11、`adoption-contract.md` §2 与 `harness-system-design.md` §5.1 允许 `--force` 覆盖模板列表内文件。
3. 覆盖层两套口径：契约 §2.1 只写 `docs/rules/` 下声明 `覆盖规则:`，Java 规则型 skill 实际读取 `docs/rules/detail/java-structure.md`、`java-transaction.md`、`java-conventions.md`；`templates/minimal/docs/rules/README.md` 未记录该约定。
4. `java-code-review/SKILL.md` 引用 `java-exception.md` 未带 `docs/rules/detail/` 路径。

## 决策

| 事项 | 结论 |
| --- | --- |
| 流程型 skill | `harness-adopt` / `harness-vcs` / `harness-flow` 正文改为纯指针；仅保留触发条件、何时用/不用、步骤与权威来源路径；frontmatter 触发词保留。`harness-change` 已为薄指针，不改 |
| 提交规则 SSOT | 在 `contract/harness-contract.md` 新增 §11.1「提交协议」：git 分支（Conventional Commits、禁止 `git add -A` / `git add .`、按文件名添加、明确指令与高危确认）与 svn 分支（两段式提交、编码引用 `adoption-contract.md` §4.1、`svn log --xml` 校验、整树 move 同事务 E200009、混合版本 E155040 处置） |
| `--force` 政策 | 统一为：默认跳过并报 `CONFLICT_EXISTS`；仅用户明确确认时可用 `--force` 覆盖模板列表内文件，不得触碰业务目录。写入契约 §11 与 `adoption-contract.md` §2；`harness-adopt` 只引用契约 |
| 覆盖层 | 统一路径为 `docs/rules/detail/`（按主题拆分：`java-structure.md`、`java-transaction.md`、`java-conventions.md`、`java-exception.md` 等），以 `覆盖规则: <ID 清单>` 声明替代的母版规则 ID；未声明继续用母版；禁止复制规则正文（红线 1）。写入契约 §2.1 与 `templates/minimal/docs/rules/README.md` |
| 防漂移测试 | 新增 `tests/skills-contract-alignment.test.mjs`：剥离 frontmatter 后断言流程型 skill 正文不含复制的契约条款/命令/错误码；断言契约 §11.1 含 git/SVN 规则；断言契约与模板含 `docs/rules/detail/` 与 `覆盖规则:`；断言 `--force` 口径不再冲突 |

## 契约与文档修订

- `contract/harness-contract.md`：§2.1 覆盖层路径与语法；§11 保守默认 `--force` 语义；新增 §11.1 提交协议；版本头 `3.7.0`。
- `contract/adoption-contract.md`：§2 补充 `--force` 语义（仅覆盖模板列表内文件且需用户明确确认，不触碰业务目录）。
- `templates/minimal/docs/rules/README.md`：新增覆盖层章节（路径、文件清单、`覆盖规则:` 语法、生效规则集、红线 1）。
- `.trae/skills/harness-adopt/SKILL.md`、`harness-vcs/SKILL.md`、`harness-flow/SKILL.md`：正文薄指针化。
- `.trae/skills/java-code-review/SKILL.md`：覆盖层路径统一为 `docs/rules/detail/java-*.md`。

## 兼容性

- `schemaVersion` 保持 `3.0.0`；消费项目无配置字段变更。
- 覆盖层路径统一为规范说明，不新增校验器强制规则；既有消费项目继续按 `docs/rules/detail/` 引用。
- 不提交版本控制。
