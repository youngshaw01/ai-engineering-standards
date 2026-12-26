import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeV3Project, validate, codes, root } from "./helpers.mjs";
import { validateLayer0 } from "../src/lib/layer0.mjs";

const T = (tmp, ...rel) => path.join(tmp, ...rel);

test("self-hosting Layer 0 repo has no version drift, dead change paths or placeholders", () => {
  const r = validateLayer0(root);
  for (const code of ["VERSION_DRIFT", "DEAD_CHANGE_PATH", "PLACEHOLDER_UNRESOLVED"]) {
    assert.ok(!r.findings.some((f) => f.code === code), `${code}: ${JSON.stringify(r.findings)}`);
  }
});

test("Layer 0 version consistency flags VERSION drift in contract, CHANGELOG and project.yaml", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-gov-ver-"));
  try {
    fs.writeFileSync(T(tmp, "VERSION"), "9.9.9\n");
    fs.mkdirSync(T(tmp, "contract"));
    fs.writeFileSync(T(tmp, "contract", "harness-contract.md"), "# c\n\n> **版本**：`3.6.0`（x）\n");
    fs.writeFileSync(T(tmp, "CHANGELOG.md"), "# Changelog\n\n## [3.6.0] - 2026-12-17\n");
    fs.mkdirSync(T(tmp, ".harness"));
    fs.writeFileSync(
      T(tmp, ".harness", "project.yaml"),
      'schemaVersion: "3.0.0"\nprojectId: t\ndisplayName: T\nstandards:\n  version: "3.5.0"\n',
    );
    const r = validateLayer0(tmp);
    const drift = r.findings.filter((f) => f.code === "VERSION_DRIFT");
    assert.deepEqual(drift.map((f) => f.path).sort(), [
      ".harness/project.yaml",
      "CHANGELOG.md",
      "contract/harness-contract.md",
    ]);
    for (const f of drift) assert.equal(f.level, "error");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("consumer project standards.version drift → STANDARDS_VERSION_DRIFT warning", () => {
  const tmp = makeV3Project("aes-gov-drift-");
  try {
    const yamlPath = T(tmp, ".harness", "project.yaml");
    const text = fs.readFileSync(yamlPath, "utf8").replace(/(\n\s+version:\s*)"[^"]+"/, '$1"0.0.1"');
    fs.writeFileSync(yamlPath, text);
    const lax = validate(tmp);
    assert.equal(lax.status, 0, lax.stdout);
    const hit = lax.report.findings.find((f) => f.code === "STANDARDS_VERSION_DRIFT");
    assert.ok(hit, JSON.stringify(lax.report.findings));
    assert.equal(hit.path, ".harness/project.yaml");
    const strict = validate(tmp, ["--strict"]);
    assert.equal(strict.status, 1, strict.stdout);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("dead changes/ references: archived path and unknown path flagged; docs/superpowers excluded", () => {
  const tmp = makeV3Project("aes-gov-dead-");
  try {
    fs.mkdirSync(T(tmp, ".harness/workspace/archive/20261030-docs-java-engineering-skills-001"), { recursive: true });
    fs.mkdirSync(T(tmp, "docs/rules"), { recursive: true });
    fs.writeFileSync(
      T(tmp, "docs/rules/refs.md"),
      [
        "# refs",
        "",
        "- archived: `.harness/workspace/changes/docs-java-engineering-skills-001/`",
        "- unknown: `.harness/workspace/changes/feature-missing-001/`",
        "",
      ].join("\n"),
    );
    fs.mkdirSync(T(tmp, "docs/superpowers"), { recursive: true });
    fs.writeFileSync(
      T(tmp, "docs/superpowers/old-plan.md"),
      "historical: `.harness/workspace/changes/feature-ancient-001/`\n",
    );
    const val = validate(tmp);
    assert.equal(val.status, 0, val.stdout);
    const dead = val.report.findings.filter((f) => f.code === "DEAD_CHANGE_PATH");
    assert.equal(dead.length, 2, JSON.stringify(dead));
    assert.ok(dead.some((f) => /archive\/20261030-docs-java-engineering-skills-001\//.test(f.message)));
    assert.ok(dead.some((f) => /feature-missing-001/.test(f.message)));
    assert.ok(dead.every((f) => f.path === "docs/rules/refs.md"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("unresolved {{UPPER_CASE}} placeholder in consumer docs → PLACEHOLDER_UNRESOLVED", () => {
  const tmp = makeV3Project("aes-gov-ph-");
  try {
    fs.writeFileSync(
      T(tmp, "docs/knowledge/README.md"),
      "# knowledge\n\n## 变更记录\n\n| {{ADOPTED_AT}} | bootstrap | init |\n",
    );
    const val = validate(tmp);
    assert.equal(val.status, 0, val.stdout);
    const hit = val.report.findings.find((f) => f.code === "PLACEHOLDER_UNRESOLVED");
    assert.ok(hit, JSON.stringify(val.report.findings));
    assert.equal(hit.path, "docs/knowledge/README.md");
    assert.match(hit.message, /\{\{ADOPTED_AT\}\}/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("Layer 0 ignores template placeholders; layer0 dead-path/placeholder findings are errors", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-gov-l0-"));
  try {
    fs.mkdirSync(T(tmp, "templates/minimal/docs/knowledge"), { recursive: true });
    fs.writeFileSync(T(tmp, "templates/minimal/docs/knowledge/README.md"), "{{ADOPTED_AT}}\n");
    let r = validateLayer0(tmp);
    assert.ok(!r.findings.some((f) => f.code === "PLACEHOLDER_UNRESOLVED"));

    fs.mkdirSync(T(tmp, "docs/rules"), { recursive: true });
    fs.writeFileSync(T(tmp, "docs/rules/a.md"), "`.harness/workspace/changes/feature-gone-001/`\n");
    fs.writeFileSync(T(tmp, "docs/rules/b.md"), "{{ADOPTED_AT}}\n");
    r = validateLayer0(tmp);
    const dead = r.findings.find((f) => f.code === "DEAD_CHANGE_PATH");
    const ph = r.findings.find((f) => f.code === "PLACEHOLDER_UNRESOLVED");
    assert.ok(dead && dead.level === "error");
    assert.ok(ph && ph.level === "error");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
