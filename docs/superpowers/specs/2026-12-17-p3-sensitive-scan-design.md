# P3 敏感信息/密钥扫描校验器设计

> 日期：2026-12-17 · 依据：`github-ai-dev-standards-top20.md` §3.14 与 §4 差距映射「安全靠机制而非纯文本」

## 问题

- 现有契约只用文字禁止输出/传播密钥与敏感信息，缺少机器兜底；模板、技能与用户面文档可能误带真实凭据。
- 需要高置信度、低误报的扫描，避免宽泛规则（如 `password=`）误伤文档与示例。

## 方案

1. 新增 `src/lib/sensitive.mjs`，导出 `checkSensitiveData(root, findings, options)`，复用 `consistency.mjs` 的 `collectGovernanceFiles` 扫描用户面文档/配置：
   - 消费项目：`AGENTS.md`、`README.md`、`CHANGELOG.md`、`.harness/project.yaml`、`.harness/README.md`、`docs/**/*.md`（跳过 `docs/superpowers/`、`docs/references/`、`docs/_legacy/`）；
   - Layer 0 额外扫描 `contract/**/*.md`、`templates/**/*.md`、`.trae/skills/**/*.md`。
2. 仅匹配高置信度凭据形态：PEM 私钥头标记、AWS Access Key ID、GitHub token（经典/细粒度）、Slack token、`Authorization: Bearer <长 token>`；同一文件同一模式去重。
3. 命中产出 `SENSITIVE_DATA_FOUND`：消费项目为 warning（`--strict` 失败），Layer 0 自检为 error；finding message 只报告模式名，不回显匹配到的凭据值。
4. 接入 `validateConsumer` 与 `validateLayer0`；契约 §12 登记该 code；新增 `tests/sensitive-data.test.mjs`（命中、干净项目、`references/` 跳过、strict 失败、Layer 0 error、回显脱敏）。
5. 版本升至 `3.31.0`（五处版本同步）。

## 非目标

- 不做内网 IP/邮箱/手机号等低置信度扫描；不做自动修复或密钥轮换；不提交版本控制。
