#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {
  repoRoot,
  CONSUMER_REQUIRED,
  FORBIDDEN_LEGACY_PATHS,
  DEFAULT_CHANGE_TYPES,
  CHANGE_DIR_RE,
  ARCHIVE_PREFIX_RE,
  ARCHIVE_VAULT_DIRS,
  KNOWLEDGE_CHANGELOG_HEADING,
  KNOWLEDGE_DIR,
  AC_ID_RE,
  GARDEN_CODES,
  SAFETY_FLOOR_EFFECTIVE_DATE,
} from "./lib/paths.mjs";
import { loadProjectConfig } from "./lib/schema.mjs";
import { validateLayer0 } from "./lib/layer0.mjs";
import { checkStandardsTreeCopy, checkThickAiRules } from "./lib/redlines.mjs";
import { findAgentsFindings } from "./lib/agents-md.mjs";
import {
  checkConsumerVersionDrift,
  checkDeadChangePaths,
  checkDeadDocLinks,
  checkUnresolvedPlaceholders,
} from "./lib/consistency.mjs";
import { checkSensitiveData } from "./lib/sensitive.mjs";
import { scanLegacy } from "./lib/legacy.mjs";
import { parseCommonArgs, exitOnCliErrors, usage } from "./lib/cli.mjs";
import { formatReport } from "./lib/report.mjs";

function walkFiles(root, out = []) {
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    const p = path.join(root, e.name);
    if (e.isDirectory()) walkFiles(p, out);
    else out.push(p);
  }
  return out;
}

/** Contract §4 — change-unit naming and artifact checks (warning level). */
function checkWorkflow(projectRoot, data, findings) {
  const types = Array.isArray(data?.workflow?.types) && data.workflow.types.length
    ? data.workflow.types
    : DEFAULT_CHANGE_TYPES;
  const workspace = path.join(projectRoot, ".harness", "workspace");
  const changesDir = path.join(workspace, "changes");
  const archiveDir = path.join(workspace, "archive");

  if (fs.existsSync(changesDir)) {
    for (const e of fs.readdirSync(changesDir, { withFileTypes: true })) {
      const rel = `.harness/workspace/changes/${e.name}`;
      if (!e.isDirectory() && e.name !== "README.md") {
        findings.push({ level: "warning", code: "CHANGES_STRAY_FILE", path: rel, message: "stray file at changes/ root; artifacts belong inside a change directory" });
        continue;
      }
      if (!e.isDirectory()) continue;
      checkChangeName(e.name, types, rel, findings);
      for (const artifact of ["proposal.md", "tasks.md"]) {
        if (!fs.existsSync(path.join(changesDir, e.name, artifact))) {
          findings.push({ level: "warning", code: "CHANGE_MISSING_ARTIFACT", path: `${rel}/${artifact}`, message: `in-progress change missing required artifact` });
        }
      }
    }
  }

  if (fs.existsSync(archiveDir)) {
    for (const e of fs.readdirSync(archiveDir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const rel = `.harness/workspace/archive/${e.name}`;
      if (ARCHIVE_VAULT_DIRS.has(e.name)) continue;
      if (!ARCHIVE_PREFIX_RE.test(e.name)) {
        findings.push({ level: "warning", code: "ARCHIVE_NAME_INVALID", path: rel, message: "archive directory missing {YYYYMMDD}- prefix" });
        continue;
      }
      checkChangeName(e.name.slice(9), types, rel, findings);
      if (!fs.existsSync(path.join(archiveDir, e.name, "verify.md"))) {
        findings.push({ level: "warning", code: "ARCHIVE_MISSING_VERIFY", path: `${rel}/verify.md`, message: "archived change missing verify.md" });
      }
    }
  }
}

function checkChangeName(name, types, rel, findings) {
  // Deterministic parse: try each known type as the prefix (slug may contain hyphens).
  for (const t of types) {
    if (new RegExp(`^${t}-[a-z0-9]+(?:-[a-z0-9]+)*-\\d{3}$`).test(name)) return;
  }
  const m = CHANGE_DIR_RE.exec(name);
  if (m) {
    findings.push({ level: "warning", code: "CHANGE_TYPE_UNKNOWN", path: rel, message: `type '${m[1]}' not in [${types.join(", ")}]` });
  } else {
    findings.push({ level: "warning", code: "CHANGE_NAME_INVALID", path: rel, message: `expected {type}-{slug}-{NNN}, got: ${name}` });
  }
}

function splitTableRow(row) {
  return row.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}

/** Return a problem description for the §5.2 changelog section, or null when valid. */
function findKnowledgeChangelogProblem(text) {
  const lines = text.split(/\r?\n/);
  const headingTitle = KNOWLEDGE_CHANGELOG_HEADING.replace(/^#+\s*/, "");
  const start = lines.findIndex((l) => new RegExp(`^##\\s+${headingTitle}\\s*$`).test(l.trim()));
  if (start < 0) return `missing standalone '${KNOWLEDGE_CHANGELOG_HEADING}' heading line`;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^#{1,2}\s+/.test(l));
  const section = end < 0 ? rest : rest.slice(0, end);
  const rows = section.map((l) => l.trim()).filter((l) => l.startsWith("|"));
  if (!rows.length) return `'${KNOWLEDGE_CHANGELOG_HEADING}' section missing table`;
  const header = splitTableRow(rows[0]);
  if (!header.includes("日期") || !header.includes("摘要") || !header.some((c) => c.startsWith("来源"))) {
    return `'${KNOWLEDGE_CHANGELOG_HEADING}' table header must contain 日期 / 来源 change-id / 摘要`;
  }
  const separator = rows[1] ? splitTableRow(rows[1]) : [];
  if (!separator.length || !separator.every((c) => /^:?-{3,}:?$/.test(c))) {
    return `'${KNOWLEDGE_CHANGELOG_HEADING}' table missing separator row`;
  }
  const dataRows = rows.slice(2).filter((r) => splitTableRow(r).some((c) => c.length > 0));
  if (!dataRows.length) return `'${KNOWLEDGE_CHANGELOG_HEADING}' table must contain at least one data row`;
  return null;
}

/** Contract §5.2 — knowledge changelog traceability (warning level). */
function checkKnowledgeChangelog(projectRoot, findings) {
  const kdir = path.join(projectRoot, KNOWLEDGE_DIR);
  if (!fs.existsSync(kdir)) return;
  for (const file of walkFiles(kdir)) {
    if (!file.endsWith(".md")) continue;
    const text = fs.readFileSync(file, "utf8");
    const problem = findKnowledgeChangelogProblem(text);
    if (problem) {
      findings.push({
        level: "warning",
        code: "KNOWLEDGE_NO_CHANGELOG",
        path: path.relative(projectRoot, file).split(path.sep).join("/"),
        message: `${problem} (contract §5.2)`,
      });
    }
  }
}

function extractAcIds(text) {
  return new Set(text.match(/AC-\d+/g) ?? []);
}

/** Return the body of `## <title>` until the next `## ` heading, or null when absent. */
function extractSection(text, title) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((l) => new RegExp(`^##\\s+${title}\\s*$`).test(l));
  if (start < 0) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^##\s+/.test(l));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n").trim();
}

/** Contract §4.4 — AC evidence coverage + conclusion guard (warning level).
 *  In-progress proposals must adopt AC IDs; archived legacy changes without AC are grandfathered. */
function checkVerifyAcCoverage(projectRoot, findings) {
  for (const { dir, rel, archived } of collectChangeDirs(projectRoot)) {
    const proposalPath = path.join(dir, "proposal.md");
    const verifyPath = path.join(dir, "verify.md");
    if (!fs.existsSync(proposalPath)) continue;
    const proposal = fs.readFileSync(proposalPath, "utf8");
    const expected = extractAcIds(proposal);
    if (!expected.size) {
      if (!archived) {
        findings.push({
          level: "warning",
          code: "PROPOSAL_AC_MISSING",
          path: `${rel}/proposal.md`,
          message: "in-progress proposal must use AC-<n> acceptance IDs (contract §4.4; see templates/change/proposal.md)",
        });
      }
      continue;
    }
    if (!fs.existsSync(verifyPath)) continue;
    const verify = fs.readFileSync(verifyPath, "utf8");
    const cited = extractAcIds(verify);
    const missing = [...expected]
      .filter((id) => !cited.has(id))
      .sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)));
    if (missing.length) {
      findings.push({
        level: "warning",
        code: "VERIFY_AC_UNCOVERED",
        path: `${rel}/verify.md`,
        message: `verify.md missing AC evidence for: ${missing.join(", ")} (contract §4.4)`,
      });
    }
    const conclusion = extractSection(verify, "结论");
    if (conclusion !== null && /待验证|待补充|不通过|未通过/.test(conclusion)) {
      findings.push({
        level: "warning",
        code: "VERIFY_CONCLUSION_NOT_PASS",
        path: `${rel}/verify.md`,
        message: "verify conclusion is not passing (待验证/待补充/不通过); record real evidence before archive (contract §4.4)",
      });
    }
  }
}

/** Contract §4.4 — verify evidence/tasks bottom line; archive checks apply only to prefix dates >= 20261226. */
function checkVerifyEvidence(projectRoot, findings) {
  for (const { dir, rel, archived } of collectChangeDirs(projectRoot)) {
    const name = path.basename(dir);
    const datePrefix = archived && ARCHIVE_PREFIX_RE.test(name) ? name.slice(0, 8) : null;
    const newPolicy = !archived || (datePrefix !== null && datePrefix >= SAFETY_FLOOR_EFFECTIVE_DATE);
    if (!newPolicy) continue;

    const proposalPath = path.join(dir, "proposal.md");
    const verifyPath = path.join(dir, "verify.md");
    if (fs.existsSync(verifyPath)) {
      const verify = fs.readFileSync(verifyPath, "utf8");
      const conclusion = extractSection(verify, "结论");
      if (conclusion === null || conclusion.trim() === "") {
        findings.push({
          level: "warning",
          code: "VERIFY_CONCLUSION_MISSING",
          path: `${rel}/verify.md`,
          message: "verify.md missing non-empty '## 结论' section (contract §4.4)",
        });
      }
      const expected = fs.existsSync(proposalPath) ? extractAcIds(fs.readFileSync(proposalPath, "utf8")) : new Set();
      if (expected.size) {
        const section = extractSection(verify, "人工核查");
        const rows = new Map();
        if (section !== null) {
          for (const rawLine of section.split(/\r?\n/)) {
            const line = rawLine.trim();
            if (!line.startsWith("|")) continue;
            const cells = splitTableRow(line);
            if (!cells.length || cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
            const id = cells[0].replace(/[`*]/g, "").trim();
            if (!/^AC-\d+$/.test(id)) continue;
            rows.set(id, cells);
          }
        }
        const missingRows = [];
        for (const id of [...expected].sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)))) {
          const cells = rows.get(id);
          if (!cells) {
            missingRows.push(id);
            continue;
          }
          const conclusionCell = (cells[1] ?? "").trim();
          const evidenceCell = (cells[2] ?? "").trim();
          if (!conclusionCell || !evidenceCell) {
            findings.push({
              level: "warning",
              code: "VERIFY_EVIDENCE_MISSING",
              path: `${rel}/verify.md`,
              message: `verify.md row ${id} missing non-empty conclusion or evidence (contract §4.4)`,
            });
          }
        }
        if (missingRows.length) {
          findings.push({
            level: "warning",
            code: "VERIFY_EVIDENCE_MISSING",
            path: `${rel}/verify.md`,
            message: `verify.md missing structured evidence row for: ${missingRows.join(", ")} (contract §4.4)`,
          });
        }
      }
    }

    if (archived) {
      const tasksPath = path.join(dir, "tasks.md");
      if (fs.existsSync(tasksPath)) {
        const count = fs
          .readFileSync(tasksPath, "utf8")
          .split(/\r?\n/)
          .filter((l) => /^\s*[-*]\s*\[ \]\s+\S/.test(l)).length;
        if (count > 0) {
          findings.push({
            level: "warning",
            code: "ARCHIVE_TASKS_UNCHECKED",
            path: `${rel}/tasks.md`,
            message: `archived tasks.md has ${count} unchecked task(s) (contract §4.4)`,
          });
        }
      }
    }
  }
}

/** Iterate change directories under workspace/changes and workspace/archive. */
function collectChangeDirs(projectRoot) {
  const out = [];
  const workspace = path.join(projectRoot, ".harness", "workspace");
  for (const [sub, archived] of [["changes", false], ["archive", true]]) {
    const dir = path.join(workspace, sub);
    if (!fs.existsSync(dir)) continue;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (archived && ARCHIVE_VAULT_DIRS.has(e.name)) continue;
      out.push({ dir: path.join(dir, e.name), rel: `.harness/workspace/${sub}/${e.name}`, archived });
    }
  }
  return out;
}

/** Contract §12 — garden巡检: info-level gaps; never affects ok/exit code. */
function gardenReport(projectRoot) {
  const findings = [];
  for (const { dir, rel, archived } of collectChangeDirs(projectRoot)) {
    const proposalPath = path.join(dir, "proposal.md");
    const verifyPath = path.join(dir, "verify.md");
    let acAdopted = false;
    if (fs.existsSync(proposalPath)) {
      acAdopted = AC_ID_RE.test(fs.readFileSync(proposalPath, "utf8"));
      if (!acAdopted) {
        findings.push({
          level: "info",
          code: GARDEN_CODES.acNotAdopted,
          path: rel,
          message: "proposal without AC-<n> acceptance IDs (contract §4.4)",
        });
      }
    }
    if (acAdopted && fs.existsSync(verifyPath) && !AC_ID_RE.test(fs.readFileSync(verifyPath, "utf8"))) {
      findings.push({
        level: "info",
        code: GARDEN_CODES.verifyAcGap,
        path: `${rel}/verify.md`,
        message: "verify.md does not cite any AC ID",
      });
    }
    if (archived && !fs.existsSync(path.join(dir, "retro.md"))) {
      findings.push({
        level: "info",
        code: GARDEN_CODES.retroMissing,
        path: rel,
        message: "archived change without retro.md (contract §4.2)",
      });
    } else if (archived) {
      const retro = fs.readFileSync(path.join(dir, "retro.md"), "utf8");
      if (!/^##\s+AI 协作复盘/m.test(retro)) {
        findings.push({
          level: "info",
          code: GARDEN_CODES.retroAiReviewMissing,
          path: `${rel}/retro.md`,
          message: "retro.md without '## AI 协作复盘' section (contract §4.2)",
        });
      }
    }
  }
  const counts = {};
  for (const f of findings) counts[f.code] = (counts[f.code] ?? 0) + 1;
  return { findings, counts };
}

function validateConsumer(projectRoot, standardsRoot, strict) {
  if (!fs.existsSync(projectRoot) || !fs.statSync(projectRoot).isDirectory()) {
    return {
      ok: false,
      missing: [],
      configErrors: [],
      findings: [
        {
          level: "error",
          code: "PROJECT_NOT_FOUND",
          path: projectRoot,
          message: "project directory not found (contract §12)",
        },
      ],
      errorCount: 1,
      warningCount: 0,
      projectId: undefined,
      vcs: undefined,
      legacy: [],
    };
  }
  const findings = [];
  const missing = [];
  for (const rel of [...CONSUMER_REQUIRED, "AGENTS.md"]) {
    if (!fs.existsSync(path.join(projectRoot, rel))) {
      missing.push(rel);
      findings.push({ level: "error", code: "MISSING_REQUIRED", path: rel, message: "required path missing (contract §3.1)" });
    }
  }
  for (const rel of FORBIDDEN_LEGACY_PATHS) {
    if (fs.existsSync(path.join(projectRoot, rel))) {
      findings.push({ level: "error", code: "FORBIDDEN_PATH", path: rel, message: "forbidden legacy path (contract §3.3)" });
    }
  }

  const { errors, data } = loadProjectConfig(projectRoot, standardsRoot);
  const configErrors = [...errors];
  if (errors.length) {
    for (const e of errors) findings.push({ level: "error", code: "SCHEMA", path: ".harness/project.yaml", message: e });
    if (data?.schemaVersion === "2.0.0") {
      findings.push({
        level: "error",
        code: "SCHEMA_VERSION_V2",
        path: ".harness/project.yaml",
        message: "schemaVersion 2.0.0 → bump to 3.0.0 per contract/migration-guide.md",
      });
    }
  }

  checkStandardsTreeCopy(projectRoot, findings);
  checkThickAiRules(projectRoot, findings);
  for (const f of findAgentsFindings(projectRoot)) findings.push(f);
  checkWorkflow(projectRoot, data, findings);
  checkVerifyAcCoverage(projectRoot, findings);
  checkVerifyEvidence(projectRoot, findings);
  checkKnowledgeChangelog(projectRoot, findings);
  checkConsumerVersionDrift(projectRoot, data, standardsRoot, findings);
  checkDeadChangePaths(projectRoot, findings);
  checkDeadDocLinks(projectRoot, findings);
  checkUnresolvedPlaceholders(projectRoot, findings);
  checkSensitiveData(projectRoot, findings);

  const legacy = scanLegacy(projectRoot);
  const legacyLevels = {
    LEGACY_V1_BLUEPRINT: "error",
    LEGACY_V1_HARNESS_YAML: "warning",
    LEGACY_V2_JSON: "warning",
  };
  const legacyPaths = {
    LEGACY_V1_BLUEPRINT: ".harness/project.yaml",
    LEGACY_V1_HARNESS_YAML: ".harness/harness.yaml",
    LEGACY_V2_JSON: ".harness/project.json",
  };
  for (const code of legacy) {
    findings.push({
      level: legacyLevels[code] ?? "warning",
      code,
      path: legacyPaths[code] ?? "",
      message: "legacy residue detected (adoption-contract §3)",
    });
  }

  const errorCount = findings.filter((f) => f.level === "error").length;
  const warningCount = findings.filter((f) => f.level === "warning").length;
  const ok = errorCount === 0 && (!strict || warningCount === 0);
  return {
    ok,
    missing,
    configErrors,
    findings,
    errorCount,
    warningCount,
    projectId: data?.projectId,
    vcs: data?.vcs,
    legacy,
  };
}

function main() {
  const { opts, errors } = parseCommonArgs(process.argv, "validate");
  if (opts.help) {
    console.log(usage("validate"));
    return;
  }
  if (exitOnCliErrors("validate", errors)) return;
  const root = repoRoot();
  const isProject = process.argv.includes("--project");
  const report = isProject
    ? { tool: "validate", target: opts.project, strict: opts.strict, ...validateConsumer(opts.project, root, opts.strict) }
    : { tool: "validate", target: "layer0", strict: opts.strict, ...validateLayer0(root) };
  if (opts.garden) {
    // Info-level only: garden findings never change ok/exit code (contract §12).
    report.garden = gardenReport(isProject ? opts.project : root);
  }
  console.log(formatReport(report, opts.report));
  if (!report.ok) process.exit(1);
}

main();
