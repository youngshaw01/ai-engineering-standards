# Verify — docs-p2-guidelines-scope-severity-001

> 验证日期：2026-12-17 · 版本：`3.26.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-5

## 变更内容概览

- `coding-agent-guidelines.md`：§4 适用范围标注；§4.2 LF、§4.7 数据库/ORM、§4.8 测试目录限定适用技术栈；§5.4 Critical 对齐 RV-03 并注明差异。
- `tests/contract.test.mjs` 新增 1 守卫用例；版本同步 `3.26.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 157 / pass 157 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（适用范围标注）**：已验证。§4 增适用范围标注；§4.2 标明跨栈通用且以项目配置为准；§4.7 标注 MySQL / MyBatis 基线；§4.8 测试目录按项目标准约定。通过。
- **AC-2（Critical 与 RV-03 对齐）**：已验证。§5.4 Critical 改为功能失效或数据不一致，并注明与 `java-code-review` RV-03 口径差异以 RV-03 为准；`tests/contract.test.mjs` 新增用例；`node --test` 157 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.26.0`；三项门禁退出码 0；归档至 `.harness/workspace/archive/20261217-docs-p2-guidelines-scope-severity-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作；未修改 `review-rules.md` 及参考库 non-normative 定位（非目标）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（157/157）。
