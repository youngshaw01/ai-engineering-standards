import fs from "node:fs";
import path from "node:path";

const LINK_RE = /\[[^\]]*\]\(\s*(?:<([^>]+)>|([^)\s]+))(?:\s+"[^"]*")?\s*\)/g;
const SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;

/** Extract relative markdown link targets outside fenced code blocks. */
export function findRelativeMarkdownLinks(text) {
  const out = [];
  const lines = text.split(/\r?\n/);
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const m = line.match(/^\s*(`{3,}|~{3,})/);
    if (m) {
      const marker = m[1][0];
      if (!fence) fence = marker;
      else if (fence === marker) fence = null;
      continue;
    }
    if (fence) continue;
    for (const lm of line.matchAll(LINK_RE)) {
      const raw = (lm[1] ?? lm[2] ?? "").trim();
      if (!raw) continue;
      if (raw.startsWith("#") || SCHEME_RE.test(raw) || raw.startsWith("/") || raw.startsWith("\\")) continue;
      if (raw.includes("{{") || raw.includes("}}") || raw.includes("<") || raw.includes(">")) continue;
      const target = raw.split("#")[0].split("?")[0];
      if (!target) continue;
      out.push({ line: i + 1, raw, target });
    }
  }
  return out;
}

/** Return links whose relative target file/dir does not exist from filePath. */
export function deadRelativeLinks(filePath, text) {
  const dead = [];
  for (const link of findRelativeMarkdownLinks(text)) {
    let target = link.target;
    try {
      target = decodeURIComponent(target);
    } catch {
      // keep raw target when it is not a valid percent-encoding
    }
    const full = path.resolve(path.dirname(filePath), target);
    if (!fs.existsSync(full)) dead.push(link);
  }
  return dead;
}
