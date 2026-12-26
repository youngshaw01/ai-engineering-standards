# P2-10 示例/提示词硬编码与跨平台对齐设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-10

## 问题

- `examples/new-project/README.md` 只给 POSIX `/tmp` 示例，Windows 用户复制即失败。
- `templates/bootstrap/prompts/05-index-and-pending.md` 硬编码 `docs-knowledge-bootstrap-001`，与契约 §5.3 的 `docs-knowledge-bootstrap-{NNN}` 不一致；变更序号非 001 时会读错目录。
- `docs/rules/README.md` 对 SVN 提交只写「`commit --encoding gbk` 等」，与模板/`adoption-contract.md` §4.1 的人工/AI 两种提交口径不一致。

## 方案

1. `examples/new-project/README.md`：保留 POSIX 示例，补充 Windows（PowerShell）示例（使用本机可写目录下的 `my-new-repo`）。
2. `templates/bootstrap/prompts/05-index-and-pending.md`：路径改为 `.harness/workspace/changes/docs-knowledge-bootstrap-{NNN}/STATUS.md`。
3. `docs/rules/README.md`：SVN 行对齐模板措辞：「SVN 提交规范（人工 GBK 控制台 `--encoding gbk`；AI 提交 `-F <UTF-8 文件> --encoding UTF-8`，见标准库 adoption-contract §4.1）」。
4. 测试：`tests/bootstrap-templates.test.mjs` 校验 prompt 05 含 `{NNN}` 且不含三位硬编码；`tests/contract.test.mjs` 校验两份 rules 索引 SVN 措辞一致与示例含 PowerShell/Windows 路径。
5. 版本升 `3.17.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）。

## 非目标

- 不改 `src/` 工具逻辑；不改其他 bootstrap prompt；不做 P2-11 及以后项。
