import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { FORBIDDEN_LEGACY_PATHS } from "../src/lib/paths.mjs";
import { makeV3Project, run, validate, codes } from "./helpers.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("FORBIDDEN_LEGACY_PATHS matches contract §3.3 list", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  const sec33 = text.slice(text.indexOf("### 3.3 禁止"), text.indexOf("## 4. workspace"));
  const start = sec33.indexOf("**禁止路径**");
  const end = sec33.indexOf("**禁止配置内容**");
  assert.ok(start >= 0 && end > start, "contract §3.3 forbidden-path table missing");
  const listed = [...sec33.slice(start, end).matchAll(/^\|\s*`([^`]+)`\s*\|/gm)].map((m) =>
    m[1].replace(/\/$/, ""),
  );
  assert.ok(listed.length > 0, "no forbidden paths parsed from contract §3.3");
  assert.deepEqual([...FORBIDDEN_LEGACY_PATHS].sort(), listed.sort());
});

test("v1 blueprint config is a validate error (contract §3.3 red line 4)", () => {
  const tmp = makeV3Project("aes-blueprint-");
  fs.appendFileSync(path.join(tmp, ".harness/project.yaml"), "\napiVersion: harness.blueprint/v1\n", "utf8");
  const val = validate(tmp);
  assert.equal(val.status, 1);
  const finding = val.report.findings.find((f) => f.code === "LEGACY_V1_BLUEPRINT");
  assert.ok(finding, "LEGACY_V1_BLUEPRINT finding missing");
  assert.equal(finding.level, "error");
  assert.equal(finding.path, ".harness/project.yaml");
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("adopt does not block on forbidden paths; validate does", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-boundary-"));
  fs.mkdirSync(path.join(tmp, ".harness", "wiki"), { recursive: true });
  const adopt = run("src/adopt.mjs", ["--project", tmp]);
  assert.equal(adopt.status, 0, adopt.stdout + adopt.stderr);
  const val = validate(tmp);
  assert.equal(val.status, 1);
  assert.ok(codes(val.report, "error").includes("FORBIDDEN_PATH"));
  assert.ok(val.report.findings.some((f) => f.code === "FORBIDDEN_PATH" && f.path === ".harness/wiki"));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("validate fails when forbidden legacy directory exists on a v3-complete project", () => {
  const tmp = makeV3Project("aes-forbidden-");
  fs.mkdirSync(path.join(tmp, ".harness", "skills"), { recursive: true });
  const val = validate(tmp);
  assert.equal(val.status, 1);
  // The forbidden path is the only error on an otherwise valid project
  assert.deepEqual(codes(val.report, "error"), ["FORBIDDEN_PATH"]);
  assert.ok(val.report.findings.some((f) => f.code === "FORBIDDEN_PATH" && f.path === ".harness/skills"));
  fs.rmSync(tmp, { recursive: true, force: true });
});
