# Proposal — bugfix-p1-template-path-boundary-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-12
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-template-path-boundary-design.md`

## Why

- `src/lib/template.mjs` 直接对 `path.join(opts.project, rel)` 写盘，未校验路径分量是否为 symlink/junction 或 realpath 是否越出项目根。
- 存量仓库 `.harness` 或目标文件为指向项目外的符号链接时，`init`/`adopt`（含 `--force`）可改写项目外文件。

## What Changes

- `src/lib/template.mjs`：新增 `inspectUnsafeTemplateTargets(projectRoot)`，对 `TEMPLATE_FILES` 目标路径逐级 `lstat`，拒绝 symlink/junction 与 realpath 越出项目根的分量；`applyTemplates` 在写盘前检查，命中返回 `UNSAFE_PATH`（退出码 1），不写任何文件；`--dry-run` 同样拒绝告警。
- 文档：`contract/harness-contract.md` §11、`contract/adoption-contract.md` §2、`README.md` 退出码表同步。
- 测试：新增 `tests/template-path-boundary.test.mjs`。
- 版本同步 `3.13.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理检查与写入间的 TOCTOU 竞态。
- 不改业务目录扫描、冲突/legacy/VCS 退出码语义。
- 不处理 P1-13 与全部 P2。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`applyTemplates` 写盘前逐级检查模板目标路径；存在 symlink/junction（含指向项目内/外）或 realpath 越出项目根时返回 `UNSAFE_PATH`（退出码 1），且不写任何文件（含 `--force`、`--dry-run`）。
- [x] AC-2：负向测试覆盖目录 symlink/junction 越界、项目内 symlink 仍拒绝、`--dry-run` 拒绝、外部目录未被写入；正常项目 init/adopt 不受影响。
- [x] AC-3：`contract/harness-contract.md` §11、`contract/adoption-contract.md`、`README.md` 同步写盘边界与 `UNSAFE_PATH`。
- [x] AC-4：新增 `tests/template-path-boundary.test.mjs`；版本同步 `3.13.0` 并记录 CHANGELOG/charter；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5。

## Impact

- 新增失败模式 `UNSAFE_PATH`（退出码 1）：仅影响模板目标路径含 symlink/junction 的异常仓库；正常仓库零影响。
- `schemaVersion` 保持 `3.0.0`。
