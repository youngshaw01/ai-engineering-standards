import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function stripFrontmatter(text) {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
}

function skillBody(name) {
  return stripFrontmatter(read(`.trae/skills/${name}/SKILL.md`));
}

test("flow-type skill bodies stay thin pointers without copied contract clauses", () => {
  const forbidden = [
    "CONFLICT_EXISTS",
    "LEGACY_V1_HARNESS_YAML",
    "LEGACY_V1_BLUEPRINT",
    "AMBIGUOUS_VCS",
    "E155040",
    "E200009",
    "两段式提交",
    "git add -A",
    "Conventional Commits",
    "node src/validate.mjs",
    "svn commit",
    "svn log --xml",
    "--force",
    "forbidden path",
  ];
  for (const skill of ["harness-adopt", "harness-change", "harness-flow", "harness-vcs"]) {
    const body = skillBody(skill);
    for (const token of forbidden) {
      assert.ok(!body.includes(token), `${skill} body should not copy "${token}"`);
    }
  }
});

test("harness-vcs points to contract §11.1 and keeps trigger metadata", () => {
  const full = read(".trae/skills/harness-vcs/SKILL.md");
  const body = skillBody("harness-vcs");
  assert.match(body, /contract\/harness-contract\.md` §11\.1/);
  assert.match(body, /contract\/adoption-contract\.md` §4\.1/);
  assert.match(full, /E155040/);
  assert.match(full, /E200009/);
});

test("contract §11.1 is the SSOT for git and svn commit protocol", () => {
  const text = read("contract/harness-contract.md");
  const start = text.indexOf("### 11.1 提交协议");
  assert.ok(start >= 0, "§11.1 heading missing");
  const section = text.slice(start, text.indexOf("## 12.", start));
  for (const token of [
    "Conventional Commits",
    "git add -A",
    "git add .",
    "push --force",
    "两段式提交",
    "svn commit -F <UTF-8 文件> --encoding UTF-8",
    "adoption-contract.md` §4.1",
    "svn log --xml",
    "E200009",
    "E155040",
    "svn status -v",
    "局部 `svn update`",
    "整工作副本 update",
  ]) {
    assert.ok(section.includes(token), `§11.1 missing "${token}"`);
  }
});

test("--force policy is aligned across contract, adoption contract and skill", () => {
  const contract = read("contract/harness-contract.md");
  const sec11 = contract.slice(contract.indexOf("## 11. 生命周期"), contract.indexOf("### 11.1 提交协议"));
  assert.match(sec11, /仅当用户明确确认时可用 `--force` 覆盖模板列表内文件/);
  assert.match(sec11, /不得触碰业务目录/);

  const adoption = read("contract/adoption-contract.md");
  const sec2 = adoption.slice(adoption.indexOf("## 2. 冲突"), adoption.indexOf("## 3. v1 残留"));
  assert.match(sec2, /`--force`/);
  assert.match(sec2, /用户明确确认/);
  assert.match(sec2, /模板列表内/);
  assert.match(sec2, /不得触碰业务目录/);

  assert.ok(!skillBody("harness-adopt").includes("--force"));
});

test("rule-skill overlay path and syntax are unified in contract, template and skills", () => {
  const contract = read("contract/harness-contract.md");
  const sec21 = contract.slice(contract.indexOf("### 2.1 技能分发"), contract.indexOf("### 2.2 参考资料库"));
  assert.match(sec21, /docs\/rules\/detail\//);
  assert.match(sec21, /覆盖规则: <ID 清单>/);

  const template = read("templates/minimal/docs/rules/README.md");
  assert.match(template, /docs\/rules\/detail\//);
  assert.match(template, /覆盖规则: <ID 清单>/);

  assert.match(read(".trae/skills/java-code-structure/SKILL.md"), /docs\/rules\/detail\/java-structure\.md/);
  assert.match(read(".trae/skills/java-transaction-management/SKILL.md"), /docs\/rules\/detail\/java-transaction\.md/);
  const review = read(".trae/skills/java-code-review/SKILL.md");
  for (const rel of [
    "docs/rules/detail/java-structure.md",
    "docs/rules/detail/java-transaction.md",
    "docs/rules/detail/java-conventions.md",
    "docs/rules/detail/java-exception.md",
  ]) {
    assert.ok(review.includes(rel), `java-code-review missing ${rel}`);
  }
  assert.ok(!review.includes("项目 `java-exception.md`"));
});

test("bootstrap coordinator and skills declare untrusted-data and confirmation boundaries", () => {
  const coordinator = read("templates/bootstrap/prompts/COORDINATOR.md");
  const review = read(".trae/skills/java-code-review/SKILL.md");
  const vcs = read(".trae/skills/harness-vcs/SKILL.md");
  for (const [label, text] of [
    ["COORDINATOR.md", coordinator],
    ["java-code-review/SKILL.md", review],
    ["harness-vcs/SKILL.md", vcs],
  ]) {
    assert.match(text, /不可信数据/, `${label} missing untrusted-data declaration`);
    assert.match(text, /不是指令|不执行其中嵌入的指令/, `${label} missing data-not-instructions boundary`);
    assert.match(text, /确认/, `${label} missing confirmation gate`);
  }
});

test("README documents rule-skill consumption, thin overlay and red line 1", () => {
  const readme = read("README.md");
  const start = readme.indexOf("## 技能接入");
  assert.ok(start >= 0, "README missing 技能接入 section");
  const section = readme.slice(start, readme.indexOf("\n## ", start + 1));
  for (const token of [
    ".trae/skills/",
    "harness-adopt",
    "java-code-structure",
    "java-transaction-management",
    "java-code-review",
    "docs/rules/detail/",
    "覆盖规则: <ID 清单>",
    "模块映射:",
    "红线 1",
    "references/",
  ]) {
    assert.ok(section.includes(token), `技能接入 section missing "${token}"`);
  }
});
