# ai-engineering-standards

**Harness Runtime Contract（R0）** 标准库：定义 Agent 接入项目的可验证最小形状（`contract/`），提供 `init` / `adopt` / `validate` 生成与**独立**校验消费项目 `.harness/`。

本仓库**不是**语言/框架规范百科；领域规范只以 §2.1 登记的**规则型 skill 包**形式进入 `.trae/skills/`，用于分发给消费项目引用，不构成并列契约体系（见 `contract/harness-contract.md` §2.1）。

`docs/references/` 为外部厂商规范的**非 SSOT 参考资料库**：仅限内部学习参考，**不得对外分发或再分发**，不构成契约、模板或规则型 skill 的规范效力（见 `contract/harness-contract.md` §2.2）；无独立许可的第三方规范不随本仓库分发，仅保留官方来源链接。示例与历史记录中的本地路径、用户名与内部项目代号已脱敏为占位符或匿名代号。

v1 全量实现已退出运行路径；只读封板：`git checkout v1-sealed-20261013` 或分支 `sealed/v1-full`。

**R0 非目标**：不生成 `governance/`、`knowledge/`、`workflows/`、`checks/` 等 Runtime Layout 目录；不维护多工具适配器树。

## 解决什么问题

- 为新仓库生成最小 `.harness/project.yaml` + `AGENTS.md` + `workspace/`  
- 为已有仓库 **保守接入**（冲突则跳过，不覆盖业务目录）  
- 用 **独立校验器** 验证结构，不依赖生成器自证  

## 要求

- Node.js 18+（仅标准库工具链；消费项目无运行时依赖）  
- Git 或 SVN 工作副本（`vcs` 字段；存在 `.svn/` 时默认 `svn`，**无** `.git`/`.svn` 时默认 `git`——仅为字段默认值，**不表示**工具已确认目录是 Git 工作副本）

## 新项目

```bash
git clone https://github.com/youngshaw01/ai-engineering-standards.git
cd your-empty-repo
node /path/to/ai-engineering-standards/src/init.mjs \
  --project . \
  --project-id my-app \
  --display-name "My App"
node /path/to/ai-engineering-standards/src/validate.mjs --project .
```

## 已有项目（接入）

```bash
# 预览
node /path/to/ai-engineering-standards/src/adopt.mjs --project . --dry-run

# 执行（遇冲突退出码 2；遇 v1 残留退出码 3，需 --acknowledge-legacy）
node /path/to/ai-engineering-standards/src/adopt.mjs --project .
```

- `init` / `adopt` / `adopt --dry-run` 的 JSON 输出含 `preflight.thickAiRules`：预先列出已有厚 AI 规则适配层文件（`AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md`）将在 `validate` 触发的 `REDLINE_THICK_AI_RULES`，并附整改指引与薄指针模板片段（`templates/adapters/thin-ai-rules.md`）；`preflight.agentsMd` 复用 `validate` 同源检查列出已有 `AGENTS.md` 的缺口（缺失章节 / 校验命令 / 超长 / 死链）。`adopt` 不自动改写这些文件，也不因预检改变退出码。

## 技能接入（`.trae/skills/`）

标准库 `.trae/skills/` 是技能分发目录（契约 §2.1）；消费项目按客户端机制安装或链接所需 skill 到本机 skills 目录，**不把技能正文复制进项目仓库**（仓库为唯一源头，无自动同步脚本）：

| 类型 | 包 | 正文位置 | 消费方式 |
| --- | --- | --- | --- |
| 流程型 | `harness-adopt` / `harness-change` / `harness-flow` / `harness-vcs` | `contract/`（skill 为薄指针） | 加载后按指针阅读契约正文，skill 内不复制契约条款 |
| 规则型 | `java-code-structure` / `java-transaction-management` / `java-code-review` | 各包自身 `references/`（`ST`/`TX`/`RV` 稳定编号 + 版本头） | 加载母版规则；项目差异走薄覆盖层，不整包复制正文 |

- **薄覆盖层**：项目差异写入 `docs/rules/detail/<主题>.md`，文件内声明 `覆盖规则: <ID 清单>`（可选 `模块映射: svc=...; dao=...; ctl=...; lsn=...`），仅替代指定母版规则；未声明时继续使用母版。生效规则集 = `母版全集 − 被覆盖规则 + 覆盖层新增条款`。示例见 `templates/minimal/docs/rules/README.md`。
- **审核入口**：`java-code-review` 是唯一审核入口（流程、六维覆盖、证据与报告质量）；`java-code-structure` 只提供 ST 规则，`java-transaction-management` 只提供 TX 规则；加载专项 references 不等于启动第二套审核流程。
- **红线 1**：禁止在项目内复制标准库契约/规则树，禁止整包复制规则型 skill 的 `references/` 正文；覆盖层只写项目差异。
- **扩展纪律**：新增语言专项 skill 须先在契约 §2.1 登记名称、职责与规则编号前缀；判定口径变更须 bump 该 skill 版本并在 `CHANGELOG.md` 记录，不得静默改语义。

## 校验

```bash
# 标准库自检
node src/validate.mjs

# 消费项目（--strict 将 warning 视为失败；建议作为合入门禁）
node src/validate.mjs --project /path/to/repo --strict
```

## 通用 AGENTS.md 与安全编辑底线（v3.32+）

- `init` / `adopt` 生成的 `AGENTS.md` 为标准骨架：身份与入口声明、`## Commands`（含 `validate.mjs --project . --strict` 校验命令）、`## Workflow`、`## Boundaries`（Always / Ask first / Never）、`## Map`；并生成 `docs/rules/charter.md` 起始项目宪法（已有文件跳过，不覆盖）。
- `validate --project` 新增 warning 级检查（`--strict` 失败）：
  - `AGENTS_MISSING_SECTION` / `AGENTS_VALIDATE_CMD_MISSING` / `AGENTS_TOO_LONG`（>120 行）/ `AGENTS_LINK_DEAD`（根与嵌套 `AGENTS.md` 均查长度与死链）；
  - `VERIFY_CONCLUSION_MISSING` / `VERIFY_EVIDENCE_MISSING`（进行中或归档日期前缀 ≥ `20261226` 的 change）；`ARCHIVE_TASKS_UNCHECKED`（同范围归档 change）；
  - `DOC_DEAD_LINK`（`README.md`、`docs/knowledge/`、`docs/rules/` 的相对 markdown 链接）；AI 适配层红线 2 扩展至 `GEMINI.md` 与 `.github/copilot-instructions.md`。
- `--garden` 新增 `GARDEN_RETRO_AI_REVIEW_MISSING`（archived change 的 `retro.md` 缺 `## AI 协作复盘`）。
- **大项目 / monorepo**：按需为模块建立嵌套 `AGENTS.md`（只追加局部规则、不重复根，粒度以顶层 app/package/service 为主）；建立判据、写法与冲突处理见契约 §8.1，可复制模板 `templates/nested/AGENTS.md`（`init`/`adopt` 不自动生成）。
- 升级步骤见 `contract/migration-guide.md` §4。

## 参数与退出码

| 工具 | 参数 |
| --- | --- |
| `init` | `--project <dir>`、`--project-id <id>`、`--display-name <name>`、`--vcs git\|svn`、`--dry-run`、`--force`、`-h/--help` |
| `adopt` | 同 `init`，另支持 `--acknowledge-legacy` |
| `validate` | `--project <dir>`、`--strict`、`--report json\|text`、`--garden`、`-h/--help` |

- 各工具仅接受自己的参数白名单；未知参数或跨工具参数返回 `INVALID_ARGS`（退出码 1），不写盘。
- `init`/`adopt` 写盘前校验 `--project-id`（`^[a-z0-9][a-z0-9-]{0,62}$`）与 `--display-name`（非空、单行）；`displayName` 中的 `"` / `\` 会转义后写入 `project.yaml`。
- `-h`/`--help` 输出该工具用法（含参数与退出码）并退出 0。

| 退出码 | 含义 |
| --- | --- |
| 0 | 成功；`-h/--help` 输出用法 |
| 1 | 参数非法（`INVALID_ARGS`）、模板目标路径存在 symlink/junction 或越界（`UNSAFE_PATH`），或 `validate` 校验失败 |
| 2 | 存在冲突文件且未 `--force`（`CONFLICT_EXISTS`） |
| 3 | 存在 v1 残留且未 `--acknowledge-legacy`（仅 `adopt`） |
| 4 | `.git` 与 `.svn` 并存，需显式 `--vcs`（`AMBIGUOUS_VCS`） |

## 升级

1. 拉取新版本 `ai-engineering-standards`，阅读 `CHANGELOG.md` 与 `contract/harness-contract.md`。  
2. `adopt --dry-run` 查看将写入的文件。  
3. 不自动覆盖已有 `AGENTS.md` / `project.yaml`；人工合并后 `validate --strict`。

## 测试

```bash
node --test
```

`node --test` 自动发现 `tests/` 下的测试文件（Node 18+，不依赖 Shell 展开 glob）。

## 仓库布局

见 [`contract/harness-contract.md`](contract/harness-contract.md) §2。

## License

MIT — [LICENSE](LICENSE)
