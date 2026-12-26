import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

const ruleFiles = {
  tx: ".trae/skills/java-transaction-management/references/transaction-rules.md",
  st: ".trae/skills/java-code-structure/references/structure-rules.md",
};

test("rule-skill masters contain no project-specific module names", () => {
  for (const [id, rel] of Object.entries(ruleFiles)) {
    const text = read(rel);
    assert.doesNotMatch(
      text,
      /\b[a-z][a-z0-9-]*-(?:service|dao|manage|merchant)\b/,
      `${id} still contains a project-specific module name`,
    );
  }
});

test("rule-skill masters define generic modules, default mapping and overlay override", () => {
  for (const [id, rel] of Object.entries(ruleFiles)) {
    const text = read(rel);
    assert.match(text, /`svc`=业务服务模块/);
    assert.match(text, /`dao`=数据访问模块/);
    assert.match(text, /`ctl`=接口\/控制层模块/);
    assert.match(text, /`lsn`=事件监听模块/);
    assert.match(text, /模块映射:/);
    assert.match(text, new RegExp(`# 事务规则（TX）v1\\.1|# 结构规则（ST）v1\\.1`));
    assert.match(text, /版本 1\.1 · 2026-12-17/);
  }
  assert.match(read(ruleFiles.st), /`dao` 模块引用 `svc` 模块/);
});

test("contract §2.1 and template document module mapping", () => {
  const contract = read("contract/harness-contract.md");
  const sec21 = contract.slice(contract.indexOf("### 2.1 技能分发"), contract.indexOf("### 2.2 参考资料库"));
  assert.match(sec21, /模块映射: svc=<模块>; dao=<模块>; ctl=<模块>; lsn=<模块>/);

  const template = read("templates/minimal/docs/rules/README.md");
  assert.match(template, /模块代号映射示例/);
  assert.match(template, /模块映射: svc=order-service; dao=order-dao; ctl=order-web; lsn=order-service/);
});
