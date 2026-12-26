# Verify — docs-p2-guidelines-skill-path-001

> 验证日期：2026-12-17 · 版本：`3.19.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-12

## 变更内容概览

- `docs/references/coding-standards/coding-agent-guidelines.md` 第 241 行审核 skill 引用改为 `../../../.trae/skills/java-code-review/references/review-rules.md`。
- `tests/contract.test.mjs` 新增 1 用例断言该引用可解析到真实文件。
- 版本同步 `3.19.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 148 / pass 148 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（引用路径可解析）**：已验证。guidelines 第 241 行为 `../../../.trae/skills/java-code-review/references/review-rules.md`，从 `docs/references/coding-standards/` 解析指向存在的 `review-rules.md`。通过。
- **AC-2（守卫测试）**：已验证。`tests/contract.test.mjs` 新增用例「coding-agent-guidelines skill reference resolves from its own directory」断言不以 `.trae/` 开头且 `path.resolve` 后文件存在；`node --test` 148 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.19.0`；三项门禁退出码 0（148 pass）；归档至 `.harness/workspace/archive/20261217-docs-p2-guidelines-skill-path-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作；未改 guidelines 条款与其它参考链接（非目标）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（148/148）。
