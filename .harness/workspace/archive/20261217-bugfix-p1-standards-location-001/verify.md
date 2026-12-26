# Verify — bugfix-p1-standards-location-001

> 验证日期：2026-12-17 · 结论：通过

## 逐条验收

### AC-1：schema 可选 `standards.location`、模板/生成与自举路径
- 证据：`contract/project-config.schema.json` 的 `standards.properties` 新增 `location`（`type: string`, `minLength: 1`），未进入 `required`。
- 证据：`templates/minimal/.harness/project.yaml` 含 `location: "{{STANDARDS_LOCATION}}"`；`src/lib/template.mjs` 注入 `STANDARDS_LOCATION`（优先环境变量 `AI_ENGINEERING_STANDARDS_HOME`，否则相对路径/绝对路径，统一正斜杠）。
- 证据：自举 `.harness/project.yaml` 含 `location: "."`。
- 测试：`tests/standards-location.test.mjs` 中 schema 与 init/adopt 生成用例通过。
- 结论：通过。

### AC-2：模板与 Prompt 指引与兜底、契约 §7 同步
- 证据：`templates/minimal/AGENTS.md`、`templates/minimal/.harness/workspace/changes/README.md`、`templates/minimal/.harness/README.md`、`templates/bootstrap/prompts/COORDINATOR.md` 均包含 `standards.location` 以及缺失/无法解析/路径不存在时「先问用户」的约定。
- 证据：`contract/harness-contract.md` §7 已补充 `standards.location`（可选，本地路径）职责。
- 测试：`tests/standards-location.test.mjs` 文案断言通过。
- 结论：通过。

### AC-3：新增测试并全部通过
- 命令：`node --test tests/standards-location.test.mjs`
- 结果：4 pass / 0 fail。
- 命令：`node --test tests/*.test.mjs`
- 结果：tests 120 / pass 120 / fail 0（退出码 0）。
- 结论：通过。

### AC-4：版本同步、记录与未提交
- 证据：`VERSION` 为 `3.10.0`；契约版本头 `3.10.0`；`.harness/project.yaml` `version: "3.10.0"`；`CHANGELOG.md` 新增 `[3.10.0] - 2026-12-17`；`docs/rules/charter.md` 追加变更记录；spec/plan 存在。
- 未执行版本控制提交（commit/push）。
- 结论：通过。

### AC-5：三项门禁与归档后复验
- 命令与结果（归档前）：
  - `node src/validate.mjs` → `"ok": true`，退出码 0
  - `node src/validate.mjs --project . --strict` → `"ok": true`，`errorCount: 0`，`warningCount: 0`，退出码 0
  - `node --test tests/*.test.mjs` → 120 pass / 0 fail，退出码 0
- 归档后已复跑上述三项门禁，均退出码 0。
- 结论：通过。

## 未验证范围（如实记录）
- 未在 Linux/macOS 环境实际执行路径相对化测试（使用 `path.sep` 统一转换，代码路径覆盖）。
- 未在真实外部消费项目仓库执行 `adopt` 验证（临时目录集成测试已覆盖 init/adopt）。
