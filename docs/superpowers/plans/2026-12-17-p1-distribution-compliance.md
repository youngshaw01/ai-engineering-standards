# P1-13 公开分发合规与内部信息脱敏实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p1-distribution-compliance-design.md`

## Phase 1：许可合规整改

- [x] 删除 `docs/references/coding-standards/baidu/`（36 文件）与 `huawei/`（1 文件）。
- [x] 更新 `docs/references/coding-standards/README.md`：baidu/huawei 改为官方来源链接并标注「不再随仓库分发」，目录树移除对应节点，采集记录追加整改行。
- [x] 更新 `docs/references/coding-standards/coding-agent-guidelines.md` 3 处本地链接为官方链接。
- [x] 更新 `contract/harness-contract.md` §2.2 与根 `README.md` 分发/再分发限制声明。

## Phase 2：当前文本脱敏与重命名

- [x] 按设计映射替换本地路径、用户名、内部项目代号与模块名（examples、CHANGELOG、contract、docs/superpowers、.harness/workspace、tests 等）。
- [x] 重命名 3 份含内部代号的历史复盘文件与 pilot 示例目录（`examples/pilot/demo-app/`），同步引用。
- [x] 全仓扫描确认无敏感模式残留（排除待删除的 baidu/huawei 与第三方许可文件）。

## Phase 3：守卫测试与版本同步

- [x] 新增 `tests/distribution-compliance.test.mjs`。
- [x] 版本同步 `3.14.0`：`VERSION`、契约版本头、`.harness/project.yaml`、`CHANGELOG.md`、`docs/rules/charter.md`。

## Phase 4：验证与归档

- [x] 运行 `node src/validate.mjs`、`node src/validate.mjs --project . --strict`、`node --test`。
- [x] 编写 verify.md（逐条引用 AC），归档至 `.harness/workspace/archive/20261217-bugfix-p1-distribution-compliance-001/` 并复跑三项门禁。
