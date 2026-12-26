# 大厂代码开发规范资料库

本目录用于集中存放从各厂商**官方渠道**获取的代码开发规范，供团队制定/对齐编码规范时参考。

- 采集日期：2026-12-16
- 采集原则：只收录可追溯到官方仓库、官网或官方文档的版本；第三方转载、来源不明的 PDF 不收录
- 使用边界：文档版权归原厂商所有，仅作内部学习与工程参考，**不得对外分发或再分发**；无独立许可的第三方内容不再随本仓库分发（仅保留官方来源链接，需自行从官方渠道获取）。本目录为**非 SSOT 参考资料库**（见 `contract/harness-contract.md` §2.2），不构成契约/规则效力，正式落地以本项目 `docs/rules/` 中的规则为准

**提炼产物**：[Coding Agent 代码开发与审核规范](coding-agent-guidelines.md) —— 以上述大厂规范为基座，提取形成面向 coding agent 的开发/审核操作性规范（含检查清单、分级标准、输出契约与来源映射）。其中的 MUST/SHOULD/MAY 仅为参考强度，须经项目规则或规则型 skill 采纳后才生效。

## 总目录

| 厂商 | 规范 | 语言/范围 | 版本/说明 | 本地路径 | 官方来源 | 许可/版权 |
| --- | --- | --- | --- | --- | --- | --- |
| 阿里巴巴 | Java 开发手册（黄山版） | Java | 黄山版（官方仓库标注 2022.2.3 发布） | [alibaba/Java开发手册(黄山版).pdf](alibaba/Java开发手册(黄山版).pdf) | [alibaba/p3c](https://github.com/alibaba/p3c) | Apache-2.0（见 [p3c-LICENSE.txt](alibaba/p3c-LICENSE.txt)） |
| 阿里巴巴 | 前端规约（f2e-spec） | JavaScript / TypeScript / React / Node / HTML / CSS / 工程规范 | 官方主干快照，含中英文对照 | [alibaba/f2e-spec-docs](alibaba/f2e-spec-docs/README.zh.md) | [alibaba/f2e-spec](https://github.com/alibaba/f2e-spec) | MPL-2.0（见 [f2e-spec-LICENSE](alibaba/f2e-spec-LICENSE)） |
| 百度 | 前端代码规范（ecomfe/spec） | JavaScript / ESNext / React / HTML / CSS / Less / 模块与目录规范 | 各规范按仓库内标注版本（如 JS 1.3、HTML/CSS 1.2） | 不再随仓库分发（见官方来源） | [ecomfe/spec](https://github.com/ecomfe/spec) | 版权归百度 EFE 团队，仓库未附独立 LICENSE 文件；2026-12-17 起不随本仓库分发 |
| 腾讯 | 代码安全指南（secguide） | Java / C/C++ / Go / Python / JavaScript 安全编码 | 官方主干快照 | [tencent/secguide](tencent/secguide/README.md) | [Tencent/secguide](https://github.com/Tencent/secguide) | CC-BY-SA-4.0（见 [LICENSE](tencent/secguide/LICENSE)） |
| Google | Java 风格指南（Google Java Style Guide） | Java | 官方主干快照（英文） | [google/styleguide/javaguide.md](google/styleguide/javaguide.md) | [google/styleguide](https://github.com/google/styleguide) · [在线版](https://google.github.io/styleguide/javaguide.html) | CC BY 3.0（见 [LICENSE](google/styleguide/LICENSE)） |
| 华为 | 代码检查预置规则集官方文档 | Java 等（华为 Java 编程规则集） | 官方帮助文档入口说明（不再随仓库保存快照） | 不再随仓库分发（见官方来源） | [华为云 CodeArts Check 文档](https://support.huaweicloud.com/usermanual-codecheck/devcloud_hlp_00116.html) | 版权归华为技术有限公司所有；2026-12-17 起不随本仓库分发 |

## 目录结构

```text
docs/references/coding-standards/
├── README.md
├── coding-agent-guidelines.md    # 面向 coding agent 的开发与审核规范（提炼产物）
├── alibaba/
│   ├── Java开发手册(黄山版).pdf
│   ├── f2e-spec-docs/            # 阿里前端规约文档（含 *.zh.md 中文版）
│   ├── f2e-spec-LICENSE
│   ├── f2e-spec-README.md
│   ├── p3c-LICENSE.txt
├── tencent/
│   └── secguide/                 # 腾讯代码安全指南（含 Java安全指南.md）
└── google/
    └── styleguide/
        ├── javaguide.md
        └── LICENSE
```

> 百度 `ecomfe/spec` 与华为云 CodeArts Check 文档无独立许可文件，自 2026-12-17 起不再随本仓库分发，仅在上表保留官方来源链接。

## 各厂商收录说明

### 阿里巴巴

- **Java 开发手册（黄山版）**：取自官方仓库 `alibaba/p3c` 根目录 PDF，是手册官方指定的中文版下载入口。仓库同时提供 P3C PMD 规则与 IDE 插件实现。
- **前端规约（f2e-spec）**：取自官方仓库 `alibaba/f2e-spec` 的 `docs/` 目录，包含编码规约（HTML/CSS/JS/TS/React/Node）与工程规约（Git、HTTP/JSON API、变更日志、文档写作）。中文文件以 `.zh.md` 结尾。

### 百度

- **ecomfe/spec**：百度 EFE 团队官方开源的前端编码规范，包含 JavaScript、ESNext、React、HTML、CSS、Less、E-JSON、模块与加载器、包结构、项目目录、图表库等规范，配套 Lint 工具 FECS。
- **分发状态**：官方仓库未附独立 LICENSE 文件；自 2026-12-17 起不随本仓库分发，请从官方仓库 <https://github.com/ecomfe/spec> 获取。

### 腾讯

- **代码安全指南（Tencent/secguide）**：腾讯官方开源的面向开发者的代码安全指南，按语言分册，其中 [Java安全指南.md](tencent/secguide/Java安全指南.md) 可直接作为 Java 安全编码检查清单。
- 说明：腾讯未在官方公开渠道提供完整的《腾讯 Java 编码规范》文档下载（网传 2007 版内部标准仅见于第三方文库，来源不可验证，未收录）。腾讯 TGideas 前端规范在线地址：<https://tgideas.qq.com/doc/index.html>。

### Google

- **Google Java Style Guide**：取自官方仓库 `google/styleguide`，当前为 Markdown 版本 `javaguide.md`（英文），在线版见 <https://google.github.io/styleguide/javaguide.html>。

### 华为

- 说明：截至采集日期，华为未在官方公开渠道提供《华为 Java 编程规范》PDF 下载。华为官方公开的 Java 规范载体是**华为云 CodeArts Check 预置规则集**中的「华为Java编程规则集」「华为Java增强编程规则集」，可在平台规则集页面在线查看，或通过导出功能导出规则详情（含正例、反例、修复建议）。
- 官方帮助文档《配置代码检查任务预置规则集》入口见 <https://support.huaweicloud.com/usermanual-codecheck/devcloud_hlp_00116.html>；规则明细需登录华为云 CodeArts Check 获取。
- **分发状态**：版权归华为技术有限公司所有；自 2026-12-17 起不随本仓库分发（已移除本地快照）。
- 未收录来源不明的第三方流传版《华为Java编程规范》PDF。

## 使用建议

1. **Java 项目基线**：以阿里巴巴 Java 开发手册（黄山版）为主，结合腾讯代码安全指南（Java）补充安全条款，条件允许时叠加 Google Java Style 作为格式参考。
2. **前端项目基线**：以团队技术栈选用 [ecomfe/spec 官方源](https://github.com/ecomfe/spec) 或阿里 f2e-spec（参见本文档目录），二者重叠部分（命名、缩进、注释）按团队习惯二选一。
3. **落地方式**：不直接整本照搬，先提取与项目相关的「强制」条款沉淀到 `docs/rules/`，再通过 IDE 插件 / lint 工具自动化检查。

## 采集记录

| 日期 | 来源 | 说明 |
| --- | --- | --- |
| 2026-12-16 | alibaba/p3c、alibaba/f2e-spec、ecomfe/spec、Tencent/secguide、google/styleguide、华为云 CodeArts Check 文档 | 首次建立规范资料库并下载官方文档 |
| 2026-12-17 | 审核整改 bugfix-p0-governance-remediation-001 | 纳入契约 §2.2 非 SSOT 登记并补充效力声明（不改采集内容） |
| 2026-12-17 | 审核整改 bugfix-p1-distribution-compliance-001 | 移除无独立许可的 baidu/huawei 本地文件，改为官方来源链接索引并标注「不再随仓库分发」 |
