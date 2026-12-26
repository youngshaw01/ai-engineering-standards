import fs from "node:fs";
import path from "node:path";
import {
  STANDARDS_TREE_SIGNATURE,
  STANDARDS_TREE_MIN_HITS,
  REDLINE_SCAN_SKIP_DIRS,
  DOCS_LEGACY_EXEMPT,
  AI_RULE_FILES,
  THICK_RULE_MAX_LINES,
  THICK_RULE_PATTERNS,
} from "./paths.mjs";

function relPath(projectRoot, p) {
  return path.relative(projectRoot, p).split(path.sep).join("/") || ".";
}

/** Signature dir match: exact name or `<signature>-*` / `<signature>_*` variant (case-insensitive). */
function signatureBase(name) {
  const n = name.toLowerCase();
  for (const sig of STANDARDS_TREE_SIGNATURE) {
    if (n === sig || n.startsWith(`${sig}-`) || n.startsWith(`${sig}_`)) return sig;
  }
  return null;
}

/** Contract §6 red line 1 — standards-tree copy detection (repo-root recursive; only docs/_legacy subtree exempt). */
export function checkStandardsTreeCopy(projectRoot, findings) {
  const stack = [projectRoot];
  const legacyRoot = `docs/${DOCS_LEGACY_EXEMPT}`;
  while (stack.length) {
    const dir = stack.pop();
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory());
    const hits = dirs.filter((e) => signatureBase(e.name));
    if (hits.length >= STANDARDS_TREE_MIN_HITS) {
      findings.push({
        level: "error",
        code: "REDLINE_STANDARDS_TREE",
        path: relPath(projectRoot, dir),
        message: `standards-tree copy: ${hits.map((h) => h.name).join(", ")} (contract §6 red line 1; extract to docs/rules|knowledge then move to docs/_legacy)`,
      });
    }
    for (const e of dirs) {
      if (REDLINE_SCAN_SKIP_DIRS.has(e.name.toLowerCase())) continue;
      const child = path.join(dir, e.name);
      const rel = relPath(projectRoot, child);
      if (rel === legacyRoot || rel.startsWith(`${legacyRoot}/`)) continue;
      stack.push(child);
    }
  }
}

/** Contract §6 red line 2 — inspect existing AI-rule adapters that would fail validate. */
export function inspectThickAiRules(projectRoot) {
  const hits = [];
  for (const name of AI_RULE_FILES) {
    const p = path.join(projectRoot, name);
    if (!fs.existsSync(p) || !fs.statSync(p).isFile()) continue;
    const text = fs.readFileSync(p, "utf8");
    const lines = text.split(/\r?\n/);
    if (lines.length && lines[lines.length - 1] === "") lines.pop(); // trailing newline is not a line
    const matched = THICK_RULE_PATTERNS.filter((re) => re.test(text)).map((re) => re.source);
    if (lines.length > THICK_RULE_MAX_LINES || matched.length) {
      const why = [];
      if (lines.length > THICK_RULE_MAX_LINES) why.push(`${lines.length} lines > ${THICK_RULE_MAX_LINES}`);
      if (matched.length) why.push(`L0-L5 rule-body patterns (${matched.join(", ")})`);
      hits.push({ path: name, lines: lines.length, reasons: why });
    }
  }
  return hits;
}

/** Contract §6 red line 2 — thick AI-rule adapter detection. */
export function checkThickAiRules(projectRoot, findings) {
  for (const hit of inspectThickAiRules(projectRoot)) {
    findings.push({
      level: "error",
      code: "REDLINE_THICK_AI_RULES",
      path: hit.path,
      message: `thick AI-rule adapter (${hit.reasons.join("; ")}); must be a thin pointer to AGENTS.md / standards library (contract §6 red line 2)`,
    });
  }
}
