/**
 * Translation check for the two content files.
 *
 * The site keeps its copy in src/data/Content.js (English) and
 * src/data/Content.ar.js (Arabic) rather than JSON, so the generic i18n
 * checker cannot read it. This does the same job for this structure:
 *
 *   1. MISSING: every text path in English exists in Arabic, and the reverse.
 *   2. UNTRANSLATED: an Arabic value identical to the English one, when the
 *      English one is real copy (has Latin letters) and the path is not on
 *      the list of values that are meant to stay the same in both languages.
 *
 * Run: npm run i18n:check   (CI runs it on every push)
 */
import { content as en } from "../src/data/Content.js";
import { content as ar } from "../src/data/Content.ar.js";

// Paths that are identifiers, links or a logotype, not copy.
const SAME_IN_BOTH = [
  /^assets\./,
  /^brand\.name$/,
  /\.href$/,
  /\.id$/,
  /\.number$/,
  /^contact\.(whatsapp|whatsappDisplay|whatsappUrl|instagram|instagramHandle|email)$/,
  /^hero\.secondaryHref$/,
];

function leaves(value, path = "", out = new Map()) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => leaves(item, `${path}[${index}]`, out));
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      leaves(child, path ? `${path}.${key}` : key, out);
    }
  } else if (typeof value === "string") {
    out.set(path.replace(/\[(\d+)\]/g, ".$1"), value);
  }
  return out;
}

const enLeaves = leaves(en);
const arLeaves = leaves(ar);
const problems = [];

for (const [path, value] of enLeaves) {
  if (!arLeaves.has(path)) problems.push(`missing in Arabic:  ${path}`);
  else if (
    arLeaves.get(path) === value &&
    /[A-Za-z]/.test(value) &&
    !SAME_IN_BOTH.some((rule) => rule.test(path))
  ) {
    problems.push(`not translated:     ${path}  ("${value.slice(0, 60)}")`);
  }
}
for (const path of arLeaves.keys()) {
  if (!enLeaves.has(path)) problems.push(`missing in English: ${path}`);
}

if (problems.length) {
  console.error(`Translation check failed (${problems.length}):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Translation check passed: ${enLeaves.size} English and ${arLeaves.size} Arabic text values match.`);
