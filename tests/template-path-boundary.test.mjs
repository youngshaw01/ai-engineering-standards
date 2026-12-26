import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { run, root } from "./helpers.mjs";

function tmpDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function makeDirLink(target, link) {
  fs.symlinkSync(target, link, process.platform === "win32" ? "junction" : "dir");
}

test("init rejects symlinked .harness pointing outside project without writing", () => {
  const tmp = tmpDir("aes-symlink-");
  const outside = tmpDir("aes-outside-");
  makeDirLink(outside, path.join(tmp, ".harness"));
  const r = run("src/init.mjs", ["--project", tmp, "--force", "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.error, "UNSAFE_PATH");
  assert.ok(out.details.some((d) => d.includes(".harness")), JSON.stringify(out.details));
  assert.equal(fs.existsSync(path.join(outside, "project.yaml")), false);
  assert.equal(fs.existsSync(path.join(outside, "README.md")), false);
  assert.equal(fs.existsSync(path.join(tmp, "AGENTS.md")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.rmSync(outside, { recursive: true, force: true });
});

test("adopt --dry-run also rejects symlinked target (UNSAFE_PATH)", () => {
  const tmp = tmpDir("aes-symlink-dry-");
  const outside = tmpDir("aes-outside-dry-");
  makeDirLink(outside, path.join(tmp, ".harness"));
  const r = run("src/adopt.mjs", ["--project", tmp, "--dry-run", "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.error, "UNSAFE_PATH");
  assert.ok(out.details.some((d) => d.includes(".harness")));
  assert.deepEqual(fs.readdirSync(outside), []);
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.rmSync(outside, { recursive: true, force: true });
});

test("symlink pointing inside project is still rejected", () => {
  const tmp = tmpDir("aes-symlink-in-");
  fs.mkdirSync(path.join(tmp, "real-dir"), { recursive: true });
  makeDirLink(path.join(tmp, "real-dir"), path.join(tmp, ".harness"));
  const r = run("src/init.mjs", ["--project", tmp, "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.equal(JSON.parse(r.stdout).error, "UNSAFE_PATH");
  assert.equal(fs.existsSync(path.join(tmp, "AGENTS.md")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("normal project init/adopt is unaffected and contract/README document UNSAFE_PATH", () => {
  const tmp = tmpDir("aes-path-ok-");
  const r = run("src/init.mjs", ["--project", tmp, "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(JSON.parse(r.stdout).error, undefined);
  assert.ok(fs.existsSync(path.join(tmp, ".harness", "project.yaml")));
  fs.rmSync(tmp, { recursive: true, force: true });

  const contract = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(contract, /UNSAFE_PATH/);
  assert.match(contract, /symlink\/junction/);
  const adoption = fs.readFileSync(path.join(root, "contract/adoption-contract.md"), "utf8");
  assert.match(adoption, /UNSAFE_PATH/);
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /UNSAFE_PATH/);
});
