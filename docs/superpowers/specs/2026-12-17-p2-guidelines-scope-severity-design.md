# P2-5 参考规范适用范围与审核分级口径对齐设计

> 日期：2026-12-17 · 依据：审核报告 `docs-standards-adversarial-review-001` P2-5

## 问题

`coding-agent-guidelines.md` 作为参考规范，将语言/技术栈特定条款（Unix LF、建表三字段、`src/test/java` 等）写成未限定范围的 MUST；§5.4 Critical 含「或可利用安全漏洞」，与规则型 skill `java-code-review` 的 RV-03（Critical = 明确触发条件下导致功能失效或数据不一致）不一致。

## 方案

1. §4 增加「适用范围标注」：明确语言/技术栈特定条款仅适用对应栈、未限定者为跨栈通用，MUST 仅经项目采纳后生效。
2. §4.2：LF 条款标注跨栈通用且以项目 `.gitattributes`/格式化配置/平台脚本为准。
3. §4.7 标题标注「MySQL / MyBatis 基线」，并说明其他数据库/ORM 按同等原则映射、项目规则可覆盖。
4. §4.8：测试目录改为「项目标准测试目录（Java 为 `src/test/java`，其他语言按项目约定）」。
5. §5.4：Critical 改为「明确触发条件下导致功能失效或数据不一致（安全漏洞按实际影响定级）」，并注明与 `java-code-review` RV-03 的口径差异以 RV-03 为准。
6. `tests/contract.test.mjs` 新增 1 用例锁定上述措辞；版本 `3.26.0`（五处版本文件同步）。

## 非目标

- 不改 `docs/references/` 的 non-normative 定位；不修改 `.trae/skills/java-code-review/references/review-rules.md`；不处理 P2-6 及以后项。
