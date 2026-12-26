# Proposal — docs-p2-readme-skill-consumption-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P2-9
> 设计依据：`docs/superpowers/specs/2026-12-17-p2-readme-skill-consumption-design.md`

## Why

根 README 缺少 v3.2.0 引入的技能消费方式说明，消费项目需跳读契约 §2.1、模板与 skill 文件才能理解如何引用 skill、写薄覆盖层以及红线 1 边界。

## What Changes

- `README.md` 新增「技能接入（`.trae/skills/`）」小节：两类 skill 正文归属与引用方式、薄覆盖层语法与生效规则集、唯一审核入口、红线 1 与扩展纪律。
- `tests/skills-contract-alignment.test.mjs` 新增 1 用例锁定该小节关键内容。
- 版本同步 `3.16.0`（`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`）；补 spec/plan/change 产物。

## Out of Scope

- 不改契约 §2.1、skill 文件、模板与 `src/` 逻辑。
- 不处理 P2-10、P2-11。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`README.md` 含「技能接入」小节，覆盖引用方式（安装/链接到本机 skills 目录，不复制正文进项目仓库）、两类 skill 对照、薄覆盖层（`docs/rules/detail/`、`覆盖规则: <ID 清单>`、`模块映射:`）、唯一审核入口（`java-code-review`）与红线 1；与契约 §2.1 及模板口径一致。
- [x] AC-2：`tests/skills-contract-alignment.test.mjs` 新增用例断言上述关键内容，全套测试通过。
- [x] AC-3：版本同步 `3.16.0`；三项门禁通过；verify 逐条引用 AC-1..AC-3；变更单元归档并复验通过。

## Impact

- 纯文档 + 测试增量；工具行为零改动，`schemaVersion` 保持 `3.0.0`。
