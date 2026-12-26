# AGENTS.md — {{PROJECT_DISPLAY_NAME}}

> v3 通用入口（标准版本以标准库 `VERSION` 为准）。契约：标准库 `contract/harness-contract.md`。本文件只做地图：命令、不变量、边界与指向；不写仓库概览/长教程。

## Project

- 项目：`{{PROJECT_ID}}` — {{PROJECT_DISPLAY_NAME}}
- 技术栈：（填写：语言 / 框架 / 版本 / 包管理器）
- 机器配置：[`.harness/project.yaml`](.harness/project.yaml)；标准库本地路径见 `standards.location`（缺失、无法解析或路径不存在时**先问用户**，禁止猜测）
- 变更工作区：[`changes/`](.harness/workspace/changes/README.md)（进行中）· `archive/`（已归档）
- 领域知识：[`docs/knowledge/README.md`](docs/knowledge/README.md) · 项目规则：[`docs/rules/README.md`](docs/rules/README.md) · 项目宪法：[`charter.md`](docs/rules/charter.md)

## Commands

- 安装：（填写：如 `pnpm install`）
- 构建：（填写：带完整命令与参数）
- 单元测试：（填写：如 `pnpm test` / `pytest -v`）
- lint / 类型检查：（填写）
- 项目校验门禁（合入/归档前必须通过）：`node {{STANDARDS_LOCATION}}/src/validate.mjs --project . --strict`

## Workflow

1. （方向不明时）先写 `explore.md`：问题 / 选项 / 约束 / 待决问题，人拍板后再动笔
2. 创建 change：`{type}-{slug}-{NNN}/`（`.harness/workspace/changes/`），从标准库 `templates/change/`（路径见 `standards.location`；缺失或不存在时先问用户）起草 proposal + tasks；proposal 验收标准用 `AC-<n>` 编号
3. 最小改动实现，勾选 tasks
4. verify 记录实际执行的构建/测试证据（`## 结论` 与每个 AC 行的结论/证据不得为空），人工核查逐条引用 AC 编号；未验证不得声称通过
5. 归档：移入 `.harness/workspace/archive/` 并加 `{YYYYMMDD}-` 前缀；建议补 `retro.md`（含 AI 协作复盘 / 规则回写）
6. 有持久认知价值 → 合并进 `docs/knowledge/` 并登记“变更记录”
7. 遇到歧义 / 改契约或宪章 / 高危操作 / 依赖与 CI 变更 / 连续两次修复无效 / 工具缺失：停下并写 `NEEDS_DECISION`（契约 §4.3）

## Rules

- 业务事实以代码与测试为准；勿将本文件当作需求文档。
- 工具规则扩展前须先修订标准库契约，禁止在项目内复制完整标准树。
- 变更产物写入所属 change 的 `artifacts/`，禁止散落 workspace 根；生成物只读，不手改。
- 项目特有规则只写 `docs/rules/`（母版规则用 `docs/rules/detail/` 薄覆盖层）；领域知识写 `docs/knowledge/`。
- 只写非显而易见的约束：勿在本文件复制契约正文、仓库概览、目录清单或长教程。

## Boundaries

- ✅ Always：先读目标文件与相关测试/文档；最小改动；执行与改动匹配的验证并记录证据；命令未知先查 README/配置
- ⚠️ Ask first：修改契约/项目宪章、数据库/迁移/CI/部署/公共 API、新增或升级依赖、删除或覆盖文件、超出任务范围的批量改动
- 🚫 Never：提交或输出密钥/凭据/个人敏感信息；手改生成物；删除或弱化既有测试、跳过钩子或关闭检查规则以“通过”；未确认的破坏性 VCS 操作；在项目内复制标准树

## Map

- 配置与工作区：[`.harness/project.yaml`](.harness/project.yaml) · [`.harness/README.md`](.harness/README.md) · [`changes/README.md`](.harness/workspace/changes/README.md)
- 规则与知识：[`docs/rules/README.md`](docs/rules/README.md) · [`charter.md`](docs/rules/charter.md) · [`docs/knowledge/README.md`](docs/knowledge/README.md)
- 标准库（本地路径见 `standards.location`）：`contract/harness-contract.md`、`templates/change/`、`templates/nested/AGENTS.md`（大项目模块级按需）、`.trae/skills/`

## Gotchas

- （最多 5 条：踩过的坑、工具怪癖、非显而易见约定；没有就删除本节）
