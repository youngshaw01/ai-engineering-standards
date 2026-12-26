import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { root, makeV3Project, run, validate } from "./helpers.mjs";

test("schema defines optional standards.location", () => {
  const schema = JSON.parse(fs.readFileSync(path.join(root, "contract/project-config.schema.json"), "utf8"));
  const standards = schema.properties.standards;
  assert.ok(standards.properties.location, "standards.location missing");
  assert.equal(standards.properties.location.type, "string");
  assert.ok(!standards.required.includes("location"), "location must stay optional");
});

test("init and adopt write non-empty standards.location", () => {
  const initTmp = makeV3Project("aes-loc-");
  const initYaml = fs.readFileSync(path.join(initTmp, ".harness/project.yaml"), "utf8");
  assert.ok(!initYaml.includes("{{"), "unresolved template variable in generated project.yaml");
  const initMatch = initYaml.match(/^\s*location: "(.+)"$/m);
  assert.ok(initMatch && initMatch[1].length > 0, "init did not write standards.location");
  assert.ok(!initMatch[1].includes("\\"), "location should use forward slashes");
  fs.rmSync(initTmp, { recursive: true, force: true });

  const adoptTmp = fs.mkdtempSync(path.join(os.tmpdir(), "aes-loc-adopt-"));
  const r = run("src/adopt.mjs", [
    "--project",
    adoptTmp,
    "--vcs",
    "git",
    "--project-id",
    "loc",
    "--display-name",
    "Loc",
  ]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const adoptYaml = fs.readFileSync(path.join(adoptTmp, ".harness/project.yaml"), "utf8");
  assert.match(adoptYaml, /^\s*location: ".+"$/m);
  assert.ok(!adoptYaml.includes("{{"));
  fs.rmSync(adoptTmp, { recursive: true, force: true });
});

test("existing project without standards.location remains valid", () => {
  const tmp = makeV3Project("aes-loc-compat-");
  const yamlPath = path.join(tmp, ".harness/project.yaml");
  const yaml = fs.readFileSync(yamlPath, "utf8").replace(/^\s*location: ".+"\r?\n/m, "");
  assert.ok(!yaml.includes("location:"));
  fs.writeFileSync(yamlPath, yaml, "utf8");
  const val = validate(tmp, ["--strict"]);
  assert.equal(val.status, 0, val.stdout);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("templates and prompts reference standards.location and ask user when unknown", () => {
  const files = [
    "templates/minimal/AGENTS.md",
    "templates/minimal/.harness/README.md",
    "templates/minimal/.harness/workspace/changes/README.md",
    "templates/bootstrap/prompts/COORDINATOR.md",
  ];
  for (const rel of files) {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    assert.match(text, /standards\.location/, `${rel} missing standards.location`);
    assert.match(text, /先问用户/, `${rel} missing ask-user fallback`);
  }
});
