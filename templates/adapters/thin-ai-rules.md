# AI 规则适配层（薄指针，≤60 行）

> 本文件只做指针，不复制规则正文（契约 §6 红线 2）。适用于 `AI_RULES.md` / `.cursorrules` / `.windsurfrules` / `CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md`；项目特化规则见 `docs/rules/`，通用规则以标准库契约为准。

- 入口与工作流：见 `AGENTS.md`
- 机器配置：`.harness/project.yaml`（标准库本地路径见 `standards.location`）
- 标准库契约：`contract/harness-contract.md`
- 项目特化规则：`docs/rules/`（含 `charter.md` 项目宪法，推荐）
- 领域知识：`docs/knowledge/`

## 约定

- 本文件保持 ≤60 行，只放路径指引与不可协商的入口提示。
- 不在此处复制 L0–L5 规则正文或标准库规范树。
- 路径未知（`standards.location` 缺失、无法解析或路径不存在）时先问用户，禁止猜测。
