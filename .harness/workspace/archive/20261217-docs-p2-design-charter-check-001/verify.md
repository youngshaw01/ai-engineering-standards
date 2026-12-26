# Verify — docs-p2-design-charter-check-001

> 验证日期：2026-12-17 · 版本：`3.27.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-6

## 变更内容概览

- `templates/change/design.md`：新增 `## Charter 核对` 表（9 条），注明契约修订必填。
- `AGENTS.md`：入口行改为「v3 当前入口（标准版本以 `VERSION` 为准）」。
- `tests/v3-workflow-structure.test.mjs` 新增 1 守卫用例；版本同步 `3.27.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 158 / pass 158 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（design 模板）**：已验证。`templates/change/design.md` 含 `## Charter 核对` 表覆盖 9 条，并注明涉及契约修订必填（契约 §4.5）。通过。
- **AC-2（AGENTS 入口与测试）**：已验证。入口行写明「v3 当前入口（标准版本以 `VERSION` 为准）」，无硬编码 minor 版本；`tests/v3-workflow-structure.test.mjs` 新增用例；`node --test` 158 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.27.0`；三项门禁退出码 0；归档至 `.harness/workspace/archive/20261217-docs-p2-design-charter-check-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作；未改 `TEMPLATE_FILES` 与校验器（非目标）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（158/158）。
