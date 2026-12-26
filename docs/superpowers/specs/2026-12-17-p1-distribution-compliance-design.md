# P1-13 公开分发合规与内部信息脱敏设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P1-13
> 用户决策：无许可第三方规范「删除并改链接索引」；内部信息「全部当前文本脱敏」。仓库历史旧提交不在本次自动改写范围。

## 1. 问题

- **许可合规**：`docs/references/coding-standards/` 中 `baidu/`（36 文件）与 `huawei/`（1 文件）无独立许可文件，根 `LICENSE` 为 MIT，公开仓库随附存在版权/许可边界风险。
- **内部信息**：本地绝对路径、用户名、内部项目代号/模块名散落在 `examples/pilot/`、`CHANGELOG.md`、`contract/`、`docs/superpowers/`、`.harness/workspace/` 与部分测试中；部分历史文件名与示例目录名本身含内部代号。

## 2. 方案

### 2.1 许可处置

- 删除 `docs/references/coding-standards/baidu/` 与 `huawei/` 目录（不再随仓库分发）。
- `docs/references/coding-standards/README.md`：总目录保留 baidu/huawei 行但本地路径列改为「不再随仓库分发（见官方来源）」，目录树移除对应节点，各厂商收录说明与采集记录追加 2026-12-17 整改说明。
- `docs/references/coding-standards/coding-agent-guidelines.md`：3 处本地相对链接改为官方来源链接（ecomfe/spec 仓库、华为云 CodeArts Check 文档），并标注需自行从官方渠道获取。
- 根 `README.md` 与 `contract/harness-contract.md` §2.2：明确参考资料库仅限内部学习参考、不得再分发，无许可/未授权第三方文本不随仓库分发，仅保留官方来源链接。

### 2.2 脱敏映射（当前文本）

| 类别 | 原值 | 占位/匿名值 |
| --- | --- | --- |
| 标准库本地路径 | 本地盘符项目路径（含 `-r0-pilot`） | `<standards-checkout>` |
| SVN 本地路径 | 含内部目录的 SVN 路径 | `<svn-workspace>` |
| 示例业务仓路径 | 示例项目本地路径 | `<demo-workspace>` |
| 临时目录 | 用户临时 fixture 路径 | `<tmp>/pilot-fixture` |
| 用户主目录技能路径 | 本地 `.trae-cn/skills/` | `<user-home>/.trae-cn/skills/` |
| 内部项目代号 | 三个迁移项目代号（含分支名） | `Project-A` / `Project-B` / `Project-C` |
| 示例项目名 | 带内部代号的 pilot 目录/ID | `demo-app` / `demo-pilot` / `Demo App` |
| 内部业务模块名 | 消费项目专有模块命名 | `foo-service` / `foo-dao` / `foo-manage` / `foo-merchant` |

- 不替换：SVN revision 号（匿名数字）、GitHub 公开仓库地址、第三方许可文件内容。
- 重命名：
  - 三份历史复盘文件重命名为匿名名：`docs/superpowers/retros/2026-10-17-project-b-migration-retro.md`、`2026-10-17-project-c-migration-retro.md`、`2026-10-17-project-a-pilot-retro.md`（原文件名含内部代号，已移除）
  - pilot 示例目录重命名为 `examples/pilot/demo-app/`
  - 同步更新所有引用链接。

### 2.3 自动化守卫

新增 `tests/distribution-compliance.test.mjs`：

- 无许可厂商目录 `baidu/`、`huawei/` 不存在；
- 参考库 README 含官方链接与「不再随仓库分发」标注；根 README 与契约 §2.2 含非再分发声明；
- `examples/pilot/demo-app` 存在且旧目录不存在；示例 JSON 与关键文档无 Windows 盘符绝对路径、无本地用户目录路径；
- 匿名化后的三份复盘文件存在，`docs/superpowers/retros/` 文件名不含旧代号（以正向检查匿名文件名集合实现，不在测试中写入敏感字面量）。

## 3. 边界与非目标

- 不改写 Git 历史旧提交（需人工 rewrite history，另行处理）。
- 不修改第三方许可文件（alibaba/google/tencent）内容。
- 不处理其余 P2 项；不提交版本控制。

## 4. 风险

- 历史复盘/归档为过程证据，脱敏会降低与当时本地环境的逐字可复现性，但语义、revision 号与结论保持不变。
- 重命名文件后旧链接（若外部引用）会失效；仓库内引用已同步更新。
- 新增合规测试不得写入敏感字面量，避免测试本身成为泄漏面。
