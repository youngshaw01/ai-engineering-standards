# P1-2 自举消费例外设计

> 日期：2026-12-17 · 变更：`bugfix-p1-bootstrap-boundary-001` · 依据：审核报告 P1-2

## 问题

- `contract/harness-contract.md` §2 禁止 Layer 0 根目录出现 `.harness/`，而本仓库自举为 v3 消费项目：`AGENTS.md` 要求 `--project . --strict` 通过，`src/lib/paths.mjs` 的 `CONSUMER_REQUIRED` 要求 `.harness/project.yaml`、`.harness/README.md`、`workspace/` 等存在。
- 契约口径与自举事实冲突；需在契约中明确例外与检查边界，并让校验器显式实现。

## 决策

选择「在契约 §2 增加自举消费例外并在校验器显式实现」，不迁出 `.harness/`。

### 契约（§2 / §2.3 / §12）

- §2 禁止条款改为：禁止 Layer 0 根目录出现从其他项目复制的 `.harness/` 元副本、`archive/`、v1 章节目录作为活动实现；自举消费例外见 §2.3。
- 新增 §2.3「自举消费例外（Layer 0 self-hosting）」：
  - 允许 `.harness/` 仅作为自举元数据存在，且必须包含 `.harness/project.yaml` 作为自举标记。
  - 缺少标记时 Layer 0 自检报 error `LAYER0_SELF_HOSTING_INVALID`。
  - 自举 `.harness/` 只承载消费侧元数据与 `workspace/` 变更产物；§3.3 禁止路径（`.harness/rules/`、`.harness/skills/` 等）仍禁止，红线 1 仍扫描 `.harness/`。
  - 检查边界：Layer 0 自检负责 §2 布局、skill 结构、红线 1/2 与自举标记；消费结构由 `validate.mjs --project . --strict` 独立校验（§3）。
- §12 Layer 0 error 增补 `LAYER0_SELF_HOSTING_INVALID`。

### 校验器

- `src/lib/paths.mjs`：
  - `LAYER0_SELF_HOSTING_DIR = ".harness"`
  - `LAYER0_SELF_HOSTING_MARKER = ".harness/project.yaml"`
- `src/lib/layer0.mjs`：
  - 若 `.harness` 存在且含 `project.yaml` → 视为自举消费例外（不报 finding）。
  - 若 `.harness` 存在但缺 `project.yaml`（或非目录）→ error `LAYER0_SELF_HOSTING_INVALID`。
  - 返回对象增加 `selfHosting: boolean`，便于测试与显式表达。
  - 消费结构校验不并入 Layer 0 自检（保持边界）。

### 测试

- `tests/layer0-layout.test.mjs`：
  - `.harness/` 含 `project.yaml` → 无 `UNREGISTERED_LAYER0_DIR`/`LAYER0_SELF_HOSTING_INVALID`，`selfHosting === true`。
  - `.harness/` 无 `project.yaml` → `LAYER0_SELF_HOSTING_INVALID`。
- `tests/contract.test.mjs`：
  - 契约含 §2.3、自举消费例外、`LAYER0_SELF_HOSTING_INVALID`。

## 兼容性

- `schemaVersion` 不变（`3.0.0`）；消费项目零改动。
- 真实 Layer 0 仓库已含 `.harness/project.yaml`，校验保持通过；无 `.harness/` 的临时测试根目录不触发新检查。
