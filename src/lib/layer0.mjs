import fs from "node:fs";
import path from "node:path";
import {
  LAYER0_LAYOUT,
  LAYER0_TOP_LEVEL_DIRS,
  LAYER0_REQUIRED_SKILLS,
  LAYER0_SELF_HOSTING_DIR,
  LAYER0_SELF_HOSTING_MARKER,
} from "./paths.mjs";
import { checkStandardsTreeCopy, checkThickAiRules } from "./redlines.mjs";
import {
  checkLayer0VersionConsistency,
  checkDeadChangePaths,
  checkUnresolvedPlaceholders,
} from "./consistency.mjs";
import { checkSensitiveData } from "./sensitive.mjs";

/** Layer 0 self-check (contract §2 / §12): layout, registered dirs, skill structure, self-hosting exception, reused red lines 1/2. */
export function validateLayer0(root) {
  const findings = [];
  const missing = [];
  for (const rel of LAYER0_LAYOUT) {
    if (!fs.existsSync(path.join(root, rel))) {
      missing.push(rel);
      findings.push({ level: "error", code: "MISSING_LAYER0", path: rel, message: "Layer 0 required path missing" });
    }
  }
  const allowed = new Set(LAYER0_TOP_LEVEL_DIRS);
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith(".")) continue;
    if (!allowed.has(e.name)) {
      findings.push({
        level: "error",
        code: "UNREGISTERED_LAYER0_DIR",
        path: e.name,
        message: "unregistered Layer 0 top-level directory (register in contract §2 before adding)",
      });
    }
  }

  // Contract §2.3 — `.harness/` is allowed on Layer 0 only as self-hosting consumer metadata with project.yaml.
  let selfHosting = false;
  const selfHostingPath = path.join(root, LAYER0_SELF_HOSTING_DIR);
  if (fs.existsSync(selfHostingPath)) {
    const isDir = fs.statSync(selfHostingPath).isDirectory();
    if (isDir && fs.existsSync(path.join(root, LAYER0_SELF_HOSTING_MARKER))) {
      selfHosting = true;
    } else {
      findings.push({
        level: "error",
        code: "LAYER0_SELF_HOSTING_INVALID",
        path: LAYER0_SELF_HOSTING_DIR,
        message: "Layer 0 .harness/ is only allowed as self-hosting consumer metadata with .harness/project.yaml (contract §2.3)",
      });
    }
  }

  const skillsDir = path.join(root, ".trae", "skills");
  if (fs.existsSync(skillsDir)) {
    for (const e of fs.readdirSync(skillsDir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (!fs.existsSync(path.join(skillsDir, e.name, "SKILL.md"))) {
        findings.push({
          level: "error",
          code: "LAYER0_SKILL_INVALID",
          path: `.trae/skills/${e.name}/SKILL.md`,
          message: "skill package missing SKILL.md (contract §2.1)",
        });
      }
    }
  }
  for (const name of LAYER0_REQUIRED_SKILLS) {
    if (!fs.existsSync(path.join(skillsDir, name, "SKILL.md"))) {
      findings.push({
        level: "error",
        code: "MISSING_LAYER0_SKILL",
        path: `.trae/skills/${name}/SKILL.md`,
        message: "registered Layer 0 skill package missing (contract §2.1)",
      });
    }
  }

  checkStandardsTreeCopy(root, findings);
  checkThickAiRules(root, findings);
  checkLayer0VersionConsistency(root, findings);
  checkDeadChangePaths(root, findings, "error");
  checkUnresolvedPlaceholders(root, findings, "error");
  checkSensitiveData(root, findings, { level: "error", includeLayer0Extras: true });

  return { ok: findings.length === 0, missing, selfHosting, findings };
}
