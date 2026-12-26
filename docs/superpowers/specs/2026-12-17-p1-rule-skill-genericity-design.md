# P1-7 规则型 skill 母版去项目耦合设计

> 日期：2026-12-17 · 变更：`bugfix-p1-rule-skill-genericity-001` · 依据：审核报告 P1-7

## 问题

- `java-transaction-management/references/transaction-rules.md:9-15` 与 `java-code-structure/references/structure-rules.md:9-15,75` 把模块映射写死为单一消费项目的 `foo-service` / `foo-dao` / `foo-manage` / `foo-merchant`。
- 标准库「通用母版」与单一项目耦合：其他项目按规则映射会被误导，且母版无法直接复用。
- 模板 `templates/minimal/docs/rules/README.md` 虽有覆盖层说明，但未给出模块代号映射示例。

## 决策

| 事项 | 结论 |
| --- | --- |
| 模块代号 | 母版统一使用通用代号：`svc` = 业务服务模块、`dao` = 数据访问模块、`ctl` = 接口/控制层模块、`lsn` = 事件监听模块 |
| 默认约定 | 未声明映射时按包名/类名默认约定判定（`service` / `dao`/`mapper` / `controller` / `listener`）；多模块项目按实际 controller 归属 |
| 项目映射 | 消费项目在覆盖层文件声明 `模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>`；映射只描述项目模块归属，不改变规则语义。写入契约 §2.1 与模板 README |
| 去项目化 | 两个母版 references 删除全部项目专有模块名；`ST-05` 反例改为通用的 `dao` 模块引用 `svc` 模块（底层反向依赖上层） |
| 规则版本 | TX/ST references 升至 `v1.1`（2026-12-17，模块映射通用化），在 `CHANGELOG.md` 记录（契约 §2.1 要求判定口径变更 bump 版本） |
| 防回归测试 | 新增 `tests/rule-skills-genericity.test.mjs`：断言母版 references 不含项目专有模块名、含可配置映射说明与 `v1.1`；模板含模块映射示例；契约 §2.1 含 `模块映射:` 约定 |

## 兼容性

- 不改变任何规则 ID、分级与判定语义，仅将模块归属描述通用化。
- `schemaVersion` 保持 `3.0.0`；不修改校验器逻辑；不提交版本控制。
