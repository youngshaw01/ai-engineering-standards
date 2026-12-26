# Proposal — bugfix-p1-distribution-compliance-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-13
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-distribution-compliance-design.md`
> 用户决策：无许可第三方规范「删除并改链接索引」；内部信息「全部当前文本脱敏」；仓库历史旧提交不在本次自动改写范围。

## Why

- `docs/references/coding-standards/baidu/`（36 文件）与 `huawei/`（1 文件）无独立许可文件，随 MIT 根协议公开分发存在版权/许可风险。
- 当前文本含本地绝对路径、用户名、内部项目代号/模块名与含代号的历史文件名/示例目录，公开仓库存在信息泄漏面。

## What Changes

- 删除 `baidu/` 与 `huawei/` 目录；参考库 README 与 `coding-agent-guidelines.md` 改为官方来源链接并标注不再随仓库分发；根 `README.md` 与契约 §2.2 明确仅内部学习参考、不得再分发。
- 对当前文本全量脱敏：本地路径、用户名、内部项目代号、内部模块名替换为占位符/匿名代号；重命名 3 份含内部代号的历史复盘与 pilot 示例目录为 `examples/pilot/demo-app/`，同步引用。
- 新增 `tests/distribution-compliance.test.mjs`，守卫许可处置、分发声明与脱敏结果（不在测试中写入敏感字面量）。
- 版本同步 `3.14.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不改写 Git 历史旧提交（需人工重写历史，另行安排）。
- 不改第三方许可文件（alibaba/google/tencent）内容与其余 P2 项。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`docs/references/coding-standards/baidu/` 与 `huawei/` 目录不存在；参考库 README 与 `coding-agent-guidelines.md` 对两厂商改为官方来源链接并标注「不再随仓库分发」；根 `README.md` 与契约 §2.2 明确仅内部学习参考、不得再分发。
- [x] AC-2：当前文本完成脱敏与匿名化重命名：`examples/pilot/demo-app/` 存在且旧目录不存在；`CHANGELOG.md`、`contract/`、`docs/superpowers/`、`.harness/workspace/`、`tests/` 中无本地盘符绝对路径、本地用户名、内部项目代号与内部模块名残留；3 份历史复盘文件已重命名为匿名名且引用同步。
- [x] AC-3：新增 `tests/distribution-compliance.test.mjs` 覆盖许可目录删除、官方链接与不再分发标注、根 README/契约分发限制、示例与关键文档无绝对路径/本地用户目录、匿名化目录与复盘文件存在；测试自身不含敏感字面量。
- [x] AC-4：版本同步 `3.14.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）；spec/plan/change 产物齐全；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test` 均退出码 0；verify.md 逐条引用 AC-1..AC-5；归档后复跑三项门禁通过。

## Impact

- 参考库减少 37 个无许可文件；仓库公开分发边界明确。
- 历史复盘/归档与示例证据改为占位符与匿名代号，语义与 revision 证据保留；外部旧链接可能失效。
- `schemaVersion` 保持 `3.0.0`；工具行为零改动。
