import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateAll } from "./generate-readmes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "resources.json");

async function fetchRepoStars(repo, token) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Spherely-Awesome-Badminton-AI-Bot",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${repo}`);
  const payload = await res.json();
  return typeof payload.stargazers_count === "number" ? payload.stargazers_count : null;
}

async function main() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  let checked = 0;
  let updated = 0;

  for (const item of data.resources) {
    if (!item.githubRepo || typeof item.starsSnapshot !== "number") continue;
    checked += 1;
    try {
      const stars = await fetchRepoStars(item.githubRepo, token);
      if (typeof stars === "number" && stars !== item.starsSnapshot) {
        console.log(`${item.githubRepo}: ${item.starsSnapshot} -> ${stars}`);
        item.starsSnapshot = stars;
        item.verifiedAt = new Date().toISOString().slice(0, 10);
        updated += 1;
      }
    } catch (err) {
      console.warn(`WARN skipping ${item.githubRepo}: ${err.message}`);
    }
  }

  if (updated > 0) {
    data.updatedAt = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(DATA_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");
    const gen = generateAll();
    console.log(`Updated ${updated}/${checked} repos and regenerated ${gen.readmes.length} READMEs + llms.txt.`);
  } else {
    console.log(`Checked ${checked} GitHub repos: all star counts match current snapshot.`);
  }
}

main();
