# Proposal — bugfix-p1-cli-robustness-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-10
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-cli-robustness-design.md`

## Why

- `init`/`adopt` 未在写盘前校验参数：非法 `projectId` 先落盘再被 `validate` 拒绝；`displayName` 原样插入 YAML 双引号，含 `"`/`\` 会破坏配置。
- 三工具共用参数白名单（`init` 静默接受 `--strict`/`--report`）；`--help` 返回 `INVALID_ARGS`。
- README 缺参数/退出码速查；测试命令 `tests/*.test.mjs` 在 PowerShell 5 / Node 18 下不展开 glob。

## What Changes

- `src/lib/template.mjs`：新增 `validateTemplateOpts`（`projectId` 正则、`displayName` 非空单行）；`applyTemplates` 入口校验失败返回 `INVALID_ARGS` 不落盘；YAML 双引号字段最小转义。
- `src/lib/yaml.mjs`：双引号值反转义 `\"`/`\\`。
- `src/lib/cli.mjs`：工具级参数白名单、`-h/--help` 用法输出（退出码 0）、统一 apply 错误退出。
- `src/init.mjs` / `src/adopt.mjs` / `src/validate.mjs`：传入工具名、接入帮助与错误处理；`adopt` 在 legacy 扫描前校验参数。
- `README.md`：新增「参数与退出码」表；测试命令改为 `node --test`。
- `contract/harness-contract.md` §11：失败码补全、帮助行、白名单与写盘前校验说明。
- 测试：更新 `tests/cli-args.test.mjs` 旧「忽略 --report」用例；新增 `tests/cli-robustness.test.mjs`。
- 版本同步 `3.11.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理 P1-11..P1-13 与全部 P2（含 CI 供应链）。
- 不修改 `schemaVersion`（保持 `3.0.0`）。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`init`/`adopt` 写盘前校验 `projectId` 正则（`^[a-z0-9][a-z0-9-]{0,62}$`）与 `displayName` 非空/单行，非法参数退出码 1 且不写任何文件；`displayName` 含 `"`/`\` 时写入正确转义且 `validate --strict` 通过。
- [x] AC-2：三工具支持 `-h`/`--help`（退出码 0，输出各自参数）；参数白名单按工具隔离（`init` 拒绝 `--strict`/`--report`，`adopt` 拒绝 `--report`，`validate` 拒绝 `--project-id`）。
- [x] AC-3：`README.md` 增加参数与退出码速查表，测试命令改为 `node --test`；契约 §11 同步失败码/帮助/白名单说明。
- [x] AC-4：新增测试覆盖 AC-1/AC-2/AC-3，全套测试通过；版本同步 `3.11.0` 并记录 CHANGELOG/charter；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 行为变更：`init`/`adopt` 不再静默接受 `validate` 专属参数；非法参数在写盘前退出码 1，不再产生半成品文件。
- `-h/--help` 从退出码 1 改为 0 并输出用法；`displayName` 含引号/反斜杠时写入可正确解析的配置。
- `schemaVersion` 不变，存量项目零改动。
