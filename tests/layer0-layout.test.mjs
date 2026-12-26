import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateLayer0 } from "../src/lib/layer0.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("validate layer0 passes on standards repo", () => {
  const r = spawnSync(process.execPath, [path.join(root, "src/validate.mjs")], { cwd: root, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr || r.stdout);
});

test("validateLayer0 flags unregistered non-hidden top-level directory", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-layer0-"));
  try {
    fs.mkdirSync(path.join(tmp, "vendor"));
    const r = validateLayer0(tmp);
    assert.ok(r.findings.some((f) => f.code === "UNREGISTERED_LAYER0_DIR" && f.path === "vendor"));
    assert.equal(r.ok, false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("validateLayer0 ignores hidden infrastructure directories", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-layer0-hidden-"));
  try {
    fs.mkdirSync(path.join(tmp, ".github"));
    const r = validateLayer0(tmp);
    assert.ok(!r.findings.some((f) => f.code === "UNREGISTERED_LAYER0_DIR"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("validateLayer0 flags skill package without SKILL.md and missing registered skills", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-layer0-skill-"));
  try {
    fs.mkdirSync(path.join(tmp, ".trae", "skills", "harness-adopt"), { recursive: true });
    fs.mkdirSync(path.join(tmp, ".trae", "skills", "broken-skill"), { recursive: true });
    const r = validateLayer0(tmp);
    assert.ok(r.findings.some((f) => f.code === "LAYER0_SKILL_INVALID" && f.path === ".trae/skills/broken-skill/SKILL.md"));
    assert.ok(r.findings.some((f) => f.code === "MISSING_LAYER0_SKILL" && f.path === ".trae/skills/harness-adopt/SKILL.md"));
    assert.ok(!r.findings.some((f) => f.code === "MISSING_LAYER0_SKILL" && f.path === ".trae/skills/broken-skill/SKILL.md"));
    assert.equal(r.ok, false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("validateLayer0 allows self-hosting .harness/ when project.yaml marker exists", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-layer0-selfhost-"));
  try {
    fs.mkdirSync(path.join(tmp, ".harness", "workspace"), { recursive: true });
    fs.writeFileSync(path.join(tmp, ".harness", "project.yaml"), "schemaVersion: \"3.0.0\"\n");
    const r = validateLayer0(tmp);
    assert.equal(r.selfHosting, true);
    assert.ok(!r.findings.some((f) => f.code === "LAYER0_SELF_HOSTING_INVALID"));
    assert.ok(!r.findings.some((f) => f.code === "UNREGISTERED_LAYER0_DIR" && f.path === ".harness"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("validateLayer0 flags .harness/ without project.yaml marker", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-layer0-selfhost-bad-"));
  try {
    fs.mkdirSync(path.join(tmp, ".harness", "workspace"), { recursive: true });
    const r = validateLayer0(tmp);
    assert.equal(r.selfHosting, false);
    assert.ok(r.findings.some((f) => f.code === "LAYER0_SELF_HOSTING_INVALID" && f.path === ".harness"));
    assert.equal(r.ok, false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("validateLayer0 reuses red line 1 and 2 checks", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-layer0-redline-"));
  try {
    for (const d of ["rules", "skills", "checks"]) fs.mkdirSync(path.join(tmp, "docs", "harness", d), { recursive: true });
    fs.writeFileSync(path.join(tmp, "AI_RULES.md"), "# AI Rules\n\n## L2 - Confirmation\n");
    const r = validateLayer0(tmp);
    assert.ok(r.findings.some((f) => f.code === "REDLINE_STANDARDS_TREE"));
    assert.ok(r.findings.some((f) => f.code === "REDLINE_THICK_AI_RULES"));
    assert.equal(r.ok, false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
