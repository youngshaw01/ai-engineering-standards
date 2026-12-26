import fs from "node:fs";
import path from "node:path";
import { collectGovernanceFiles } from "./consistency.mjs";

/** Contract §12 — high-confidence credential scan for user-facing docs/config. */

const SENSITIVE_PATTERNS = [
  { name: "private-key-block", re: /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/ },
  { name: "aws-access-key-id", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "github-token", re: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{22,})\b/ },
  { name: "slack-token", re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: "bearer-token", re: /\bAuthorization\s*:\s*Bearer\s+[A-Za-z0-9._~+/=-]{30,}/i },
];

const LAYER0_EXTRA_DIRS = ["contract", "templates", ".trae/skills"];

function walkMarkdown(dir, out) {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMarkdown(p, out);
    else if (e.name.endsWith(".md")) out.push(p);
  }
}

function collectScanFiles(root, includeLayer0Extras) {
  const files = collectGovernanceFiles(root);
  if (includeLayer0Extras) {
    for (const rel of LAYER0_EXTRA_DIRS) walkMarkdown(path.join(root, rel), files);
  }
  return files;
}

/** Scan files for high-confidence credential patterns; report pattern names only (never echo values). */
export function checkSensitiveData(root, findings, { level = "warning", includeLayer0Extras = false } = {}) {
  for (const file of collectScanFiles(root, includeLayer0Extras)) {
    const rel = path.relative(root, file).split(path.sep).join("/");
    const text = fs.readFileSync(file, "utf8");
    for (const { name, re } of SENSITIVE_PATTERNS) {
      if (!re.test(text)) continue;
      findings.push({
        level,
        code: "SENSITIVE_DATA_FOUND",
        path: rel,
        message: `possible high-confidence credential detected (pattern: ${name}); remove it and use env placeholder`,
      });
    }
  }
}
