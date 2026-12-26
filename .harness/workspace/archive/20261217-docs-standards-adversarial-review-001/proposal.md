# proposal：标准库多角色对抗审核与 GitHub Top20 学习提取

## Why

- 本仓库是 Harness Layer 0 标准库（v3.2.0），同时自举为 v3 消费项目，标准面覆盖契约、校验器、模板、技能、规则与参考资料库。
- 近期新增的 `docs/references/coding-standards/` 与 `coding-agent-guidelines.md` 尚未接入主契约/索引，存在 SSOT 与目录布局漂移风险。
- 需要通过多角色对抗审核发现跨篇矛盾、可绕过点、可用性缺口，并吸收 GitHub 上成熟 AI 开发标准/实践，为后续修订建立有证据的输入。

## What Changes

- 新增审核报告产物（`artifacts/adversarial-review-report.md`）：多角色独立发现、去重共识、分歧标注、P0/P1/P2 排序与可执行建议。
- 新增学习提取产物（`artifacts/github-ai-dev-standards-top20.md`）：GitHub AI 开发标准 Top 20 清单、核心实践提炼与对本库的映射建议。
- 仅在变更单元 `artifacts/` 内产出文档；**不直接修改**契约、校验器、模板、skills 与既有参考文档。后续修订按发现项另立变更并遵循契约变更流程（spec → plan → 分 Phase）。

## Out of Scope

- 不实施发现项对应的契约/代码/技能修改。
- 不归档本变更单元，不提交版本控制。

## 验收标准

- AC-1：产出至少 5 个独立角色的对抗审核发现（含红队），记录角色、范围、证据（文件:行号或可复现检查）。
- AC-2：审核报告完成去重合并、分歧标注与 P0/P1/P2 分级，并在正文/附录列证据来源。
- AC-3：Top 20 清单含仓库/规范链接、类别、核验信息（纵深数据或公开摘录），并提炼可复用实践及映射到本库的差距/建议。
- AC-4：本变更不修改 Layer 0 契约、校验器、模板与既有 skills；仅新增本 change 目录内的产物。
- AC-5：`node src/validate.mjs` 与 `node src/validate.mjs --project . --strict` 通过，verify.md 逐条引用 AC 编号并记录实际命令输出。
