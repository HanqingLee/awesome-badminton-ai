import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

function collectUrls() {
  const urls = new Set();
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "resources.json"), "utf8"));
  for (const r of data.resources) urls.add(r.url);
  const mdFiles = ["README.md", "README.zh-CN.md", "README.zh-TW.md", "README.ja.md", "README.es.md", "README.ko.md", "llms.txt"];
  const urlRe = /https:\/\/[^\s)>\]]+/g;
  for (const f of mdFiles) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) continue;
    for (const m of fs.readFileSync(p, "utf8").matchAll(urlRe)) {
      urls.add(m[0].replace(/[.,;:]+$/, ""));
    }
  }
  return [...urls].sort();
}

async function fetchWithTimeout(url, method, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method,
      redirect: "follow",
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,*/*" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function checkUrl(url) {
  try {
    let res;
    try {
      res = await fetchWithTimeout(url, "HEAD", 12000);
    } catch {
      res = await fetchWithTimeout(url, "GET", 22000);
    }
    if (res.status === 405 || res.status === 403 || res.status === 400 || res.status >= 500) {
      res = await fetchWithTimeout(url, "GET", 22000);
    }
    return { url, ok: res.status >= 200 && res.status < 400, status: res.status, finalUrl: res.url };
  } catch (err) {
    return { url, ok: false, status: "ERR", error: err.message };
  }
}

async function main() {
  const urls = collectUrls();
  const concurrency = 8;
  const results = [];
  let idx = 0;

  async function worker() {
    while (idx < urls.length) {
      const current = urls[idx++];
      results.push(await checkUrl(current));
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const broken = [];
  const waf = [];
  const ok = [];
  for (const r of results) {
    if (r.ok) ok.push(r);
    else if (r.status === 403 || r.status === 429) waf.push(r);
    else broken.push(r);
  }

  console.log(`Checked ${urls.length} unique URLs: ${ok.length} OK, ${waf.length} WAF(403/429), ${broken.length} broken.`);
  for (const w of waf) console.log(`WAF ${w.status}: ${w.url}`);
  for (const b of broken) console.error(`BROKEN ${b.status}: ${b.url} (${b.error || ""})`);
  if (broken.length > 0) process.exit(1);
}

main();
