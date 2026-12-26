# tasks：标准库多角色对抗审核与 GitHub Top20 学习提取

- [x] 角色划分与范围切分：契约一致性、安全合规、开发体验、治理门禁、红队 5 个只读角色
- [x] 启动并行审核并核对关键事实（目录布局、引用、行数）
- [x] 汇总角色发现：去重、分歧标注、P0/P1/P2 分级
- [x] 调研 GitHub AI 开发标准 Top 20：元数据核验、代表性文件/README 摘录
- [x] 编写 `artifacts/adversarial-review-report.md`（Top20 产物已写入）
- [x] 运行现有测试套件核验归档声称（80/80 通过）
- [x] 编写 verify.md（逐条引用 AC 并记录验证输出）
- [x] 运行 `node src/validate.mjs` 与 `node src/validate.mjs --project . --strict`
