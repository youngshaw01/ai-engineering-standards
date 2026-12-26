import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { run, root, validate } from "./helpers.mjs";
import { parseProjectYaml } from "../src/lib/yaml.mjs";

function tmpDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test("all tools support --help (exit 0) and -h with tool-specific usage", () => {
  const cases = [
    ["init", "--project-id"],
    ["adopt", "--acknowledge-legacy"],
    ["validate", "--report"],
  ];
  for (const [tool, marker] of cases) {
    for (const flag of ["--help", "-h"]) {
      const r = run(`src/${tool}.mjs`, [flag]);
      assert.equal(r.status, 0, `${tool} ${flag}: ${r.stdout}${r.stderr}`);
      assert.ok(r.stdout.includes(marker), `${tool} ${flag} missing ${marker}`);
      assert.match(r.stdout, /Exit codes:/);
    }
  }
});

test("argument whitelists are isolated per tool", () => {
  const tmp = tmpDir("aes-whitelist-");
  const initStrict = run("src/init.mjs", ["--project", tmp, "--strict"]);
  assert.equal(initStrict.status, 1);
  assert.match(initStrict.stdout, /unknown option: --strict/);

  const adoptReport = run("src/adopt.mjs", ["--project", tmp, "--report", "text"]);
  assert.equal(adoptReport.status, 1);
  assert.match(adoptReport.stdout, /unknown option: --report/);

  const validateProjectId = run("src/validate.mjs", ["--project", tmp, "--project-id", "x"]);
  assert.equal(validateProjectId.status, 1);
  assert.match(validateProjectId.stdout, /unknown option: --project-id/);

  assert.equal(fs.existsSync(path.join(tmp, ".harness", "project.yaml")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("init rejects invalid projectId before writing any file", () => {
  const tmp = tmpDir("aes-bad-id-");
  for (const bad of ["Bad_ID", "Upper", "-leading", "a".repeat(64)]) {
    const r = run("src/init.mjs", ["--project", tmp, "--project-id", bad, "--display-name", "X"]);
    assert.equal(r.status, 1, `${bad}: ${r.stdout}`);
    const out = JSON.parse(r.stdout);
    assert.equal(out.error, "INVALID_ARGS");
    assert.match(r.stdout, /--project-id must match/);
  }
  assert.equal(fs.existsSync(path.join(tmp, ".harness", "project.yaml")), false);
  assert.equal(fs.existsSync(path.join(tmp, "AGENTS.md")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("init rejects empty, whitespace and multi-line displayName without writing", () => {
  const tmp = tmpDir("aes-bad-name-");
  for (const bad of ["", "   ", "Line1\nLine2", "Line1\rLine2"]) {
    const r = run("src/init.mjs", ["--project", tmp, "--project-id", "ok-id", "--display-name", bad]);
    assert.equal(r.status, 1, JSON.stringify(bad));
    const out = JSON.parse(r.stdout);
    assert.equal(out.error, "INVALID_ARGS");
  }
  assert.equal(fs.existsSync(path.join(tmp, ".harness", "project.yaml")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("adopt validates args before legacy blocking", () => {
  const tmp = tmpDir("aes-adopt-args-");
  fs.mkdirSync(path.join(tmp, ".harness"), { recursive: true });
  fs.writeFileSync(path.join(tmp, ".harness", "harness.yaml"), "version: 1\n");
  const r = run("src/adopt.mjs", ["--project", tmp, "--project-id", "Bad_ID"]);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.equal(JSON.parse(r.stdout).error, "INVALID_ARGS");
  assert.equal(fs.existsSync(path.join(tmp, ".harness", "project.yaml")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("displayName quotes and backslashes are escaped and round-trip through validate", () => {
  const tmp = tmpDir("aes-escape-");
  const name = 'My "App" \\ v1';
  const r = run("src/init.mjs", ["--project", tmp, "--project-id", "demo", "--display-name", name]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const text = fs.readFileSync(path.join(tmp, ".harness", "project.yaml"), "utf8");
  assert.ok(text.includes('displayName: "My \\"App\\" \\\\ v1"'), text);
  assert.equal(parseProjectYaml(text).displayName, name);
  const val = validate(tmp, ["--strict"]);
  assert.equal(val.status, 0, val.stdout + val.stderr);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("README documents params, exit codes and uses node --test", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /## 参数与退出码/);
  assert.match(readme, /--acknowledge-legacy/);
  assert.match(readme, /--report json\\?\|text/);
  assert.match(readme, /退出码/);
  assert.match(readme, /node --test\r?\n/);
  assert.ok(!readme.includes("tests/*.test.mjs"));
});

test("contract §11 registers CLI failure codes, help and whitelist", () => {
  const text = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  const sec11 = text.slice(text.indexOf("## 11. 生命周期"), text.indexOf("### 11.1"));
  assert.match(sec11, /1=参数非法/);
  assert.match(sec11, /4=VCS 歧义/);
  assert.match(sec11, /帮助/);
  assert.match(sec11, /白名单/);
});
