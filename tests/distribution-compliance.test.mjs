import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function walk(dir, exts, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(abs, exts, out);
    else if (exts.includes(path.extname(ent.name))) {
      out.push(path.relative(root, abs).split(path.sep).join("/"));
    }
  }
  return out;
}

const DRIVE_PATH = /(?:^|[^A-Za-z])[A-Za-z]:(?:\\+|\/)/;
const LOCAL_USER_DIR = /Users[\\/]/;

test("unlicensed vendor reference directories are not distributed", () => {
  for (const vendor of ["baidu", "huawei"]) {
    assert.equal(
      fs.existsSync(path.join(root, "docs/references/coding-standards", vendor)),
      false,
      `${vendor} must not be distributed in the repository`,
    );
  }
  assert.ok(fs.existsSync(path.join(root, "docs/references/coding-standards/README.md")));
});

test("coding-standards index points to official sources and marks no-redistribution", () => {
  const readme = read("docs/references/coding-standards/README.md");
  assert.match(readme, /https:\/\/github\.com\/ecomfe\/spec/);
  assert.match(readme, /https:\/\/support\.huaweicloud\.com\/usermanual-codecheck\//);
  assert.match(readme, /不再随仓库分发/);
  assert.match(readme, /不得对外分发或再分发/);

  const guidelines = read("docs/references/coding-standards/coding-agent-guidelines.md");
  assert.doesNotMatch(guidelines, /\]\(baidu\//);
  assert.doesNotMatch(guidelines, /\]\(huawei\//);
  assert.match(guidelines, /https:\/\/github\.com\/ecomfe\/spec/);
  assert.match(guidelines, /https:\/\/support\.huaweicloud\.com\/usermanual-codecheck\//);
  assert.match(guidelines, /不再随本仓库分发/);
});

test("root README and contract state internal-only / no-redistribution boundary", () => {
  const readme = read("README.md");
  assert.match(readme, /不得对外分发或再分发/);
  assert.match(readme, /无独立许可的第三方规范不随本仓库分发/);

  const contract = read("contract/harness-contract.md");
  assert.match(contract, /不得对外分发或再分发/);
  assert.match(contract, /不随仓库分发（仅保留官方来源链接）/);
});

test("pilot example and historical retros are anonymized", () => {
  const exampleDir = "examples/pilot/demo-app";
  assert.equal(fs.existsSync(path.join(root, exampleDir)), true);
  const jsonFiles = fs.readdirSync(path.join(root, exampleDir)).filter((f) => f.endsWith(".json"));
  assert.ok(jsonFiles.length >= 3);
  for (const f of jsonFiles) {
    const text = read(`${exampleDir}/${f}`);
    assert.doesNotThrow(() => JSON.parse(text), `${f} must be valid JSON`);
    assert.doesNotMatch(text, DRIVE_PATH, `${f} contains a drive-letter absolute path`);
    assert.doesNotMatch(text, LOCAL_USER_DIR, `${f} contains a local user directory`);
  }

  const retros = fs.readdirSync(path.join(root, "docs/superpowers/retros")).sort();
  assert.deepEqual(retros, [
    "2026-10-17-project-a-pilot-retro.md",
    "2026-10-17-project-b-migration-retro.md",
    "2026-10-17-project-c-migration-retro.md",
    "2026-10-17-v302-release-audit.md",
    "2026-12-17-superpowers-backfill-exception.md",
  ]);
  const changelog = read("CHANGELOG.md");
  for (const name of retros.slice(0, 3)) {
    assert.match(changelog, new RegExp(name.replace(/\./g, "\\.")), `CHANGELOG must link ${name}`);
  }
});

test("current docs, examples and archive records contain no local absolute paths", () => {
  const files = [
    "CHANGELOG.md",
    "README.md",
    ...walk(path.join(root, "contract"), [".md"]),
    ...walk(path.join(root, "examples/pilot"), [".md", ".json"]),
    ...walk(path.join(root, "docs/superpowers"), [".md"]),
    ...walk(path.join(root, ".harness/workspace"), [".md"]),
  ];
  assert.ok(files.length > 10);
  for (const rel of files) {
    const text = read(rel);
    assert.doesNotMatch(text, DRIVE_PATH, `${rel} contains a drive-letter absolute path`);
    assert.doesNotMatch(text, LOCAL_USER_DIR, `${rel} contains a local user directory`);
  }
});
