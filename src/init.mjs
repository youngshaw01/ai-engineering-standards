#!/usr/bin/env node
import { parseCommonArgs, exitOnCliErrors, usage, exitOnApplyError } from "./lib/cli.mjs";
import { applyTemplates } from "./lib/template.mjs";

function main() {
  const { opts, errors } = parseCommonArgs(process.argv, "init");
  if (opts.help) {
    console.log(usage("init"));
    return;
  }
  if (exitOnCliErrors("init", errors)) return;
  const out = applyTemplates(opts);
  if (exitOnApplyError("init", out)) return;
  console.log(JSON.stringify({ tool: "init", project: opts.project, dryRun: opts.dryRun, vcs: out.vcs, ...out }, null, 2));
  const conflicts = out.results?.filter((r) => r.reason === "CONFLICT_EXISTS") ?? [];
  if (conflicts.length && !opts.force) process.exit(2);
}

main();
