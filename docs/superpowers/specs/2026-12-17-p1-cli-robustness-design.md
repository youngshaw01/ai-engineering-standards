# P1-10 init/CLI 健壮性与文档不足 — Spec

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P1-10

## 问题

1. `src/lib/template.mjs` 未在写盘前校验参数：非法 `--project-id`（不符合 schema 正则）会先写盘再由 `validate` 报错；`displayName` 原样插入 YAML 双引号，含 `"`/`\` 会破坏配置。
2. 三工具共用同一参数白名单（`src/lib/cli.mjs`）：`init`/`adopt` 静默接受 `--strict`/`--report`，`validate` 接受无关参数；`--help`/`-h` 返回 `INVALID_ARGS`（退出码 1）。
3. README 未列参数与退出码；测试命令 `node --test tests/*.test.mjs` 依赖 Shell 展开 glob，PowerShell 5 不展开，Node 18 下会失败。
4. 实测 `node --test tests` 在本仓库 Node 24 下失败（把 `tests` 当测试文件），因此采用 `node --test`（无路径自动发现，Node 18+ 跨平台）。

## 设计

### 1. 写盘前参数校验与转义（`src/lib/template.mjs`）

- 新增 `validateTemplateOpts(opts)`：
  - `projectId` 必须匹配 `^[a-z0-9][a-z0-9-]{0,62}$`（与 `project-config.schema.json` 一致）。
  - `displayName` 非空（非纯空白）且单行（不含 `\r`/`\n`）。
- `applyTemplates` 入口先校验，失败返回 `{ error: "INVALID_ARGS", details }`，不写盘。
- 写入 YAML 双引号字段的 `displayName` / `standards.location` 做最小转义：`\` → `\\`，`"` → `\"`。
- `src/lib/yaml.mjs` 解析双引号值时对应反转义 `\"` / `\\`，保证读取回原值。

### 2. 工具级参数白名单与帮助（`src/lib/cli.mjs`）

| 工具 | 允许参数 |
| --- | --- |
| `init` | `--project` `--project-id` `--display-name` `--vcs` `--dry-run` `--force` `-h/--help` |
| `adopt` | 同 `init` + `--acknowledge-legacy` |
| `validate` | `--project` `--strict` `--report` `--garden` `-h/--help` |

- `parseCommonArgs(argv, tool)` 按工具白名单校验；跨工具或未知参数报 `INVALID_ARGS`（退出码 1）。
- `-h`/`--help` 输出该工具用法（参数 + 退出码），退出码 0；优先于其他校验错误。
- `adopt` 在 legacy 扫描前校验参数，避免非法参数被退出码 3 覆盖。
- 统一 `exitOnApplyError(tool, out)`：`AMBIGUOUS_VCS` → 退出码 4；其余（`INVALID_ARGS`）→ 退出码 1。

### 3. 文档

- `README.md`：
  - 新增「参数与退出码」表（三工具白名单、退出码 0/1/2/3/4）。
  - 测试命令改为 `node --test`（自动发现，跨 Shell/Node 18+）。
- `contract/harness-contract.md` §11：
  - 生命周期表失败码补全 `1=参数非法`、`4=VCS 歧义`，新增「帮助」行。
  - 说明三工具仅接受各自参数白名单；`init`/`adopt` 写盘前校验并转义。

### 4. 版本与变更单元

- 版本 `3.11.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`。
- 变更单元：`bugfix-p1-cli-robustness-001`，归档为 `20261217-bugfix-p1-cli-robustness-001`。

## 验收标准

- AC-1：`init`/`adopt` 写盘前校验 `projectId` 正则与 `displayName` 非空/单行，非法参数退出码 1 且不写任何文件；`displayName` 含 `"`/`\` 时写入正确转义且可被 `validate` 解析通过。
- AC-2：三工具支持 `-h`/`--help`（退出码 0，输出各自参数）；参数白名单按工具隔离（`init` 拒绝 `--strict`/`--report`，`adopt` 拒绝 `--report`，`validate` 拒绝 `--project-id` 等）。
- AC-3：`README.md` 增加参数与退出码速查表，测试命令改为 `node --test`；契约 §11 同步失败码/帮助/白名单说明。
- AC-4：新增测试覆盖 AC-1/AC-2/AC-3，全套测试通过；版本同步 `3.11.0` 并记录 CHANGELOG/charter；未提交版本控制。
- AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5。

## 非目标

- 不改 `schemaVersion`；不处理 P1-11..P1-13 与 P2；不改 CI 供应链配置（P2-13）。
