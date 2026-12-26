# Proposal — bugfix-p1-rule-skill-genericity-001

> 状态：accepted · 创建日期：2026-12-17
> 依据：`docs-standards-adversarial-review-001` 审核报告 P1-7
> 设计依据：`docs/superpowers/specs/2026-12-17-p1-rule-skill-genericity-design.md`

## Why

- 规则型 skill 母版硬编码单一消费项目的模块名：`transaction-rules.md:9-15` 与 `structure-rules.md:9-15,75` 写死 `foo-service` / `foo-dao` / `foo-manage` / `foo-merchant`。
- 标准库通用母版与单一项目耦合，其他项目按规则映射会被误导。
- 模板缺少模块映射示例，项目无从声明自身模块归属。

## What Changes

- `.trae/skills/java-transaction-management/references/transaction-rules.md`：
  - 模块代号改为通用语义（`svc`=业务服务模块、`dao`=数据访问模块、`ctl`=接口/控制层模块、`lsn`=事件监听模块）。
  - 判定依据改为默认约定，并说明项目实际模块名以覆盖层 `docs/rules/detail/java-transaction.md` 的 `模块映射:` 为准。
  - 版本头升至 `v1.1`（2026-12-17）。
- `.trae/skills/java-code-structure/references/structure-rules.md`：
  - 模块识别同样通用化，覆盖层指向 `docs/rules/detail/java-structure.md`。
  - `ST-05` 反例改为通用的 `dao` 模块引用 `svc` 模块。
  - 版本头升至 `v1.1`（2026-12-17）。
- `contract/harness-contract.md` §2.1：补充规则型 skill 通用模块代号默认约定与 `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>` 覆盖层声明语法。
- `templates/minimal/docs/rules/README.md`：增加「模块代号映射示例」与示例声明。
- 新增 `tests/rule-skills-genericity.test.mjs`：断言母版无项目专有模块名、含默认约定与可配置映射说明、版本 `v1.1`；模板含映射示例；契约 §2.1 含 `模块映射:` 约定。
- 版本同步 `3.8.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`；补 spec/plan。

## Out of Scope

- 不处理 P1-8..P1-13 与全部 P2。
- 不修改任何规则 ID、分级、判定语义；不修改校验器逻辑与 `schemaVersion`（保持 `3.0.0`）。
- 不提交版本控制（commit/push）。

## 验收标准

- [x] AC-1：`transaction-rules.md` 与 `structure-rules.md` 不再出现任何项目专有模块名（`foo-service` / `foo-dao` / `foo-manage` / `foo-merchant`）；模块代号使用通用语义与默认约定，并声明项目实际映射以覆盖层 `模块映射:` 为准；`ST-05` 反例通用化；两份 references 版本头为 `v1.1`。
- [x] AC-2：契约 §2.1 写明通用模块代号默认约定与 `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>` 声明语法；`templates/minimal/docs/rules/README.md` 增加模块映射示例。
- [x] AC-3：新增 `tests/rule-skills-genericity.test.mjs` 覆盖无项目专有标识、可配置映射、版本 `v1.1`、模板示例与契约约定，并全部通过。
- [x] AC-4：`VERSION` / 契约版本头 / `.harness/project.yaml` 同步 `3.8.0`；CHANGELOG 与 charter 记录本次变更；spec/plan 存在；未提交版本控制。
- [x] AC-5：`node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test tests/*.test.mjs` 均退出码 0；verify.md 逐条引用 AC-1..AC-5 并记录实际输出。

## Impact

- 母版规则可适用于任意 Java 多模块项目，项目通过覆盖层声明实际模块映射即可；规则编号与判定口径不变。
