# Retro — feature-agents-md-safety-floor-001

## 做得好的

- 先落 spec → plan → change（proposal/design/tasks）再实施，契约、模板、校验器、测试与文档一次成组同步，避免契约与实现漂移。
- 校验逻辑抽为 `src/lib/agents-md.mjs` 与 `src/lib/markdown-links.mjs`，`validate` 与 `adopt` 预检同源，避免两处实现分叉。
- 新规则统一为 warning 级（`--strict` 失败）并设日期祖父口径，既提高下限又保护只读历史归档。

## 踩坑

- 新增 verify 结构检查时发现既有单测夹具的 verify 缺 `## 结论`，且“待验证”用例通过追加第二个 `## 结论` 构造；统一为合法 fixture 后用替换方式构造负向样例，避免取到第一个结论段。
- 归档校验若无祖父边界会让历史归档（3 个旧 change 未勾选任务、4 个旧 verify 无 `## 结论`）导致自举 `--strict` 失败；改为按归档目录日期前缀 `20261226` 生效。

## 改进项

- [x] 已落地：将 AGENTS.md 规格、verify/tasks 底线、文档死链与适配层扩容机器化，并登记契约 §12。
- [ ] 后续：评估把 `DOC_DEAD_LINK` / 索引一致性扩展为可选的 `--garden` 汇总指标，供多项目巡检使用。

## AI 协作复盘 / 规则回写

| 触发（卡壳 / 被纠错 / 重复错误） | 根因 | 回写目标（AGENTS.md / docs/rules / 校验器 / lint） | 状态 |
| --- | --- | --- | --- |
| 历史归档格式差异导致新检查误伤自举 strict | 新规则缺少生效边界 | 契约 §4.4 + `SAFETY_FLOOR_EFFECTIVE_DATE` + 测试用例 | 已回写 |
| verify 标题若带后缀会漏匹配 | 模板与 `extractSection` 精确标题约定不一致 | `templates/change/verify.md` 保持精确 `## 人工核查`/`## 结论`，本次 verify 按精确标题编写 | 已回写 |

## 知识回流

| 条目 | 目标 knowledge 文档 | 状态 |
| --- | --- | --- |
| 本变更不新增领域知识；流程/契约认知已写入 `contract/harness-contract.md`、`docs/superpowers/specs/`、`retro.md` | — | 不适用 |
