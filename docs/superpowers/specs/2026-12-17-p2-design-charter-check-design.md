# P2-6 design 模板 Charter 核对栏与入口版本字样设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-6

## 问题

- `templates/change/design.md` 缺少对项目宪法 `docs/rules/charter.md` 的逐项核对栏，设计阶段无法强制自证不违反质量底线/技术禁区/协作纪律。
- `AGENTS.md` 入口行未明确版本以 `VERSION` 为准，易与具体标准版本漂移（曾出现 v3.1 字样）。

## 方案

1. `templates/change/design.md`：
   - 顶部说明补「涉及契约修订必填（契约 §4.5）」；
   - 新增 `## Charter 核对` 表格，逐项列出 charter 9 条（条款 / 是否影响 / 结论与证据），无影响须写「不适用」并说明理由。
2. `AGENTS.md` 入口行改为「v3 当前入口（标准版本以 `VERSION` 为准）」，不硬编码 minor 版本号。
3. `tests/v3-workflow-structure.test.mjs` 新增 1 用例锁定上述措辞。
4. 版本：`3.27.0`（五处版本文件同步）。

## 非目标

- 不改变模板文件清单（`TEMPLATE_FILES`）；不改校验器对 design.md 的解析；不处理 P2-7。
