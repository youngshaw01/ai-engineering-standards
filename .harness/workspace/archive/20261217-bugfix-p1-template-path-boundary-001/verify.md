# Verify — bugfix-p1-template-path-boundary-001

> 验证日期：2026-12-17 · 结论：通过

## 逐条验收

### AC-1：写盘前路径边界检查与 `UNSAFE_PATH`
- 证据：`src/lib/template.mjs` 新增 `inspectUnsafeTemplateTargets(projectRoot)`：规范化项目根基准，对 `TEMPLATE_FILES` 逐级 `lstat`，拒绝 symlink/junction 分量与 `realpath` 越出项目根；`applyTemplates` 在参数/VCS 检查后、任何写盘前调用，命中返回 `{ error: "UNSAFE_PATH", details }`，不产生任何文件；`--dry-run` 同样返回该错误。
- 证据：`init`/`adopt` 经 `exitOnApplyError` 输出 `UNSAFE_PATH` 并退出码 1。
- 测试：`init rejects symlinked .harness pointing outside project without writing`、`adopt --dry-run also rejects symlinked target (UNSAFE_PATH)`、`symlink pointing inside project is still rejected` 全部通过。
- 结论：通过。

### AC-2：负向测试与正常路径不受影响
- 证据：上述用例覆盖目录 junction/symlink 越界（外部目录保持为空、AGENTS.md 未创建）、项目内 symlink 仍拒绝、dry-run 拒绝；`normal project init/adopt is unaffected and contract/README document UNSAFE_PATH` 验证正常 init 成功。
- 测试：`tests/template-path-boundary.test.mjs` 4 pass；全套 136 pass / 0 fail。
- 结论：通过。

### AC-3：文档与契约同步
- 证据：`contract/harness-contract.md` §11 新增「写盘边界」；`contract/adoption-contract.md` 新增 §2.2；`README.md` 退出码 1 说明补 `UNSAFE_PATH`。
- 测试：文档断言用例通过。
- 结论：通过。

### AC-4：测试、版本与记录
- 证据：新增 `tests/template-path-boundary.test.mjs`（4 用例）；`VERSION`、契约版本头、`.harness/project.yaml` 同步 `3.13.0`；`CHANGELOG.md` 新增 `[3.13.0] - 2026-12-17`；`docs/rules/charter.md` 追加变更记录；spec/plan 存在。
- 未执行 commit/push。
- 结论：通过。

### AC-5：三项门禁与归档后复验
- 命令与结果（归档前）：
  - `node src/validate.mjs` → `"ok": true`，退出码 0
  - `node src/validate.mjs --project . --strict` → `"ok": true`，`errorCount: 0`，`warningCount: 0`，退出码 0
  - `node --test tests/*.test.mjs` → 136 pass / 0 fail，退出码 0
- 归档后已复跑上述三项门禁，均退出码 0。
- 结论：通过。

## 未验证范围（如实记录）
- 未覆盖 symlink 指向已存在目标文件（文件级符号链接）的独立用例：Windows 普通权限下创建文件 symlink 受限；当前测试通过目录 junction/symlink 覆盖同级与越界路径分量。确实需要时可由管理员权限环境补跑。
- 不处理检查与写入间的 TOCTOU 竞态；未在 Linux/macOS 实机运行。
