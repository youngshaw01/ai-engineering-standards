# Verify — docs-p2-example-prompt-hardcode-001

> 验证日期：2026-12-17 · 版本：`3.17.0` · `schemaVersion`：`3.0.0`
> 依据：审核报告 `docs-standards-adversarial-review-001` P2-10

## 变更内容概览

- `examples/new-project/README.md` 增 Windows（PowerShell）示例与说明；保留 POSIX 示例。
- `templates/bootstrap/prompts/05-index-and-pending.md` 将硬编码 `docs-knowledge-bootstrap-001` 改为 `docs-knowledge-bootstrap-{NNN}`。
- `docs/rules/README.md` SVN 行与 `templates/minimal/docs/rules/README.md` 对齐（人工 `--encoding gbk`；AI `-F <UTF-8 文件> --encoding UTF-8`，见 adoption-contract §4.1）。
- `tests/bootstrap-templates.test.mjs`、`tests/contract.test.mjs` 各新增 1 用例。
- 版本同步 `3.17.0`；spec/plan/proposal/tasks/verify 齐全。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 146 / pass 146 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（三项修复落地）**：已验证。`examples/new-project/README.md` 含 POSIX 与 PowerShell 两段示例；`templates/bootstrap/prompts/05-index-and-pending.md` 第 3 行为 `docs-knowledge-bootstrap-{NNN}/STATUS.md` 且无三位硬编码；`docs/rules/README.md` 与模板 SVN 行文本一致。通过。
- **AC-2（新增测试）**：已验证。`tests/bootstrap-templates.test.mjs` 新增「bootstrap prompt 05 does not hardcode a change sequence number」；`tests/contract.test.mjs` 新增「docs rules index and template share SVN wording; new-project example covers Windows」；`node --test` 146 pass / 0 fail（含合规测试对 docs/superpowers 与 .harness 的路径扫描）。通过。
- **AC-3（版本、门禁与归档）**：已验证。`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md` 顶部 `[3.17.0]`、`docs/rules/charter.md` 均为 `3.17.0`；三项门禁退出码 0（146 pass）；归档至 `.harness/workspace/archive/20261217-docs-p2-example-prompt-hardcode-001/` 后复跑门禁通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作（遵循用户规则禁止自动提交）。
- 未改动 `src/` 逻辑与其他 bootstrap prompt（非目标）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（146/146）。
