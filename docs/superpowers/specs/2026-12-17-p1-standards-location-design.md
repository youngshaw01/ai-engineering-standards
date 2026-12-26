# P1-9 消费项目标准库本地路径（standards.location）设计

> 日期：2026-12-17 · 变更：`bugfix-p1-standards-location-001` · 依据：审核报告 P1-9

## 问题

- `templates/minimal/AGENTS.md`、`.harness/workspace/changes/README.md`、`templates/bootstrap/prompts/COORDINATOR.md` 要求从标准库读取 `contract/`、`templates/change/`、`templates/bootstrap/` 等资产。
- `.harness/project.yaml` 只记录 `standards.repository`（固定名称）与 `standards.version`，没有本地路径；Agent 在消费项目中无法定位标准库工作副本，容易猜测路径或报错。
- 没有约定「路径未知先问用户」的兜底行为。

## 决策

| 事项 | 结论 |
| --- | --- |
| 配置字段 | `standards.location`（可选 string，minLength 1），记录标准库本地工作副本路径；不加入 `required`，保持存量 v3 项目兼容 |
| 生成规则 | `src/lib/template.mjs` 生成 `STANDARDS_LOCATION`：优先环境变量 `AI_ENGINEERING_STANDARDS_HOME`；否则取标准库相对消费项目的路径（不越盘/可相对），无法相对时取标准库绝对路径；统一正斜杠 `/` 避免 YAML 转义问题 |
| 模板 | `templates/minimal/.harness/project.yaml` 增加 `location: "{{STANDARDS_LOCATION}}"`；`src/init.mjs` / `src/adopt.mjs` 经 `applyTemplates` 自动写入 |
| 提示词兜底 | `templates/minimal/AGENTS.md`、`.harness/workspace/changes/README.md`、`.harness/README.md`、`templates/bootstrap/prompts/COORDINATOR.md` 写明：标准库路径以 `.harness/project.yaml` 的 `standards.location` 为准；缺失、无法解析或路径不存在时**先问用户**，禁止猜测路径 |
| 自举项目 | 标准库自身 `.harness/project.yaml` 记录 `location: "."`（相对本仓库根） |
| 契约/文档 | 契约 §7 `.harness/project.yaml` 职责补充 `standards.location`（可选，本地路径）；schema 增加字段与说明 |
| 防回归测试 | 新增 `tests/standards-location.test.mjs`：schema 含可选 `location`；init/adopt 生成非空 `location` 且无未替换模板变量；模板与 COORDINATOR 含 `standards.location` 与「先问用户」；缺少 `location` 的旧项目仍可校验通过 |

## 兼容性

- `schemaVersion` 保持 `3.0.0`；`standards.location` 可选，旧消费项目无需改动。
- 生成路径为本机路径（正斜杠）；换机器或路径变化时由提示词兜底提示先问用户，不自动探测文件系统。
- 不提交版本控制。
