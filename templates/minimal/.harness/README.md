# .harness

由 `ai-engineering-standards` v3 `init` 生成。配置 SSOT：[`project.yaml`](project.yaml)。

- 标准库本地路径：`project.yaml` → `standards.location`；缺失、无法解析或路径不存在时先问用户
- `workspace/changes/`：进行中的变更单元（`{type}-{slug}-{NNN}/`）
- `workspace/archive/`：已归档变更（只读，`{YYYYMMDD}-` 前缀）
