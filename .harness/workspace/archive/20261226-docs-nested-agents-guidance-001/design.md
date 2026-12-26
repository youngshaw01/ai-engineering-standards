# Design — docs-nested-agents-guidance-001

> 契约级文档/模板增量变更；不改校验器代码逻辑。

## Charter 核对

| 条款 | 是否影响 | 结论 / 证据 |
| --- | --- | --- |
| 1 未验证不得声称通过 | 否 | 不涉及验证口径变更；本变更 verify 按现行 AC 证据要求记录 |
| 2 校验器独立于 init/adopt | 否 | 不改校验器与生成器 |
| 3 零第三方依赖 | 否 | 无新增依赖 |
| 4 禁止复制标准树 | 否 | 模板为独立占位骨架，不复制契约/规则树 |
| 5 禁止平行 SSOT | 否 | 契约 §8.1 为唯一指引；模板只做可复制骨架 |
| 6 禁止无契约目录创新 | 是 | 先在契约 §2 登记 `templates/nested/` 与 `LAYER0_LAYOUT`，再新增目录 |
| 7 保守默认 | 否 | 嵌套模板不加入 `TEMPLATE_FILES`，init/adopt 不自动生成 |
| 8 契约修改走 spec → plan | 是 | 已先落 `docs/superpowers/specs/2026-12-26-nested-agents-guidance-design.md` 与 `docs/superpowers/plans/2026-12-26-nested-agents-guidance.md` |
| 9 变更留痕 | 是 | change 单元 + CHANGELOG + charter 变更记录 + 归档 verify/retro |

## 方案

- 契约 §8 末新增 `### 8.1 嵌套 AGENTS.md（monorepo 模块级，按需）`，保留原有根规格与机器校验清单不变。
- 模板 `templates/nested/AGENTS.md` 使用 `<模块路径>` / `（填写：…）` 占位，不含 `{{UPPER_CASE}}`；链接仅一个根 `AGENTS.md` 相对链接（`../../AGENTS.md`，注明按模块深度调整），确保复制到两层模块目录后 strict 通过。
- `LAYER0_LAYOUT` 与契约 §2 布局树同步登记 `templates/nested`；不新增顶层目录。

## 影响面

- 文档/模板/版本号（`3.33.0`）增量；无运行时代码与校验规则变化；既有项目无需迁移。
- 回滚：VCS 回滚本变更文件。
