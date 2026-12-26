# P2-14 参数注入与提示注入边界实施计划

> 设计依据：`docs/superpowers/specs/2026-12-17-p2-prompt-injection-boundary-design.md`

- [x] `templates/bootstrap/prompts/COORDINATOR.md` 新增不可信数据边界与确认门
- [x] `.trae/skills/java-code-review/SKILL.md` 补不可信数据/确认约束
- [x] `.trae/skills/harness-vcs/SKILL.md` 补信任边界与确认门
- [x] `tests/skills-contract-alignment.test.mjs` 新增 1 用例
- [x] 版本升 `3.21.0` 并同步五处版本文件
- [x] 三项门禁、verify、归档并复验
