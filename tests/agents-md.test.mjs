import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeV3Project, validate, codes, run, root } from "./helpers.mjs";
import { TEMPLATE_FILES, LAYER0_LAYOUT } from "../src/lib/paths.mjs";

const PROPOSAL_AC = "# Proposal\n\n## 验收标准\n\n- [ ] AC-1：ok\n- [ ] AC-2：ok\n";

test("init generates standard AGENTS.md and charter starter; strict passes", () => {
  const tmp = makeV3Project("aes-agents-init-");
  try {
    const agents = fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8");
    for (const heading of ["## Commands", "## Workflow", "## Boundaries", "## Map"]) {
      assert.ok(agents.includes(heading), `AGENTS.md missing ${heading}`);
    }
    assert.match(agents, /validate\.mjs --project \. --strict/);
    assert.match(agents, /standards\.location/);
    assert.match(agents, /先问用户/);
    const lines = agents.split(/\r?\n/);
    if (lines.length && lines[lines.length - 1] === "") lines.pop();
    assert.ok(lines.length <= 120, `template has ${lines.length} lines`);
    assert.ok(fs.existsSync(path.join(tmp, "docs/rules/charter.md")));
    assert.ok(TEMPLATE_FILES.includes("docs/rules/charter.md"));
    const val = validate(tmp, ["--strict"]);
    assert.equal(val.status, 0, val.stdout);
    assert.deepEqual(codes(val.report, "warning"), []);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("nested AGENTS.md guidance (§8.1) and module template are shipped", () => {
  const contract = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  const section = contract.slice(contract.indexOf("## 8. AGENTS.md"), contract.indexOf("## 9. project.yaml"));
  for (const needle of [
    "### 8.1 嵌套 `AGENTS.md`",
    "何时建立",
    "何时不建",
    "只增不冲突",
    "NEEDS_DECISION",
    "templates/nested/AGENTS.md",
    "必需章节",
    "AGENTS_TOO_LONG",
  ]) {
    assert.ok(section.includes(needle), `contract §8.1 missing '${needle}'`);
  }
  const tplPath = path.join(root, "templates/nested/AGENTS.md");
  assert.ok(fs.existsSync(tplPath));
  const tpl = fs.readFileSync(tplPath, "utf8");
  for (const needle of ["本文件仅追加", "继承根", "## 模块职责", "## 模块命令", "## 局部边界", "## 局部 Gotchas", "## 局部文档"]) {
    assert.ok(tpl.includes(needle), `nested template missing '${needle}'`);
  }
  assert.doesNotMatch(tpl, /\{\{[A-Z][A-Z0-9_]*\}\}/, "nested template must not use {{UPPER_CASE}} placeholders");
  assert.ok(LAYER0_LAYOUT.includes("templates/nested"));
});

test("nested module AGENTS.md copied from template passes strict validation", () => {
  const tmp = makeV3Project("aes-nested-tpl-");
  try {
    const mod = path.join(tmp, "packages/billing");
    fs.mkdirSync(mod, { recursive: true });
    fs.copyFileSync(path.join(root, "templates/nested/AGENTS.md"), path.join(mod, "AGENTS.md"));
    const val = validate(tmp, ["--strict"]);
    assert.equal(val.status, 0, val.stdout);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("change templates carry AI review/rule backflow and evidence requirements", () => {
  const retro = fs.readFileSync(path.join(root, "templates/change/retro.md"), "utf8");
  assert.match(retro, /## AI 协作复盘/);
  assert.match(retro, /规则回写/);
  const verify = fs.readFileSync(path.join(root, "templates/change/verify.md"), "utf8");
  assert.match(verify, /证据要求/);
  const charter = fs.readFileSync(path.join(root, "templates/minimal/docs/rules/charter.md"), "utf8");
  assert.match(charter, /未验证不得声称通过/);
  assert.match(charter, /密钥/);
});

test("AGENTS.md missing required sections / validate command → warnings", () => {
  const tmp = makeV3Project("aes-agents-sec-");
  try {
    fs.writeFileSync(path.join(tmp, "AGENTS.md"), "# AGENTS\n\n## Commands\n\n- test: `npm test`\n");
    const val = validate(tmp, ["--strict"]);
    assert.equal(val.status, 1, val.stdout);
    const warnings = codes(val.report, "warning");
    assert.equal(warnings.filter((c) => c === "AGENTS_MISSING_SECTION").length, 3, JSON.stringify(val.report.findings));
    assert.ok(warnings.includes("AGENTS_VALIDATE_CMD_MISSING"), JSON.stringify(warnings));

    fs.writeFileSync(
      path.join(tmp, "AGENTS.md"),
      "# AGENTS\n\n## Commands\n\n- `node ../standards/src/validate.mjs --project .`\n\n## Workflow\n\n- x\n\n## Boundaries\n\n## Map\n\n- [project](.harness/project.yaml)\n",
    );
    const empty = validate(tmp);
    const emptySec = empty.report.findings.filter((f) => f.code === "AGENTS_MISSING_SECTION");
    assert.equal(emptySec.length, 1, JSON.stringify(emptySec));
    assert.match(emptySec[0].message, /Boundaries/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("AGENTS_TOO_LONG and AGENTS_LINK_DEAD cover root and nested AGENTS.md", () => {
  const tmp = makeV3Project("aes-agents-long-");
  try {
    const rootAgents = path.join(tmp, "AGENTS.md");
    let text = fs.readFileSync(rootAgents, "utf8");
    text +=
      "\n" +
      Array.from({ length: 130 }, (_, i) => `- filler ${i}`).join("\n") +
      "\n- [dead](docs/missing.md)\n- [external](https://example.com) · [anchor](#top)\n";
    fs.writeFileSync(rootAgents, text);
    fs.mkdirSync(path.join(tmp, "packages/app"), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, "packages/app/AGENTS.md"),
      Array.from({ length: 130 }, (_, i) => `line ${i}`).join("\n") + "\n[bad](nope.md)\n",
    );

    const val = validate(tmp);
    assert.equal(val.status, 0, val.stdout); // warnings only
    const tooLong = val.report.findings.filter((f) => f.code === "AGENTS_TOO_LONG").map((f) => f.path).sort();
    assert.deepEqual(tooLong, ["AGENTS.md", "packages/app/AGENTS.md"]);
    const dead = val.report.findings.filter((f) => f.code === "AGENTS_LINK_DEAD");
    assert.equal(dead.length, 2, JSON.stringify(dead));
    assert.ok(dead.some((f) => f.path === "AGENTS.md" && f.message.includes("docs/missing.md")));
    assert.ok(dead.some((f) => f.path === "packages/app/AGENTS.md" && f.message.includes("nope.md")));
    const strict = validate(tmp, ["--strict"]);
    assert.equal(strict.status, 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("adopt --dry-run preflight.agentsMd reports existing AGENTS.md gaps without rewriting", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-agents-preflight-"));
  try {
    const old = "# Old\n" + Array.from({ length: 130 }, (_, i) => `line ${i}`).join("\n") + "\n";
    fs.writeFileSync(path.join(tmp, "AGENTS.md"), old);
    const r = run("src/adopt.mjs", ["--project", tmp, "--dry-run", "--project-id", "demo", "--display-name", "Demo"]);
    assert.equal(r.status, 2, r.stdout + r.stderr); // existing AGENTS.md conflict; dry-run still reports preflight
    const out = JSON.parse(r.stdout);
    const found = out.preflight.agentsMd.map((i) => i.code);
    assert.ok(found.includes("AGENTS_TOO_LONG"), JSON.stringify(out.preflight.agentsMd));
    assert.ok(found.includes("AGENTS_MISSING_SECTION"), JSON.stringify(out.preflight.agentsMd));
    assert.ok(found.includes("AGENTS_VALIDATE_CMD_MISSING"), JSON.stringify(out.preflight.agentsMd));
    assert.equal(fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8"), old);
    assert.equal(fs.existsSync(path.join(tmp, ".harness")), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("in-progress verify: conclusion and AC evidence cells required", () => {
  const tmp = makeV3Project("aes-verify-ev-");
  try {
    const dir = path.join(tmp, ".harness/workspace/changes/feature-x-001");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "proposal.md"), PROPOSAL_AC);
    fs.writeFileSync(path.join(dir, "tasks.md"), "- [x] T1\n");
    fs.writeFileSync(
      path.join(dir, "verify.md"),
      "# Verify\n\n## 人工核查\n\n| AC ID | 结论 | 证据 |\n| --- | --- | --- |\n| AC-1 | 通过 | log |\n| AC-2 | 通过 |  |\n",
    );
    const val = validate(tmp, ["--strict"]);
    assert.equal(val.status, 1, val.stdout);
    const w = codes(val.report, "warning");
    assert.ok(w.includes("VERIFY_CONCLUSION_MISSING"), JSON.stringify(val.report.findings));
    const missing = val.report.findings.filter((f) => f.code === "VERIFY_EVIDENCE_MISSING");
    assert.equal(missing.length, 1, JSON.stringify(missing));
    assert.match(missing[0].message, /AC-2/);

    fs.writeFileSync(
      path.join(dir, "verify.md"),
      "# Verify\n\n## 人工核查\n\n| AC ID | 结论 | 证据 |\n| --- | --- | --- |\n| AC-1 | 通过 | log |\n| AC-2 | 通过 | log-2 |\n\n## 结论\n\n通过\n",
    );
    const ok = validate(tmp, ["--strict"]);
    assert.equal(ok.status, 0, ok.stdout);

    fs.writeFileSync(path.join(dir, "verify.md"), "# Verify\n\nAC-1 done, AC-2 done.\n\n## 结论\n\n通过\n");
    const prose = validate(tmp);
    const ev = prose.report.findings.filter((f) => f.code === "VERIFY_EVIDENCE_MISSING");
    assert.equal(ev.length, 1, JSON.stringify(prose.report.findings));
    assert.match(ev[0].message, /AC-1, AC-2/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("archive checks apply from 20261226; older archives grandfathered", () => {
  const tmp = makeV3Project("aes-archive-policy-");
  try {
    const old = path.join(tmp, ".harness/workspace/archive/20261225-feature-old-001");
    fs.mkdirSync(old, { recursive: true });
    fs.writeFileSync(path.join(old, "proposal.md"), "# Proposal\n\n## 验收标准\n\n- [ ] old item\n");
    fs.writeFileSync(path.join(old, "tasks.md"), "- [ ] T1\n");
    fs.writeFileSync(path.join(old, "verify.md"), "# Verify\n");
    const grand = validate(tmp, ["--strict"]);
    assert.equal(grand.status, 0, grand.stdout);

    const fresh = path.join(tmp, ".harness/workspace/archive/20261226-feature-new-001");
    fs.mkdirSync(fresh, { recursive: true });
    fs.writeFileSync(path.join(fresh, "proposal.md"), PROPOSAL_AC);
    fs.writeFileSync(path.join(fresh, "tasks.md"), "- [ ] T1\n- [x] T2\n");
    fs.writeFileSync(
      path.join(fresh, "verify.md"),
      "# Verify\n\n## 人工核查\n\n| AC-1 | 通过 | log |\n| AC-2 | 通过 | log-2 |\n",
    );
    const val = validate(tmp, ["--strict"]);
    assert.equal(val.status, 1, val.stdout);
    const w = codes(val.report, "warning");
    assert.ok(w.includes("ARCHIVE_TASKS_UNCHECKED"), JSON.stringify(val.report.findings));
    assert.ok(w.includes("VERIFY_CONCLUSION_MISSING"), JSON.stringify(val.report.findings));

    fs.writeFileSync(path.join(fresh, "tasks.md"), "- [x] T1\n- [x] T2\n");
    fs.writeFileSync(
      path.join(fresh, "verify.md"),
      "# Verify\n\n## 人工核查\n\n| AC-1 | 通过 | log |\n| AC-2 | 通过 | log-2 |\n\n## 结论\n\n通过\n",
    );
    const ok = validate(tmp, ["--strict"]);
    assert.equal(ok.status, 0, ok.stdout);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("DOC_DEAD_LINK flags dead relative links in README/knowledge/rules only", () => {
  const tmp = makeV3Project("aes-doc-links-");
  try {
    const note = [
      "# Note",
      "",
      "- [rules](../rules/README.md)",
      "- [charter](../rules/charter.md)",
      "- [web](https://example.com/x)",
      "- [anchor](#top)",
      "- [dead](missing.md)",
      "",
      "```md",
      "- [in-code](also-missing.md)",
      "```",
      "",
      "## 变更记录",
      "",
      "| 日期 | 来源 change-id | 摘要 |",
      "| --- | --- | --- |",
      "| 2026-12-26 | feature-x-001 | init |",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(tmp, "docs/knowledge/note.md"), note);
    fs.writeFileSync(path.join(tmp, "README.md"), "# Readme\n\n[rules](docs/rules/README.md)\n[dead](missing.md)\n");
    fs.mkdirSync(path.join(tmp, "docs/superpowers"), { recursive: true });
    fs.writeFileSync(path.join(tmp, "docs/superpowers/plan.md"), "[dead](nope.md)\n");

    const val = validate(tmp);
    assert.equal(val.status, 0, val.stdout);
    const dead = val.report.findings.filter((f) => f.code === "DOC_DEAD_LINK");
    assert.equal(dead.length, 2, JSON.stringify(dead));
    assert.ok(dead.some((f) => f.path === "docs/knowledge/note.md" && f.message.includes("missing.md")));
    assert.ok(dead.some((f) => f.path === "README.md" && f.message.includes("missing.md")));
    assert.ok(!dead.some((f) => f.path === "docs/superpowers/plan.md"));
    assert.ok(dead.every((f) => !f.message.includes("also-missing.md")));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("--garden flags archived retro without AI review section (info only)", () => {
  const tmp = makeV3Project("aes-retro-ai-");
  try {
    const mk = (name, retro) => {
      const d = path.join(tmp, ".harness/workspace/archive", name);
      fs.mkdirSync(d, { recursive: true });
      fs.writeFileSync(path.join(d, "proposal.md"), "# P\n\n## 验收标准\n\n- [ ] item\n");
      fs.writeFileSync(path.join(d, "verify.md"), "# V\n");
      fs.writeFileSync(path.join(d, "retro.md"), retro);
    };
    mk("20261220-feature-old-001", "# Retro\n\n## 做得好的\n\n- x\n");
    mk("20261220-feature-old-002", "# Retro\n\n## AI 协作复盘 / 规则回写\n\n- ok\n");
    const val = validate(tmp, ["--garden", "--strict"]);
    assert.equal(val.status, 0, val.stdout);
    const hits = val.report.garden.findings.filter((f) => f.code === "GARDEN_RETRO_AI_REVIEW_MISSING");
    assert.equal(hits.length, 1, JSON.stringify(val.report.garden));
    assert.match(hits[0].path, /20261220-feature-old-001\/retro\.md$/);
    assert.equal(hits[0].level, "info");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("AI adapter red line covers GEMINI.md and .github/copilot-instructions.md", () => {
  const tmp = makeV3Project("aes-adapters-");
  try {
    fs.mkdirSync(path.join(tmp, ".github"), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, ".github/copilot-instructions.md"),
      Array.from({ length: 61 }, (_, i) => `rule ${i}`).join("\n") + "\n",
    );
    fs.writeFileSync(path.join(tmp, "GEMINI.md"), "# Gemini\n\n## L0 - Safety\n");
    const val = validate(tmp);
    assert.equal(val.status, 1, val.stdout);
    const hits = val.report.findings
      .filter((f) => f.code === "REDLINE_THICK_AI_RULES")
      .map((f) => f.path)
      .sort();
    assert.deepEqual(hits, [".github/copilot-instructions.md", "GEMINI.md"]);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
