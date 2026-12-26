import fs from "node:fs";
import path from "node:path";
import { parseProjectYaml } from "./yaml.mjs";
import { deadRelativeLinks } from "./markdown-links.mjs";

/** Contract §12 — version drift, dead change paths, document dead links and unresolved template placeholders. */

const SEMVER = "([0-9]+\\.[0-9]+\\.[0-9]+)";
const CONTRACT_VERSION_RE = new RegExp(`^>\\s*\\*\\*版本\\*\\*：\`${SEMVER}\``, "m");
const CHANGELOG_VERSION_RE = new RegExp(`^## \\[${SEMVER}\\]`, "m");
const PLACEHOLDER_RE = /\{\{[A-Z][A-Z0-9_]*\}\}/g;
const CHANGE_REF_RE = /\.harness\/workspace\/changes\/([a-z][a-z0-9]*(?:-[a-z0-9]+)*-\d{3})(?![\w-])/g;
const KNOWLEDGE_DIR = "docs/knowledge";

/** Documentation subtrees excluded from governance scans (historical plans, references, legacy vault). */
const DOCS_SKIP_DIRS = new Set(["superpowers", "references", "_legacy"]);

function readVersionFile(root) {
  const file = path.join(root, "VERSION");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim() : null;
}

/** Layer 0 self-check: VERSION vs contract header vs CHANGELOG first entry vs self-hosting project.yaml. */
export function checkLayer0VersionConsistency(root, findings) {
  const expected = readVersionFile(root);
  if (!expected) return;

  const sources = [
    { rel: "contract/harness-contract.md", re: CONTRACT_VERSION_RE },
    { rel: "CHANGELOG.md", re: CHANGELOG_VERSION_RE },
  ];
  for (const { rel, re } of sources) {
    const file = path.join(root, rel);
    if (!fs.existsSync(file)) continue; // MISSING_LAYER0 covers absent layout paths
    const m = re.exec(fs.readFileSync(file, "utf8"));
    if (!m) {
      findings.push({
        level: "error",
        code: "VERSION_DRIFT",
        path: rel,
        message: `version marker not found; VERSION is ${expected}`,
      });
    } else if (m[1] !== expected) {
      findings.push({
        level: "error",
        code: "VERSION_DRIFT",
        path: rel,
        message: `version ${m[1]} does not match VERSION ${expected}`,
      });
    }
  }

  const yamlPath = path.join(root, ".harness", "project.yaml");
  if (fs.existsSync(yamlPath)) {
    try {
      const data = parseProjectYaml(fs.readFileSync(yamlPath, "utf8"));
      const actual = data?.standards?.version;
      if (actual && actual !== expected) {
        findings.push({
          level: "error",
          code: "VERSION_DRIFT",
          path: ".harness/project.yaml",
          message: `standards.version ${actual} does not match VERSION ${expected}`,
        });
      }
    } catch {
      // Parse/schema errors are reported by consumer validation.
    }
  }
}

/** Consumer check: project.yaml standards.version vs installed standards library VERSION. */
export function checkConsumerVersionDrift(projectRoot, data, standardsRoot, findings) {
  const actual = data?.standards?.version;
  if (!actual) return;
  const expected = readVersionFile(standardsRoot);
  if (!expected || actual === expected) return;
  findings.push({
    level: "warning",
    code: "STANDARDS_VERSION_DRIFT",
    path: ".harness/project.yaml",
    message: `standards.version ${actual} differs from standards library ${expected}`,
  });
}

export function collectGovernanceFiles(root) {
  const out = [];
  for (const rel of ["AGENTS.md", "README.md", "CHANGELOG.md", ".harness/project.yaml", ".harness/README.md"]) {
    const p = path.join(root, rel);
    if (fs.existsSync(p) && fs.statSync(p).isFile()) out.push(p);
  }
  const docs = path.join(root, "docs");
  if (!fs.existsSync(docs) || !fs.statSync(docs).isDirectory()) return out;
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (dir === docs && DOCS_SKIP_DIRS.has(e.name)) continue;
        walk(p);
      } else if (e.name.endsWith(".md")) {
        out.push(p);
      }
    }
  };
  walk(docs);
  return out;
}

/** Scan user-facing docs for `.harness/workspace/changes/<change-id>` references that no longer exist. */
export function checkDeadChangePaths(root, findings, level = "warning") {
  const archiveRoot = path.join(root, ".harness", "workspace", "archive");
  let archived = [];
  if (fs.existsSync(archiveRoot)) {
    archived = fs
      .readdirSync(archiveRoot, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name);
  }
  const seen = new Set();
  for (const file of collectGovernanceFiles(root)) {
    if (!file.endsWith(".md")) continue;
    const rel = path.relative(root, file).split(path.sep).join("/");
    const text = fs.readFileSync(file, "utf8");
    for (const m of text.matchAll(CHANGE_REF_RE)) {
      const id = m[1];
      const key = `${rel}|${id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (fs.existsSync(path.join(root, ".harness", "workspace", "changes", id))) continue;
      const arch = archived.find((name) => name === id || name.endsWith(`-${id}`));
      if (arch) {
        findings.push({
          level,
          code: "DEAD_CHANGE_PATH",
          path: rel,
          message: `stale active path for ${id}; archived as .harness/workspace/archive/${arch}/`,
        });
      } else {
        findings.push({
          level,
          code: "DEAD_CHANGE_PATH",
          path: rel,
          message: `references unknown change path: .harness/workspace/changes/${id}/`,
        });
      }
    }
  }
}

/** Contract §12 — dead relative markdown links in user-facing docs (README + knowledge/rules). */
export function checkDeadDocLinks(root, findings, level = "warning") {
  const files = [];
  const readme = path.join(root, "README.md");
  if (fs.existsSync(readme) && fs.statSync(readme).isFile()) files.push(readme);
  const walk = (dir) => {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".md")) files.push(p);
    }
  };
  for (const sub of [KNOWLEDGE_DIR, "docs/rules"]) {
    const dir = path.join(root, sub);
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) walk(dir);
  }
  for (const file of files) {
    const rel = path.relative(root, file).split(path.sep).join("/");
    const text = fs.readFileSync(file, "utf8");
    for (const link of deadRelativeLinks(file, text)) {
      findings.push({
        level,
        code: "DOC_DEAD_LINK",
        path: rel,
        message: `dead relative markdown link (line ${link.line}): ${link.raw}`,
      });
    }
  }
}

/** Scan user-facing docs/config for unresolved `{{UPPER_CASE}}` template placeholders. */
export function checkUnresolvedPlaceholders(root, findings, level = "warning") {
  const seen = new Set();
  for (const file of collectGovernanceFiles(root)) {
    const rel = path.relative(root, file).split(path.sep).join("/");
    const text = fs.readFileSync(file, "utf8");
    for (const m of text.matchAll(PLACEHOLDER_RE)) {
      const key = `${rel}|${m[0]}`;
      if (seen.has(key)) continue;
      seen.add(key);
      findings.push({
        level,
        code: "PLACEHOLDER_UNRESOLVED",
        path: rel,
        message: `unresolved template placeholder ${m[0]}`,
      });
    }
  }
}
