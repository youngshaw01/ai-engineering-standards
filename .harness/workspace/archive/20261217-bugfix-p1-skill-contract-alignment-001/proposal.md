# Proposal — bugfix-p1-skill-contract-alignment-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-6
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-skill-contract-alignment-design.md`

## Why

- 流程型 skill 非薄指针：`harness-adopt` 复述退出码/禁止路径/校验细节；`harness-vcs` 复制提交编码并在 skill 正文新增两段式提交、E200009/E155040 等规则；`harness-flow` 复述校验命令与细节，形成契约之外不可校验的第二副本。
- `--force` 口径冲突：`harness-adopt` 禁止 `--force`，而契约 §11、`adoption-contract.md` §2 与 `harness-system-design.md` §5.1 允许 `--force` 覆盖模板列表内文件。
- 覆盖层两套口径：契约 §2.1 仅写 `docs/rules/` 下声明 `覆盖规则:`，Java 规则型 skill 读取 `docs/rules/detail/*.md`，模板 `docs/rules/README.md` 未说明该约定。
- `java-code-review` 引用 `java-exception.md` 未带 `docs/rules/detail/` 路径。

## What Changes

- `contract/harness-contract.md`：
  - §2.1 覆盖层统一为 `docs/rules/detail/` 下按主题文件（`java-structure.md`、`java-transaction.md`、`java-conventions.md`、`java-exception.md` 等）声明 `覆盖规则: <ID 清单>`，未声明继续用母版；禁止整包复制（红线 1）。
  - §11 保守默认明确：存在目标文件默认跳过并报 `CONFLICT_EXISTS`；仅用户明确确认时可用 `--force` 覆盖模板列表内文件，不得触碰业务目录。
  - 新增 §11.1 提交协议：git（Conventional Commits、禁止 `git add -A` / `git add .`、按文件名添加、明确指令与高危确认）与 svn（两段式提交、编码引用 `adoption-contract.md` §4.1、`svn log --xml` 校验、整树 move 同事务 E200009、混合版本 E155040 处置）。
- `contract/adoption-contract.md` §2：补充 `--force` 语义，与契约 §11 对齐。
- `templates/minimal/docs/rules/README.md`：补充覆盖层路径、文件清单、`覆盖规则:` 语法、生效规则集与红线 1 约束。
- 流程型 skill 正文薄指针化：`harness-adopt`、`harness-vcs`、`harness-flow` 删除复制的契约/规则正文，仅保留触发说明、步骤与权威来源指针（保留 frontmatter 触发词）；`harness-change` 已为薄指针，不改。
- `java-code-review/SKILL.md`：覆盖层路径统一为 `docs/rules/detail/java-*.md`。
- 新增 `tests/skills-contract-alignment.test.mjs` 锁定薄指针、契约 §11.1、覆盖层与 `--force` 一致性。
- 同步版本 `3.7.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理 P1-7..P1-13 与全部 P2。
- 不修改 `src/` 校验/工具逻辑；不修改 `schemaVersion`（保持 `3.0.0`）。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：契约 §11.1 作为提交协议唯一 SSOT，含 git 规则与 SVN 规则（两段式提交、编码引用 `adoption-contract.md` §4.1、`svn log --xml`、E200009、E155040）；`harness-vcs` 正文为纯指针且不再复制上述条款。
- [x] AC-2：`harness-adopt` 与 `harness-flow` 正文薄指针化（不再复制退出码/禁止路径/校验命令等条款）；`--force` 口径在契约 §11、`adoption-contract.md` §2 与 `harness-adopt` 指针间一致（默认跳过，仅用户明确确认时覆盖模板列表内文件）。
- [x] AC-3：覆盖层统一为 `docs/rules/detail/` + `覆盖规则: <ID 清单>`，写入契约 §2.1 与 `templates/minimal/docs/rules/README.md`；`java-code-review/SKILL.md` 覆盖层路径统一为 `docs/rules/detail/java-*.md`。
- [x] AC-4：新增 `tests/skills-contract-alignment.test.mjs` 覆盖薄指针、契约 §11.1、覆盖层与 `--force` 断言并全部通过；`VERSION` / 契约版本头 / `.harness/project.yaml` 同步 `3.7.0`；CHANGELOG 与 charter 记录本次变更；spec/plan 存在；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 流程型 skill 不再持有规则正文，后续契约修订只需改契约一处；消费项目引用 skill 时需按指针读取契约文件。
- 覆盖层与 `--force` 口径统一，消除 skill 与契约的冲突；`schemaVersion` 与校验器行为不变。
