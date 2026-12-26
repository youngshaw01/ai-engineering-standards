import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { run, root, validate } from "./helpers.mjs";
import { LAYER0_LAYOUT } from "../src/lib/paths.mjs";

function tmpDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test("adopt --dry-run reports thick AI-rule adapter preflight without writing", () => {
  const tmp = tmpDir("aes-preflight-");
  const thick = Array.from({ length: 80 }, (_, i) => `rule line ${i + 1}`).join("\n") + "\n";
  fs.writeFileSync(path.join(tmp, "CLAUDE.md"), thick);
  const r = run("src/adopt.mjs", ["--project", tmp, "--dry-run", "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.preflight.thickAiRules.length, 1);
  const hit = out.preflight.thickAiRules[0];
  assert.equal(hit.path, "CLAUDE.md");
  assert.equal(hit.lines, 80);
  assert.equal(hit.wouldFail, "REDLINE_THICK_AI_RULES");
  assert.match(hit.reasons.join(";"), /80 lines > 60/);
  assert.match(hit.remediation, /thin pointer/i);
  const tpl = fs.readFileSync(path.join(root, "templates/adapters/thin-ai-rules.md"), "utf8").trim();
  assert.equal(hit.pointerTemplate, tpl);
  assert.equal(fs.existsSync(path.join(tmp, ".harness", "project.yaml")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("adopt predicts REDLINE_THICK_AI_RULES for pattern-matched adapter and validate confirms it", () => {
  const tmp = tmpDir("aes-preflight-pat-");
  fs.writeFileSync(path.join(tmp, ".cursorrules"), "# L0 - Safety\n1\n2\n3\n");
  const r = run("src/adopt.mjs", ["--project", tmp, "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const out = JSON.parse(r.stdout);
  const hit = out.preflight.thickAiRules.find((h) => h.path === ".cursorrules");
  assert.ok(hit, r.stdout);
  assert.equal(hit.wouldFail, "REDLINE_THICK_AI_RULES");
  assert.match(hit.reasons.join(";"), /L0-L5 rule-body patterns/);
  assert.ok(fs.existsSync(path.join(tmp, ".cursorrules")), "adopt must not rewrite existing adapter");

  const val = validate(tmp);
  assert.equal(val.status, 1, val.stdout);
  const codes = (val.report?.findings ?? []).map((f) => `${f.code}:${f.path}`);
  assert.ok(codes.includes("REDLINE_THICK_AI_RULES:.cursorrules"), val.stdout);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("thin AI-rule adapter is not flagged by preflight", () => {
  const tmp = tmpDir("aes-preflight-thin-");
  fs.writeFileSync(path.join(tmp, "CLAUDE.md"), "# Thin\n\n- See AGENTS.md\n");
  const r = run("src/adopt.mjs", ["--project", tmp, "--dry-run", "--project-id", "demo", "--display-name", "Demo"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.deepEqual(JSON.parse(r.stdout).preflight.thickAiRules, []);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("thin pointer template is shipped, <=60 lines, registered and documented", () => {
  const tplPath = path.join(root, "templates/adapters/thin-ai-rules.md");
  assert.ok(fs.existsSync(tplPath));
  const tpl = fs.readFileSync(tplPath, "utf8");
  const lines = tpl.split(/\r?\n/);
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  assert.ok(lines.length <= 60, `template has ${lines.length} lines`);
  assert.doesNotMatch(tpl, /^#{1,6}\s*L[0-5]\b/im);
  assert.ok(LAYER0_LAYOUT.includes("templates/adapters"));

  const contract = fs.readFileSync(path.join(root, "contract/harness-contract.md"), "utf8");
  assert.match(contract, /adapters\/\s+# 薄 AI 规则适配层指针模板/);
  assert.match(contract, /templates\/adapters\/thin-ai-rules\.md/);

  const adoption = fs.readFileSync(path.join(root, "contract/adoption-contract.md"), "utf8");
  assert.match(adoption, /preflight\.thickAiRules/);
  assert.match(adoption, /templates\/adapters\/thin-ai-rules\.md/);

  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /preflight\.thickAiRules/);
});
