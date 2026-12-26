import fs from "node:fs";
import path from "node:path";
import { repoRoot, TEMPLATE_FILES, detectVcs } from "./paths.mjs";
import { scanLegacy } from "./legacy.mjs";
import { inspectThickAiRules } from "./redlines.mjs";
import { findAgentsFindings } from "./agents-md.mjs";

export function readVersion() {
  return fs.readFileSync(path.join(repoRoot(), "VERSION"), "utf8").trim();
}

export function substitute(content, vars) {
  return content.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? `{{${k}}}`);
}

const PROJECT_ID_RE = /^[a-z0-9][a-z0-9-]{0,62}$/;

export function validateTemplateOpts(opts) {
  const errors = [];
  if (typeof opts.projectId !== "string" || !PROJECT_ID_RE.test(opts.projectId)) {
    errors.push(`--project-id must match ${PROJECT_ID_RE.source}`);
  }
  if (typeof opts.displayName !== "string" || opts.displayName.trim() === "") {
    errors.push("--display-name must not be empty");
  } else if (/[\r\n]/.test(opts.displayName)) {
    errors.push("--display-name must be a single line");
  }
  return errors;
}

function yamlDoubleQuoted(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function standardsLocation(projectRoot) {
  const env = process.env.AI_ENGINEERING_STANDARDS_HOME?.trim();
  if (env) return env.replace(/\\/g, "/");
  const abs = repoRoot();
  const rel = path.relative(path.resolve(projectRoot), abs);
  const value = rel === "" ? "." : path.isAbsolute(rel) ? abs : rel;
  return value.split(path.sep).join("/");
}

function buildPreflight(projectRoot) {
  const hits = inspectThickAiRules(projectRoot);
  const agentsMd = findAgentsFindings(projectRoot).map((f) => ({
    path: f.path,
    code: f.code,
    message: f.message,
  }));
  if (!hits.length) return { thickAiRules: [], agentsMd };
  const pointerTemplate = fs
    .readFileSync(path.join(repoRoot(), "templates", "adapters", "thin-ai-rules.md"), "utf8")
    .trim();
  return {
    thickAiRules: hits.map((hit) => ({
      path: hit.path,
      lines: hit.lines,
      reasons: hit.reasons,
      wouldFail: "REDLINE_THICK_AI_RULES",
      remediation:
        "Rewrite as a thin pointer (<=60 lines) to AGENTS.md / standards library; validate fails on thick adapters (contract §6 red line 2). adopt does not overwrite this file.",
      pointerTemplate,
    })),
    agentsMd,
  };
}

function canonicalProjectRoot(projectRoot) {
  let dir = path.resolve(projectRoot);
  const suffix = [];
  while (!fs.existsSync(dir)) {
    const parent = path.dirname(dir);
    if (parent === dir) break;
    suffix.unshift(path.basename(dir));
    dir = parent;
  }
  const real = fs.existsSync(dir) ? fs.realpathSync(dir) : dir;
  return path.join(real, ...suffix);
}

function isInsideRoot(root, candidate) {
  const rel = path.relative(root, candidate);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

export function inspectUnsafeTemplateTargets(projectRoot) {
  const root = canonicalProjectRoot(projectRoot);
  const details = [];
  for (const rel of TEMPLATE_FILES) {
    const parts = rel.split("/");
    let current = path.resolve(projectRoot);
    for (let i = 0; i < parts.length; i++) {
      current = path.join(current, parts[i]);
      const shown = parts.slice(0, i + 1).join("/");
      let st;
      try {
        st = fs.lstatSync(current);
      } catch {
        break; // remaining components do not exist yet
      }
      if (st.isSymbolicLink()) {
        details.push(`symlink/junction not allowed in template target path: ${shown}`);
        break;
      }
      let real;
      try {
        real = fs.realpathSync(current);
      } catch {
        details.push(`cannot resolve template target path: ${shown}`);
        break;
      }
      if (!isInsideRoot(root, real)) {
        details.push(`template target escapes project root: ${shown}`);
        break;
      }
    }
  }
  return details;
}

export function applyTemplates(opts) {
  const argErrors = validateTemplateOpts(opts);
  if (argErrors.length) return { error: "INVALID_ARGS", details: argErrors, results: [], legacy: [] };

  const vcsInfo = opts.vcs ? { vcs: opts.vcs } : detectVcs(opts.project);
  if (vcsInfo.error) return { error: vcsInfo.error, results: [], legacy: [] };

  const unsafe = inspectUnsafeTemplateTargets(opts.project);
  if (unsafe.length) return { error: "UNSAFE_PATH", details: unsafe, results: [], legacy: [] };

  const today = new Date().toISOString().slice(0, 10);
  const vars = {
    PROJECT_ID: opts.projectId,
    PROJECT_DISPLAY_NAME: yamlDoubleQuoted(opts.displayName),
    STANDARDS_VERSION: readVersion(),
    STANDARDS_LOCATION: yamlDoubleQuoted(standardsLocation(opts.project)),
    VCS: vcsInfo.vcs,
    ADOPTED_AT: today,
  };

  const results = TEMPLATE_FILES.map((rel) => {
    const src = path.join(repoRoot(), "templates", "minimal", rel);
    const dest = path.join(opts.project, rel);
    if (!fs.existsSync(src)) throw new Error(`template missing: ${rel}`);
    if (fs.existsSync(dest) && !opts.force) {
      return { rel, action: "skip", reason: "CONFLICT_EXISTS" };
    }
    const text = substitute(fs.readFileSync(src, "utf8"), vars);
    if (opts.dryRun) return { rel, action: "would-write" };
    const existed = fs.existsSync(dest);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, text, "utf8");
    return { rel, action: existed && opts.force ? "overwrite" : "create" };
  });

  const legacy = scanLegacy(opts.project);
  return {
    results,
    legacy,
    vcs: vcsInfo.vcs,
    summary: summarizeResults(results),
    preflight: buildPreflight(opts.project),
  };
}

export function summarizeResults(results) {
  const skip = [];
  const wouldWrite = [];
  const create = [];
  const overwrite = [];
  for (const r of results) {
    if (r.reason === "CONFLICT_EXISTS") skip.push(r.rel);
    else if (r.action === "would-write") wouldWrite.push(r.rel);
    else if (r.action === "create") create.push(r.rel);
    else if (r.action === "overwrite") overwrite.push(r.rel);
  }
  return { skip, wouldWrite, create, overwrite };
}
