# Verify — bugfix-p1-cli-robustness-001

> 验证日期：2026-12-17 · 结论：通过

## 逐条验收

### AC-1：写盘前参数校验与 YAML 转义
- 证据：`src/lib/template.mjs` 新增 `validateTemplateOpts`（`projectId` 匹配 `^[a-z0-9][a-z0-9-]{0,62}$`；`displayName` 非空且单行），`applyTemplates` 入口校验失败返回 `INVALID_ARGS`，未写盘。
- 证据：`yamlDoubleQuoted` 转义 `displayName` / `standards.location`；`src/lib/yaml.mjs` 双引号值反转义 `\"`/`\\`。
- 测试：`init rejects invalid projectId before writing any file`、`init rejects empty, whitespace and multi-line displayName without writing`、`adopt validates args before legacy blocking`、`displayName quotes and backslashes are escaped and round-trip through validate` 全部通过。
- 结论：通过。

### AC-2：`-h/--help` 与工具级参数白名单
- 证据：`src/lib/cli.mjs` 定义 `TOOL_FLAGS` / `USAGE`；三入口传入工具名，`-h`/`--help` 输出用法并退出 0（优先于其他参数错误）。
- 证据：`init` 拒绝 `--strict`/`--report`；`adopt` 拒绝 `--report`；`validate` 拒绝 `--project-id`。
- 测试：`all tools support --help (exit 0) and -h with tool-specific usage`、`argument whitelists are isolated per tool`、`tests/cli-args.test.mjs` 更新用例全部通过。
- 结论：通过。

### AC-3：README 与契约文档
- 证据：`README.md` 新增「参数与退出码」表（三工具参数、退出码 0–4）；测试命令改为 `node --test`（实测 `node --test tests` 在 Node 24 下失败，故采用无路径自动发现）。
- 证据：`contract/harness-contract.md` §11 失败码补全（1=参数非法、4=VCS 歧义），新增「帮助」行，并说明白名单与写盘前校验。
- 测试：`README documents params, exit codes and uses node --test`、`contract §11 registers CLI failure codes, help and whitelist` 通过。
- 结论：通过。

### AC-4：测试、版本与记录
- 证据：新增 `tests/cli-robustness.test.mjs`（8 用例），更新 `tests/cli-args.test.mjs`；全套 128 pass / 0 fail。
- 证据：`VERSION`、契约版本头、`.harness/project.yaml` 同步 `3.11.0`；`CHANGELOG.md` 新增 `[3.11.0] - 2026-12-17`；`docs/rules/charter.md` 追加变更记录；spec/plan 存在。
- 未执行 commit/push。
- 结论：通过。

### AC-5：三项门禁与归档后复验
- 命令与结果（归档前）：
  - `node src/validate.mjs` → `"ok": true`，退出码 0
  - `node src/validate.mjs --project . --strict` → `"ok": true`，`errorCount: 0`，`warningCount: 0`，退出码 0
  - `node --test` → 128 pass / 0 fail，退出码 0
- 归档后已复跑上述三项门禁（含 `node --test tests/*.test.mjs`），均退出码 0。
- 结论：通过。

## 未验证范围（如实记录）
- 未在 Node 18 实际环境运行（已按 Node 18+ 兼容选择 `node --test` 无路径自动发现；密码学/依赖未变）。
- 未在 Linux/macOS 实机执行；参数解析与转义为纯 Node 标准库逻辑。
