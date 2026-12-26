import path from "node:path";

const VALUE_FLAGS = new Set(["--project", "--project-id", "--display-name", "--vcs", "--report"]);

const TOOL_FLAGS = {
  init: new Set([
    "--project",
    "--project-id",
    "--display-name",
    "--vcs",
    "--dry-run",
    "--force",
    "-h",
    "--help",
  ]),
  adopt: new Set([
    "--project",
    "--project-id",
    "--display-name",
    "--vcs",
    "--dry-run",
    "--force",
    "--acknowledge-legacy",
    "-h",
    "--help",
  ]),
  validate: new Set(["--project", "--strict", "--report", "--garden", "-h", "--help"]),
};

const USAGE = {
  init: [
    "Usage: node src/init.mjs --project <dir> [options]",
    "",
    "Options:",
    "  --project <dir>        Target project root (default: current directory)",
    "  --project-id <id>      Project ID matching ^[a-z0-9][a-z0-9-]{0,62}$ (default: my-project)",
    "  --display-name <name>  Single-line display name (default: My Project)",
    "  --vcs <git|svn>        Override VCS detection",
    "  --dry-run              Preview without writing files",
    "  --force                Overwrite existing template files (requires explicit user confirmation)",
    "  -h, --help             Show this help and exit",
    "",
    "Exit codes: 0 success/help; 1 invalid args; 2 conflicts exist (without --force); 4 ambiguous vcs (use --vcs).",
  ].join("\n"),
  adopt: [
    "Usage: node src/adopt.mjs --project <dir> [options]",
    "",
    "Options:",
    "  --project <dir>        Target project root (default: current directory)",
    "  --project-id <id>      Project ID matching ^[a-z0-9][a-z0-9-]{0,62}$ (default: my-project)",
    "  --display-name <name>  Single-line display name (default: My Project)",
    "  --vcs <git|svn>        Override VCS detection",
    "  --dry-run              Preview without writing files",
    "  --force                Overwrite existing template files (requires explicit user confirmation)",
    "  --acknowledge-legacy   Continue despite v1 legacy residue",
    "  -h, --help             Show this help and exit",
    "",
    "Exit codes: 0 success/help; 1 invalid args; 2 conflicts exist (without --force); 3 legacy residue (use --acknowledge-legacy); 4 ambiguous vcs (use --vcs).",
  ].join("\n"),
  validate: [
    "Usage: node src/validate.mjs [--project <dir>] [options]",
    "",
    "Options:",
    "  --project <dir>        Consumer project root (omit to validate Layer 0 self-check)",
    "  --strict               Treat warnings as failures",
    "  --report <json|text>   Output format (default: json)",
    "  --garden               Add info-level garden report (does not affect exit code)",
    "  -h, --help             Show this help and exit",
    "",
    "Exit codes: 0 pass; 1 invalid args or validation failure.",
  ].join("\n"),
};

export function usage(tool) {
  return USAGE[tool] ?? "";
}

export function parseCommonArgs(argv, tool) {
  const allowed = TOOL_FLAGS[tool] ?? new Set();
  const opts = {
    project: process.cwd(),
    dryRun: false,
    force: false,
    projectId: "my-project",
    displayName: "My Project",
    vcs: null,
    acknowledgeLegacy: false,
    strict: false,
    garden: false,
    report: "json",
    help: false,
  };
  const errors = [];

  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") {
      opts.help = true;
      continue;
    }
    if (!a.startsWith("--")) {
      errors.push(`unexpected argument: ${a}`);
      continue;
    }
    if (!allowed.has(a)) {
      errors.push(`unknown option: ${a}`);
      continue;
    }
    if (VALUE_FLAGS.has(a)) {
      const v = argv[i + 1];
      if (!v || v.startsWith("--")) {
        errors.push(`${a} requires a value`);
        continue;
      }
      i++;
      if (a === "--project") opts.project = path.resolve(v);
      else if (a === "--project-id") opts.projectId = v;
      else if (a === "--display-name") opts.displayName = v;
      else if (a === "--report") {
        if (!["text", "json"].includes(v)) errors.push(`--report must be text or json, got: ${v}`);
        else opts.report = v;
      }
      else if (a === "--vcs") {
        if (!["git", "svn"].includes(v)) errors.push(`--vcs must be git or svn, got: ${v}`);
        else opts.vcs = v;
      }
      continue;
    }
    if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--force") opts.force = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "--garden") opts.garden = true;
    else if (a === "--acknowledge-legacy") opts.acknowledgeLegacy = true;
  }

  return { opts, errors };
}

export function exitOnCliErrors(tool, errors) {
  if (!errors.length) return false;
  console.log(JSON.stringify({ tool, error: "INVALID_ARGS", details: errors }, null, 2));
  process.exit(1);
  return true;
}

export function exitOnApplyError(tool, out) {
  if (!out?.error) return false;
  if (out.error === "AMBIGUOUS_VCS") {
    console.log(JSON.stringify({ tool, error: "AMBIGUOUS_VCS", hint: "use --vcs git|svn" }, null, 2));
    process.exit(4);
  }
  console.log(JSON.stringify({ tool, error: out.error, details: out.details ?? [] }, null, 2));
  process.exit(1);
  return true;
}
