import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "./translations-i18n.mjs";
import { renderReadme, renderLlmsTxt } from "./generate-readmes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const ALLOWED_CATEGORIES = new Set([
  "consumer-apps",
  "smart-courts-hardware",
  "shuttlecock-tracking-cv",
  "pose-coaching-simulators",
  "datasets-benchmarks",
  "papers",
  "analytics-ecosystem",
]);

const ALLOWED_TYPES = new Set([
  "mobile-app",
  "desktop-tool",
  "web-platform",
  "smart-court",
  "shuttle-launcher",
  "sensor-hardware",
  "cv-model",
  "cv-pipeline",
  "simulator",
  "dataset",
  "benchmark",
  "paper",
  "open-companion",
]);

const ALLOWED_PRICING = new Set(["open-source", "free", "freemium", "commercial", "hardware"]);
const CURRENCY_RE = /[$¥€₩]/;

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function validateRegistry() {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "resources.json"), "utf8"));
  assert(/^\d+\.\d+\.\d+$/.test(data.version || ""), "Invalid registry version");
  assert(/^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt || ""), "Invalid updatedAt date");
  assert(Array.isArray(data.categories) && data.categories.length === 7, "Expected 7 categories");
  assert(Array.isArray(data.resources) && data.resources.length >= 40, "Expected at least 40 verified resources");

  const catIds = new Set();
  for (const cat of data.categories) {
    assert(ALLOWED_CATEGORIES.has(cat.id), `Invalid category id: ${cat.id}`);
    assert(!catIds.has(cat.id), `Duplicate category id: ${cat.id}`);
    catIds.add(cat.id);
  }

  const seenIds = new Set();
  const seenUrls = new Set();
  for (const item of data.resources) {
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id || ""), `Invalid resource id: ${item.id}`);
    assert(!seenIds.has(item.id), `Duplicate resource id: ${item.id}`);
    seenIds.add(item.id);

    assert(typeof item.name === "string" && item.name.length >= 2, `Invalid name for ${item.id}`);
    assert(ALLOWED_CATEGORIES.has(item.category), `Invalid category for ${item.id}: ${item.category}`);
    assert(typeof item.url === "string" && item.url.startsWith("https://"), `URL must be https:// for ${item.id}`);
    assert(!seenUrls.has(item.url), `Duplicate URL for ${item.id}: ${item.url}`);
    seenUrls.add(item.url);

    assert(ALLOWED_TYPES.has(item.type), `Invalid type for ${item.id}: ${item.type}`);
    assert(ALLOWED_PRICING.has(item.pricingModel), `Invalid pricingModel for ${item.id}: ${item.pricingModel}`);
    assert(typeof item.license === "string" && item.license.length >= 2, `Invalid license for ${item.id}`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(item.verifiedAt || ""), `Invalid verifiedAt for ${item.id}`);
    assert(
      typeof item.summary === "string" && item.summary.length >= 20 && item.summary.length <= 280,
      `Summary length out of range (20..280) for ${item.id}: ${item.summary?.length}`
    );
    assert(!CURRENCY_RE.test(item.summary), `Currency symbol forbidden in summary for ${item.id}`);
    assert(!CURRENCY_RE.test(item.name), `Currency symbol forbidden in name for ${item.id}`);
    if (item.githubRepo !== undefined) {
      assert(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(item.githubRepo), `Invalid githubRepo: ${item.githubRepo}`);
    }
    if (item.arxivId !== undefined) {
      assert(/^\d{4}\.\d{4,5}$/.test(item.arxivId), `Invalid arxivId: ${item.arxivId}`);
    }
  }
  return data;
}

function validateGeneratedAndDocs(data) {
  for (const locale of LOCALES) {
    const filePath = path.join(ROOT, locale.file);
    assert(fs.existsSync(filePath), `Missing generated README: ${locale.file}`);
    const actual = fs.readFileSync(filePath, "utf8");
    const expected = renderReadme(data, locale);
    assert(actual === expected, `Stale generated README: ${locale.file}`);
    assert(!CURRENCY_RE.test(actual), `Currency symbol detected in ${locale.file}`);
  }

  const llmsPath = path.join(ROOT, "llms.txt");
  assert(fs.existsSync(llmsPath), "Missing llms.txt");
  const actualLlms = fs.readFileSync(llmsPath, "utf8");
  assert(actualLlms === renderLlmsTxt(data), "Stale llms.txt");
  assert(!CURRENCY_RE.test(actualLlms), "Currency symbol detected in llms.txt");

  const mdFiles = [
    ...LOCALES.map((l) => l.file),
    "llms.txt",
    "CONTRIBUTING.md",
    "skills/badminton-ai-researcher/SKILL.md",
    "docs/badminton-cv-pipeline-architecture.md",
    "docs/badminton-ai-selection-guide.md",
    "docs/shuttlecock-datasets-and-benchmarks.md",
  ];
  const mdLinkRe = /\[[^\]]+\]\(([^)#\s]+)(?:#[^)]*)?\)/g;
  for (const relFile of mdFiles) {
    const full = path.join(ROOT, relFile);
    assert(fs.existsSync(full), `Missing file: ${relFile}`);
    const content = fs.readFileSync(full, "utf8");
    assert(!CURRENCY_RE.test(content), `Currency symbol detected in ${relFile}`);
    let match;
    while ((match = mdLinkRe.exec(content)) !== null) {
      const target = match[1];
      if (target.startsWith("http://") || target.startsWith("https://") || target.startsWith("mailto:")) continue;
      const resolved = path.resolve(path.dirname(full), target);
      assert(fs.existsSync(resolved), `Broken relative link in ${relFile}: ${target}`);
    }
  }
}

const data = validateRegistry();
validateGeneratedAndDocs(data);
console.log(
  `Validated ${data.resources.length} resources, ${data.categories.length} categories, ${LOCALES.length} native READMEs, llms.txt, docs, skill, and all relative links.`
);
