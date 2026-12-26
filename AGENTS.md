# AGENTS.md

> v3 当前入口（标准版本以 `VERSION` 为准）。契约：`ai-engineering-standards` → `contract/harness-contract.md`（本仓库即 Layer 0）

## Project

- 仓库：`ai-engineering-standards` — Layer 0 标准库 + 自举消费项目
- 作用：定义 Harness 契约、模板、`init` / `adopt` / `validate` 与技能分发；不是语言/框架规范百科
- 机器配置：[`.harness/project.yaml`](.harness/project.yaml)
- 变更工作区：[`changes/`](.harness/workspace/changes/README.md)（进行中）· `archive/`（已归档）
- 领域知识：[`docs/knowledge/README.md`](docs/knowledge/README.md) · 项目规则：[`docs/rules/README.md`](docs/rules/README.md) · 项目宪法：[`charter.md`](docs/rules/charter.md)
- 参考资料库：`docs/references/`（非 SSOT，仅内部学习参考；不构成契约/规则效力，见契约 §2.2）

## Commands

- 标准库自检：`node src/validate.mjs`
- 自举校验（消费侧）：`node src/validate.mjs --project . --strict`
- 全量测试：`node --test`
- 单测示例：`node --test tests/agents-md.test.mjs`
- 工具帮助：`node src/validate.mjs -h`

## Workflow

1. （方向不明时）先写 `explore.md`：问题 / 选项 / 约束 / 待决问题过一遍，人拍板后再动笔
2. 创建 change：`{type}-{slug}-{NNN}/`，从标准库 `templates/change/` 起草 proposal + tasks；proposal 验收标准用 `AC-<n>` 编号
3. 最小改动实现，勾选 tasks
4. verify 记录构建/测试证据，人工核查逐条引用 AC 编号；未验证不得声称通过
5. 归档：移入 `archive/` 并加 `{YYYYMMDD}-` 前缀；建议补 `retro.md`（含 AI 协作复盘 / 规则回写）
6. 有持久认知价值 → 合并进 `docs/knowledge/` 并登记“变更记录”
7. 契约 / 模板 / 校验器 / 版本号修订：先落 `docs/superpowers/specs/` 与 `plans/`，禁止事后补写（契约 §4.5）
8. 停止条件（`NEEDS_DECISION`，契约 §4.3）：歧义 / 改契约 / 高危操作 / 依赖与 CI 变更 / 连续两次修复无效 / 工具缺失 → 停下问人

## Rules

- 业务事实以代码与测试为准；勿将本文件当作需求文档。
- 工具规则扩展前须先修订 Layer 0 契约，禁止在项目内复制完整标准树。
- 变更产物写入所属 change 的 `artifacts/`，禁止散落 workspace 根；生成物只读，不手改。
- 契约、模板、校验器、skill 规则是 SSOT；`docs/references/` 仅参考，不得作为强制依据。

## Boundaries

- ✅ Always：改前读契约 / 模板 / 相关测试；最小改动；执行与改动匹配的验证并记录证据
- ⚠️ Ask first：修改契约 / 宪章、删除或覆盖文件、新增或升级依赖、改 CI / 发布、超出任务范围的批量改动
- 🚫 Never：提交或输出密钥 / 凭据 / 敏感信息；手改生成物；删除或弱化既有测试、跳过钩子或关闭检查规则以“通过”；未确认的破坏性 VCS 操作；在项目内复制标准树

## Map

- 契约：[harness-contract.md](contract/harness-contract.md) · [adoption-contract.md](contract/adoption-contract.md) · [migration-guide.md](contract/migration-guide.md) · [system-design](contract/harness-system-design.md)
- 模板：[templates/change/](templates/change/)（变更单元）· [templates/minimal/](templates/minimal/)（消费项目骨架）· [templates/bootstrap/](templates/bootstrap/) · [templates/adapters/](templates/adapters/)
- 规则与知识：[docs/rules/README.md](docs/rules/README.md) · [charter.md](docs/rules/charter.md) · [docs/knowledge/README.md](docs/knowledge/README.md)
- 技能分发：[.trae/skills/](.trae/skills/) · 测试：[tests/](tests/)（`node --test`）

## Layer 0 特有

- 契约修改走 spec → plan → 分 Phase 实施（产物在 `docs/superpowers/`）
- `node src/validate.mjs`（layer0 自检）与 `node src/validate.mjs --project . --strict`（自举校验）均须通过
