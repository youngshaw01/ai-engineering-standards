# P2-4 流程轻量档、契约修订前置与 CRLF 治理设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-4

## 问题

- 流程缺少轻量档：doc/typo 级改动与契约级修订同样走全套 explore/design/spec/plan，易被绕过；历史 3.2.0 已出现先实施后补写。
- 契约修改「先 spec → plan」仅在 AGENTS.md / charter 中原则性声明，缺少对轻量档的排除与回溯例外的明确口径。
- 仓库缺 `.gitattributes`，Windows `core.autocrlf=true` 下 skill 文件「逐字节一致」在检出时失效（2026-10-30 spec §7 遗留）。

## 方案

1. 契约新增 **§4.5 轻量档与契约修订前置**：
   - 轻量档（`docs/typo`）：Layer 0 内仅限笔误、链接修复、非规范性文案，不改变契约条文/模板行为/校验器规则/skill 规则判定/版本号；仅需单 change 单元（proposal/tasks/verify），免 explore/design 与独立 spec/plan；proposal 标注 `轻量档: docs/typo`。
   - 契约修订硬前置：凡修改 `contract/**`、模板行为、校验器规则、skill 规则正文或版本号不得走轻量档，先落 spec 与 plan 再实施归档；禁止事后补写，回溯补写须在 `retro.md` 记录例外原因与日期。
   - 换行符：根 `.gitattributes` 固定 `*.md`/`*.mjs`/`*.json`/`*.yml`/`*.yaml` 为 `eol=lf`；复核用 `git ls-files --eol -- <路径>` 或 `git check-attr eol -- <路径>`。
2. 新增根 `.gitattributes`：`* text=auto` + 上述扩展名 `eol=lf`。
3. `tests/contract.test.mjs` 新增 1 用例锁定 §4.5 关键措辞与 `.gitattributes` 条目。
4. 版本：`3.25.0`（五处版本文件同步）。

## 非目标

- 不校验消费项目是否使用轻量档；不追溯改写 2026-10-30 历史 spec/plan；不修改 `.trae/skills` 规则正文；不处理 P2-5 及以后项。
