import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeV3Project, validate, root } from "./helpers.mjs";
import { validateLayer0 } from "../src/lib/layer0.mjs";

const T = (tmp, ...rel) => path.join(tmp, ...rel);

const AWS_FAKE = "AKIA" + "EXAMPLE0FAKE1234";
const GH_FAKE = "ghp_" + "a".repeat(36);
const SLACK_FAKE = "xoxb-" + "1234567890";
const BEARER_FAKE = "Authorization: Bearer " + "a".repeat(32);
const PEM_FAKE = "-----BEGIN " + "RSA PRIVATE KEY-----";

test("consumer project detects high-confidence credentials, does not echo value, strict fails", () => {
  const tmp = makeV3Project("aes-sens-hit-");
  try {
    fs.mkdirSync(T(tmp, "docs/rules"), { recursive: true });
    fs.writeFileSync(
      T(tmp, "docs/rules/secret.md"),
      `# note\n\n- ${AWS_FAKE}\n- again ${AWS_FAKE}\n- ${GH_FAKE}\n- ${SLACK_FAKE}\n- ${BEARER_FAKE}\n`,
    );
    const lax = validate(tmp);
    assert.equal(lax.status, 0, lax.stdout);
    const hits = lax.report.findings.filter((f) => f.code === "SENSITIVE_DATA_FOUND");
    assert.equal(hits.length, 4, JSON.stringify(hits));
    for (const hit of hits) {
      assert.equal(hit.level, "warning");
      assert.equal(hit.path, "docs/rules/secret.md");
      assert.doesNotMatch(hit.message, /AKIA|ghp_|xoxb-|Bearer a/);
    }
    const strict = validate(tmp, ["--strict"]);
    assert.equal(strict.status, 1, strict.stdout);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("clean consumer project has no sensitive-data findings and passes strict", () => {
  const tmp = makeV3Project("aes-sens-clean-");
  try {
    const val = validate(tmp, ["--strict"]);
    assert.equal(val.status, 0, val.stdout);
    assert.ok(!val.report.findings.some((f) => f.code === "SENSITIVE_DATA_FOUND"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("docs/references is excluded from sensitive-data scan", () => {
  const tmp = makeV3Project("aes-sens-ref-");
  try {
    fs.mkdirSync(T(tmp, "docs/references"), { recursive: true });
    fs.writeFileSync(T(tmp, "docs/references/example.md"), `sample token: ${GH_FAKE}\n`);
    const val = validate(tmp);
    assert.ok(!val.report.findings.some((f) => f.code === "SENSITIVE_DATA_FOUND"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("Layer 0 scans templates and skills as errors and repo itself stays clean", () => {
  const repo = validateLayer0(root);
  assert.ok(!repo.findings.some((f) => f.code === "SENSITIVE_DATA_FOUND"), JSON.stringify(repo.findings));

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-sens-l0-"));
  try {
    fs.mkdirSync(T(tmp, "templates/change"), { recursive: true });
    fs.writeFileSync(T(tmp, "templates/change/secret.md"), `key: ${AWS_FAKE}\n`);
    fs.mkdirSync(T(tmp, ".trae/skills/harness-x"), { recursive: true });
    fs.writeFileSync(T(tmp, ".trae/skills/harness-x/SKILL.md"), `token: ${SLACK_FAKE}\n`);
    fs.mkdirSync(T(tmp, "contract"), { recursive: true });
    fs.writeFileSync(T(tmp, "contract/harness-contract.md"), `${PEM_FAKE}\n`);
    const r = validateLayer0(tmp);
    const paths = r.findings
      .filter((f) => f.code === "SENSITIVE_DATA_FOUND")
      .map((f) => f.path)
      .sort();
    assert.deepEqual(paths, [
      ".trae/skills/harness-x/SKILL.md",
      "contract/harness-contract.md",
      "templates/change/secret.md",
    ]);
    for (const f of r.findings.filter((x) => x.code === "SENSITIVE_DATA_FOUND")) {
      assert.equal(f.level, "error");
      assert.doesNotMatch(f.message, /AKIA|xoxb-|BEGIN/);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
