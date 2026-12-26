# P1-12 模板写入路径边界（symlink 越界写入） — Spec

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P1-12

## 问题

- `src/lib/template.mjs` 对 `path.join(opts.project, rel)` 直接 `existsSync`/`mkdirSync`/`writeFileSync`，未校验目标路径是否经 symlink/junction 指向项目外。
- 存量仓库中 `.harness` 或目标文件若为指向项目外的符号链接，`init`/`adopt`（含 `--force`）会改写项目外文件。

## 设计

### 1. 写盘前路径边界检查（`src/lib/template.mjs`）

- 新增 `inspectUnsafeTemplateTargets(projectRoot)`：
  - 计算项目根规范化基准：若项目根尚不存在，取其最近已存在祖先的 `realpath` 再拼接尚未创建的后缀。
  - 对 `TEMPLATE_FILES` 每个相对路径逐级 `lstat` 已存在的路径分量：
    - 任一分量为 symlink/junction（含目录与文件）→ 记录问题并拒绝；
    - 对每个已存在分量 `realpathSync` 后必须仍在规范化项目根内，否则记录越界。
  - 返回问题字符串数组（含相对路径）。
- `applyTemplates` 在参数校验/VCS 检测后、**任何写盘前**调用；命中则返回 `{ error: "UNSAFE_PATH", details }`，不写任何文件（`init`/`adopt` 统一由 `exitOnApplyError` 退出码 1）。
- `--dry-run` 同样返回 `UNSAFE_PATH`（退出码 1），作为告警且不写盘。
- 仅拒绝模板目标路径分量的符号链接；不扫描业务目录，不改变冲突/legacy/VCS 语义。

### 2. 文档

- `contract/harness-contract.md` §11：写盘边界说明（逐级 lstat、拒绝 symlink/junction 与越界 realpath、`UNSAFE_PATH` 退出码 1、dry-run 同样拒绝）。
- `contract/adoption-contract.md` §2：同步写盘边界。
- `README.md` 退出码表：退出码 1 增加 `UNSAFE_PATH`。

### 3. 版本与变更单元

- 版本 `3.13.0`；变更单元 `bugfix-p1-template-path-boundary-001`，归档为 `20261217-bugfix-p1-template-path-boundary-001`。

## 验收标准

- AC-1：`applyTemplates` 写盘前逐级检查模板目标路径；存在 symlink/junction（含指向项目内/外）或 realpath 越出项目根时返回 `UNSAFE_PATH`（退出码 1），且不写任何文件（含 `--force`、`--dry-run`）。
- AC-2：负向测试覆盖目录 symlink/junction 越界、项目内 symlink 仍拒绝、`--dry-run` 拒绝、外部目录未被写入；正常项目 init/adopt 不受影响。
- AC-3：`contract/harness-contract.md` §11、`contract/adoption-contract.md`、`README.md` 同步写盘边界与 `UNSAFE_PATH`。
- AC-4：新增 `tests/template-path-boundary.test.mjs`；版本同步 `3.13.0` 并记录 CHANGELOG/charter；未提交版本控制。
- AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5。

## 非目标

- 不处理 TOCTOU 并发替换（检查与写入间竞态）。
- 不处理 P1-13（许可/内部信息泄漏）与 P2。
