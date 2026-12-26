# Verify — docs-p3-ai-disclosure-readonly-001

> 验证日期：2026-12-17 · 版本：`3.30.0` · `schemaVersion`：`3.0.0`

## 变更内容概览

- 契约 §11.1 新增「AI 贡献披露（git / svn 共用）」；§4.2 新增「生成物只读声明」。
- `examples/pilot/demo-app/README.md` 新增「生成物与只读」段。
- `tests/contract.test.mjs` 新增 1 守卫用例；版本同步 `3.30.0`。

## 构建/测试证据

| 命令 | 退出码 | 结果摘要 |
| --- | --- | --- |
| `node src/validate.mjs` | 0 | `ok: true`，`findings: []` |
| `node src/validate.mjs --project . --strict` | 0 | 0 error / 0 warning |
| `node --test` | 0 | `tests 161 / pass 161 / fail 0` |

## 人工核查（逐条 AC）

- **AC-1（AI 贡献披露）**：已验证。§11.1 三条口径齐全（禁止 AI 署名/协作者标记与水印、如实披露 AI 参与范围、AI 产物同样过验证门禁）。通过。
- **AC-2（生成物只读与测试）**：已验证。§4.2 定义生成物只读声明；示例 README 声明录制 JSON 只读不手改；新增用例通过，全套 161 pass / 0 fail。通过。
- **AC-3（版本、门禁与归档）**：已验证。五处版本文件均为 `3.30.0`；三项门禁退出码 0；归档后复验通过。通过。

## 未验证 / 已知边界

- 未执行任何版本控制提交操作；未实现敏感信息扫描器（另立变更）。

## 结论

通过（2026-12-17）：AC-1 ~ AC-3 全部满足，三项门禁通过（161/161）。
