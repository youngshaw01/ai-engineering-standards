import fs from "node:fs";
import path from "node:path";
import { AGENTS_MAX_LINES, AGENTS_REQUIRED_SECTIONS, AGENTS_SCAN_SKIP_DIRS } from "./paths.mjs";
import { deadRelativeLinks } from "./markdown-links.mjs";

function relPath(root, p) {
  return path.relative(root, p).split(path.sep).join("/") || ".";
}

/** Inspect a `## <name>` section (heading may have a suffix like `（命令）`); body must be non-empty. */
function inspectSection(text, name) {
  const lines = text.split(/\r?\n/);
  const re = new RegExp(`^##\\s+${name}(?:\\s|$|[（(：:])`, "i");
  const idx = lines.findIndex((l) => re.test(l.trim()));
  if (idx < 0) return { present: false, empty: true };
  const body = [];
  for (let i = idx + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i].trim())) break;
    body.push(lines[i]);
  }
  return { present: true, empty: body.join("\n").trim() === "" };
}

function collectAgentsFiles(projectRoot, rootOnly) {
  const rootFile = path.join(projectRoot, "AGENTS.md");
  const out = [];
  const rootExists = fs.existsSync(rootFile) && fs.statSync(rootFile).isFile();
  if (rootExists) out.push(rootFile);
  if (!rootOnly && fs.existsSync(projectRoot) && fs.statSync(projectRoot).isDirectory()) {
    const walk = (dir) => {
      let entries;
      try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const e of entries) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) {
          if (AGENTS_SCAN_SKIP_DIRS.has(e.name.toLowerCase())) continue;
          walk(p);
        } else if (e.isFile() && e.name === "AGENTS.md" && p !== rootFile) {
          out.push(p);
        }
      }
    };
    walk(projectRoot);
  }
  out.sort((a, b) => {
    const ra = relPath(projectRoot, a);
    const rb = relPath(projectRoot, b);
    if (ra === "AGENTS.md") return -1;
    if (rb === "AGENTS.md") return 1;
    return ra.localeCompare(rb);
  });
  return out;
}

/** Contract §8 — AGENTS.md checks (warning level). Root: sections/validate command/length/links; nested: length/links. */
export function findAgentsFindings(projectRoot, { rootOnly = false } = {}) {
  const findings = [];
  for (const file of collectAgentsFiles(projectRoot, rootOnly)) {
    const rel = relPath(projectRoot, file);
    const text = fs.readFileSync(file, "utf8");
    const lines = text.split(/\r?\n/);
    if (lines.length && lines[lines.length - 1] === "") lines.pop();
    if (lines.length > AGENTS_MAX_LINES) {
      findings.push({
        level: "warning",
        code: "AGENTS_TOO_LONG",
        path: rel,
        message: `AGENTS.md has ${lines.length} lines > ${AGENTS_MAX_LINES} (contract §8)`,
      });
    }
    for (const link of deadRelativeLinks(file, text)) {
      findings.push({
        level: "warning",
        code: "AGENTS_LINK_DEAD",
        path: rel,
        message: `dead relative markdown link (line ${link.line}): ${link.raw} (contract §8)`,
      });
    }
    if (rel === "AGENTS.md") {
      for (const section of AGENTS_REQUIRED_SECTIONS) {
        const state = inspectSection(text, section);
        if (!state.present) {
          findings.push({
            level: "warning",
            code: "AGENTS_MISSING_SECTION",
            path: rel,
            message: `missing required section '## ${section}' (contract §8)`,
          });
        } else if (state.empty) {
          findings.push({
            level: "warning",
            code: "AGENTS_MISSING_SECTION",
            path: rel,
            message: `required section '## ${section}' is empty (contract §8)`,
          });
        }
      }
      if (!/validate\.mjs\s+--project\b/.test(text)) {
        findings.push({
          level: "warning",
          code: "AGENTS_VALIDATE_CMD_MISSING",
          path: rel,
          message: "missing project validation command containing 'validate.mjs --project .' (contract §8)",
        });
      }
    }
  }
  return findings;
}
