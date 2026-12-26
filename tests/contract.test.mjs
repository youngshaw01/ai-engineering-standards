import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  LAYER0_LAYOUT,
  LAYER0_TOP_LEVEL_DIRS,
  STANDARDS_TREE_SIGNATURE,
  STANDARDS_TREE_MIN_HITS,
  REDLINE_SCAN_SKIP_DIRS,
  AI_RULE_FILES,
  THICK_RULE_MAX_LINES,
  THICK_RULE_PATTERNS,
} from "../src/lib/paths.mjs";
import { loadSchema, validateAgainstSchema } from "../src/lib/schema.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("Layer 0 layout matches contract list", () => {
  const missing = LAYER0_LAYOUT.filter((rel) => !fs.existsSync(path.join(root, rel)));
  assert.deepEqual(missing, []);
});

test("schema rejects invalid project config object", () => {
  const schema = loadSchema(root);
  const bad = validateAgainstSchema({ schemaVersion: "1.0.0", projectId: "x" }, schema);
  assert.ok(bad.length > 0);
});

test("harness-contract references adoption and schema files", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /adoption-contract\.md/);
  assert.match(text, /project-config\.schema\.json/);
});

test("harness-contract registers references library as non-SSOT", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /### 2\.2 参考资料库/);
  assert.match(text, /docs\/references\/?/);
  assert.match(text, /非 SSOT/);
  assert.match(text, /UNREGISTERED_LAYER0_DIR/);
});

test("docs rules index and template share SVN wording; new-project example covers Windows", () => {
  const svnLine =
    "SVN 提交规范（人工 GBK 控制台 `--encoding gbk`；AI 提交 `-F <UTF-8 文件> --encoding UTF-8`，见标准库 adoption-contract §4.1）";
  for (const rel of ["docs/rules/README.md", "templates/minimal/docs/rules/README.md"]) {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    assert.ok(text.includes(svnLine), `${rel} SVN wording drifted from template`);
  }
  const example = fs.readFileSync(path.join(root, "examples/new-project/README.md"), "utf8");
  assert.match(example, /powershell/i);
  assert.ok(example.includes("C:\\work\\my-new-repo"));
});

test("coding-agent-guidelines skill reference resolves from its own directory", () => {
  const dir = path.join(root, "docs/references/coding-standards");
  const text = fs.readFileSync(path.join(dir, "coding-agent-guidelines.md"), "utf8");
  const match = text.match(/`([^`]*\.trae\/skills\/java-code-review\/references\/review-rules\.md)`/);
  assert.ok(match, "review skill reference missing from coding-agent-guidelines.md");
  assert.ok(!match[1].startsWith(".trae/"), "reference must be relative to the guidelines file");
  assert.ok(
    fs.existsSync(path.resolve(dir, match[1])),
    `unresolved skill reference: ${match[1]}`,
  );
});

test("CI workflow pins actions to commit SHAs with least-privilege permissions", () => {
  const text = fs.readFileSync(path.join(root, ".github/workflows/ci.yml"), "utf8");
  assert.match(text, /^permissions:\n\s+contents: read$/m);
  const uses = [...text.matchAll(/uses:\s*([^\s#]+)/g)].map((m) => m[1]);
  assert.ok(uses.length >= 2, "expected checkout and setup-node steps");
  for (const ref of uses) {
    assert.match(ref, /^[^@]+@[0-9a-f]{40}$/, `action not pinned to a full commit SHA: ${ref}`);
  }
  assert.match(text, /actions\/checkout@[0-9a-f]{40}\s*#\s*v/);
  assert.match(text, /actions\/setup-node@[0-9a-f]{40}\s*#\s*v/);
  assert.match(text, /persist-credentials:\s*false/);
});

test("verify template distinguishes verified, unverified and missing-tool evidence", () => {
  const text = fs.readFileSync(path.join(root, "templates/change/verify.md"), "utf8");
  assert.match(text, /已验证/);
  assert.match(text, /未验证/);
  assert.match(text, /缺失工具/);
});

test("contract red-line 1 constants match contract §6 text", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  const section = text.slice(text.indexOf("## 6. 红线"), text.indexOf("## 7."));
  for (const sig of STANDARDS_TREE_SIGNATURE) assert.ok(section.includes(`\`${sig}\``), `signature ${sig} not in contract`);
  assert.ok(section.includes(`≥${STANDARDS_TREE_MIN_HITS} 个签名目录`), "threshold mismatch");
  for (const dir of REDLINE_SCAN_SKIP_DIRS) assert.ok(section.includes(`\`${dir}\``), `skip dir ${dir} not in contract`);
  assert.match(section, /docs\/_legacy\//);
});

test("contract red-line 2 constants match contract §6 text", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  const section = text.slice(text.indexOf("## 6. 红线"), text.indexOf("## 7."));
  assert.ok(section.includes(`>${THICK_RULE_MAX_LINES} 行`), "line threshold mismatch in contract");
  assert.match(section, /L0`–`L5/);
  assert.ok(THICK_RULE_PATTERNS.some((re) => re.source.includes("L[0-5]")), "L0-L5 pattern missing");
  for (const f of AI_RULE_FILES) {
    assert.ok(text.includes(f), `AI rule file ${f} not mentioned in contract`);
  }
});

test("contract §12 registers new AC evidence and Layer 0 finding codes", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  for (const code of [
    "PROPOSAL_AC_MISSING",
    "VERIFY_AC_UNCOVERED",
    "VERIFY_CONCLUSION_NOT_PASS",
    "MISSING_LAYER0",
    "UNREGISTERED_LAYER0_DIR",
    "MISSING_LAYER0_SKILL",
    "LAYER0_SKILL_INVALID",
    "LAYER0_SELF_HOSTING_INVALID",
    "VERSION_DRIFT",
    "STANDARDS_VERSION_DRIFT",
    "DEAD_CHANGE_PATH",
    "PLACEHOLDER_UNRESOLVED",
    "SENSITIVE_DATA_FOUND",
    "AGENTS_MISSING_SECTION",
    "AGENTS_VALIDATE_CMD_MISSING",
    "AGENTS_TOO_LONG",
    "AGENTS_LINK_DEAD",
    "VERIFY_CONCLUSION_MISSING",
    "VERIFY_EVIDENCE_MISSING",
    "ARCHIVE_TASKS_UNCHECKED",
    "DOC_DEAD_LINK",
    "GARDEN_RETRO_AI_REVIEW_MISSING",
  ]) {
    assert.ok(text.includes(code), `missing ${code} in contract`);
  }
});

test("contract §8 defines general AGENTS.md MUST list, length SHOULD and grandfather cutoff", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  const section = text.slice(text.indexOf("## 8. AGENTS.md"), text.indexOf("## 9. project.yaml"));
  for (const needle of ["## Commands", "## Workflow", "## Boundaries", "## Map", "AGENTS_TOO_LONG", "validate.mjs --project .", "SHOULD 50–120 行", "嵌套 `AGENTS.md`", "preflight.agentsMd"]) {
    assert.ok(section.includes(needle), `contract §8 missing '${needle}'`);
  }
  assert.match(text, /20261226/);
  assert.match(text, /SAFETY_FLOOR_EFFECTIVE_DATE/);
  assert.match(text, /AI 协作复盘/);
});

test("contract §12 registers archive warning codes and changes README exemption", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /ARCHIVE_MISSING_VERIFY/);
  assert.match(text, /CHANGES_STRAY_FILE[^。\n]*changes\/README\.md/);
  assert.match(text, /changes\/README\.md[^。\n]*CHANGES_STRAY_FILE/);
});

test("contract §4.5 defines lightweight track, contract-revision prerequisite and .gitattributes", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /### 4\.5 轻量档与契约修订前置/);
  assert.match(text, /轻量档（docs\/typo）/);
  assert.match(text, /契约修订硬前置/);
  assert.match(text, /不得\*\*走轻量档/);
  assert.match(text, /禁止事后补写/);
  const attrs = fs.readFileSync(path.join(root, ".gitattributes"), "utf8");
  for (const pat of ["* text=auto", "*.md text eol=lf", "*.mjs text eol=lf", "*.json text eol=lf", "*.yml text eol=lf", "*.yaml text eol=lf"]) {
    assert.ok(attrs.includes(pat), `.gitattributes missing '${pat}'`);
  }
});

test("contract defines generated-artifact read-only declaration and AI disclosure rules", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /生成物只读声明/);
  assert.match(text, /只读，不手改/);
  assert.match(text, /AI 贡献披露（git \/ svn 共用）/);
  assert.match(text, /不得添加 AI 署名\/协作者标记/);
  assert.match(text, /如实披露 AI 参与范围/);
  const readme = fs.readFileSync(path.join(root, "examples/pilot/demo-app/README.md"), "utf8");
  assert.match(readme, /生成物与只读/);
  assert.match(readme, /只读，不手改/);
});

test("coding-agent-guidelines marks language/stack scope and RV-03 severity difference", () => {
  const text = fs.readFileSync(path.join(root, "docs/references/coding-standards/coding-agent-guidelines.md"), "utf8");
  assert.match(text, /适用范围标注/);
  assert.match(text, /### 4\.7 数据库与 ORM（MySQL \/ MyBatis 基线）/);
  assert.match(text, /项目标准测试目录/);
  assert.match(text, /口径差异说明/);
  assert.match(text, /RV-03/);
});

test("harness-contract registers self-hosting consumer exception and check boundary", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /### 2\.3 自举消费例外/);
  assert.match(text, /\.harness\/project\.yaml/);
  assert.match(text, /检查边界/);
  assert.match(text, /--project \. --strict/);
});

test("Layer 0 layout registers skills dir and system design doc; top-level dirs registered", () => {
  assert.ok(LAYER0_LAYOUT.includes(".trae/skills"));
  assert.ok(LAYER0_LAYOUT.includes("contract/harness-system-design.md"));
  assert.ok(LAYER0_LAYOUT.includes("src/lib"));
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  for (const dir of LAYER0_TOP_LEVEL_DIRS) assert.ok(text.includes(`${dir}/`), `top-level dir ${dir} not in contract`);
});

test("harness-contract v3 covers workspace workflow, knowledge placement and red lines", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(text, /schemaVersion.*3\.0\.0/s);
  assert.match(text, /workspace\/changes/);
  assert.match(text, /workspace\/archive/);
  assert.match(text, /docs\/knowledge/);
  assert.match(text, /docs\/rules/);
  assert.match(text, /migration-guide\.md/);
  assert.match(text, /变更记录/);
  assert.match(text, /红线/);
  assert.match(text, /warning/);
});
