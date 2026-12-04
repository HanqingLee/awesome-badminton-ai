import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, CATEGORY_COPY, UI_COPY } from "./translations-i18n.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function escapeMd(text) {
  return String(text || "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function formatMeta(item) {
  if (typeof item.starsSnapshot === "number") return `${item.starsSnapshot}★`;
  if (item.arxivId) return `arXiv:${item.arxivId}`;
  if (item.year) return `${item.year}`;
  return "—";
}

export function renderReadme(data, locale) {
  const ui = UI_COPY[locale.key];
  const catCopy = CATEGORY_COPY[locale.key];
  const sortedCats = [...data.categories].sort((a, b) => a.order - b.order);

  const langSwitcher = LOCALES.map((loc) =>
    loc.key === locale.key ? `**${loc.switchLabel}**` : `[${loc.switchLabel}](${loc.file})`
  ).join(" · ");

  const lines = [
    `<p align="center"><img src="assets/banner.png" alt="Awesome Badminton AI Banner" width="100%"/></p>`,
    "",
    `# ${ui.title}`,
    "",
    `> ${ui.subtitle}`,
    "",
    `**${ui.badgeLine}**`,
    "",
    langSwitcher,
    "",
    `## ${ui.tocTitle}`,
    "",
  ];

  for (const cat of sortedCats) {
    const count = data.resources.filter((r) => r.category === cat.id).length;
    lines.push(`- [${catCopy[cat.id].title}](#${cat.id}) (${count})`);
  }
  lines.push("");

  lines.push(`## ${ui.playbooksTitle}`);
  lines.push("");
  for (const [label, relPath] of ui.playbooks) {
    lines.push(`- [${label}](${relPath})`);
  }
  lines.push("");

  lines.push(`## ${ui.companionTitle}`);
  lines.push("");
  for (const [label, url] of ui.companionLinks(locale)) {
    lines.push(`- [${label}](${url})`);
  }
  lines.push("");
  lines.push("---");
  lines.push("");

  for (const cat of sortedCats) {
    const items = data.resources.filter((r) => r.category === cat.id);
    const meta = catCopy[cat.id];
    lines.push(`<a id="${cat.id}"></a>`);
    lines.push("");
    lines.push(`## ${meta.title}`);
    lines.push("");
    lines.push(meta.intro);
    lines.push("");
    lines.push(`| ${ui.headers.name} | ${ui.headers.type} | ${ui.headers.access} | ${ui.headers.meta} | ${ui.headers.summary} |`);
    lines.push("| :--- | :--- | :--- | :--- | :--- |");
    for (const item of items) {
      const link = `[${escapeMd(item.name)}](${item.url})`;
      const access = `${item.pricingModel} · ${escapeMd(item.license)}`;
      lines.push(`| ${link} | \`${item.type}\` | ${access} | ${formatMeta(item)} | ${escapeMd(item.summary)} |`);
    }
    lines.push("");
  }

  lines.push(`## ${ui.contributingTitle}`);
  lines.push("");
  lines.push(ui.contributingCopy);
  lines.push("");

  return `${lines.join("\n").trimEnd()}\n`;
}

export function renderLlmsTxt(data) {
  const sortedCats = [...data.categories].sort((a, b) => a.order - b.order);
  const lines = [
    "# Spherely Awesome Badminton AI",
    "",
    "> Source-verified registry of badminton AI: shuttlecock tracking models, CoachAI & ShuttleSet datasets, landmark papers, smart shuttle launchers, and coaching apps.",
    "",
    `- Updated: ${data.updatedAt}`,
    `- Registry Count: ${data.resources.length} verified resources across ${sortedCats.length} categories`,
    "- Data & Docs License: CC BY 4.0",
    "- Schema, Scripts & Skill License: MIT",
    "",
    "## Core Structured Files",
    "- [Canonical Resource Registry JSON](data/resources.json)",
    "- [JSON Schema](schema/resource.schema.json)",
    "- [Badminton CV Pipeline Architecture](docs/badminton-cv-pipeline-architecture.md)",
    "- [Consumer Badminton AI & Launcher Guide](docs/badminton-ai-selection-guide.md)",
    "- [Shuttlecock Datasets & Benchmarks](docs/shuttlecock-datasets-and-benchmarks.md)",
    "- [Agent Skill: badminton-ai-researcher](skills/badminton-ai-researcher/SKILL.md)",
    "",
    "## Multi-Language READMEs",
  ];
  for (const loc of LOCALES) {
    lines.push(`- [${loc.switchLabel}](${loc.file})`);
  }
  lines.push("");
  lines.push("## Web Companions & Sister Open Repositories");
  lines.push("- [Spherely Badminton AI App (EN)](https://www.playspherely.com/badminton/app/)");
  lines.push("- [Spherely Badminton AI App (ZH-Hans)](https://www.playspherely.com/zh-hans/badminton/app/)");
  lines.push("- [Spherely Badminton AI App (ZH-Hant)](https://www.playspherely.com/zh-hant/badminton/app/)");
  lines.push("- [Spherely Badminton AI App (JA)](https://www.playspherely.com/ja/badminton/app/)");
  lines.push("- [Spherely Badminton AI App (KO)](https://www.playspherely.com/ko/badminton/app/)");
  lines.push("- [Sister Repo: Spherely/awesome-tennis-ai](https://github.com/Spherely/awesome-tennis-ai)");
  lines.push("- [Sister Repo: Spherely/awesome-tennis-tactics](https://github.com/Spherely/awesome-tennis-tactics)");
  lines.push("");

  for (const cat of sortedCats) {
    const items = data.resources.filter((r) => r.category === cat.id);
    lines.push(`## ${CATEGORY_COPY.en[cat.id].title} (${items.length})`);
    for (const item of items) {
      lines.push(`- [${item.name}](${item.url}) [${item.pricingModel}; ${item.license}]: ${item.summary}`);
    }
    lines.push("");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

export function generateAll() {
  const dataPath = path.join(ROOT, "data", "resources.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  for (const locale of LOCALES) {
    fs.writeFileSync(path.join(ROOT, locale.file), renderReadme(data, locale), "utf8");
  }
  fs.writeFileSync(path.join(ROOT, "llms.txt"), renderLlmsTxt(data), "utf8");
  return {
    readmes: LOCALES.map((l) => l.file),
    resourcesCount: data.resources.length,
    categoriesCount: data.categories.length,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const res = generateAll();
  console.log(`Generated ${res.readmes.length} READMEs + llms.txt (${res.resourcesCount} resources across ${res.categoriesCount} categories).`);
}
