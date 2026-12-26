# rules/ — 项目特化规则索引

描述"必须怎么做"且为**本项目特有**的内容：SVN 提交规范、合规要求、模块路径约定等。

- 通用工程规则**不落项目**：引用标准库 / 全局规则；AI 规则适配层（AI_RULES.md 等）只做薄指针（≤60 行）。
- 禁止复制标准库规则树（红线 1）。

## 文件索引

| 文件 | 摘要 |
| --- | --- |
| （示例）svn.md | SVN 提交规范（人工 GBK 控制台 `--encoding gbk`；AI 提交 `-F <UTF-8 文件> --encoding UTF-8`，见标准库 adoption-contract §4.1） |
| charter.md | 项目宪法：不可协商原则（init 生成起始模板，可编辑；契约 §5.4） |

## 覆盖层（规则型 skill，契约 §2.1）

- 路径：`docs/rules/detail/`，按主题拆分薄文件：`java-structure.md`、`java-transaction.md`、`java-conventions.md`、`java-exception.md` 等。
- 语法：在覆盖层文件内声明 `覆盖规则: <ID 清单>`，仅替代指定母版规则 ID；未声明时继续使用母版。
- 生效规则集：`母版全集 − 被覆盖规则 + 覆盖层新增条款`；模糊描述不构成豁免。
- 边界：禁止整包复制规则正文（红线 1）；覆盖层只写项目差异，母版正文从标准库规则型 skill 读取。

### 模块代号映射示例（覆盖层可选）

母版使用通用模块代号；项目可在覆盖层文件声明 `模块映射:`：

- `svc` → `<项目 service 模块>`（默认：包名含 `service` 或 `*Service*`）
- `dao` → `<项目 dao 模块>`（默认：包名含 `dao` / `mapper` 或 `*Dao*` / Mapper）
- `ctl` → `<项目 controller 模块>`（默认：controller 包）
- `lsn` → `<项目 listener 模块>`（默认：包名含 `listener` 或事件处理方法）

示例（`docs/rules/detail/java-structure.md`）：

```markdown
模块映射: svc=order-service; dao=order-dao; ctl=order-web; lsn=order-service
```

未声明映射时按母版默认约定判定；映射只描述项目模块归属，不改变规则语义。
