# P2-12 guidelines 技能引用相对路径修复设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-12

## 问题

`docs/references/coding-standards/coding-agent-guidelines.md` 第 241 行以 `.trae/skills/java-code-review/references/review-rules.md` 引用既有审核 skill 规则文件；该路径相对 `docs/references/coding-standards/` 目录无法解析（实际文件位于仓库根 `.trae/skills/` 下）。P0-1 已完成参考资料库在契约 §2.2 的非 SSOT 定位登记，本条仅修复路径解析。

## 方案

1. `docs/references/coding-standards/coding-agent-guidelines.md` 第 241 行引用改为正确相对路径 `../../../.trae/skills/java-code-review/references/review-rules.md`（文本与表格结构不变）。
2. `tests/contract.test.mjs` 新增 1 用例：从 guidelines 所在目录提取该 `.trae/skills/...` 引用并断言 `path.resolve` 后文件存在，且不再使用从仓库根起算的错误写法。
3. 版本升 `3.19.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）。

## 非目标

- 不改 guidelines 正文条款、效力声明与其它参考链接；不处理 P2-13 及以后项；不提交版本控制。
