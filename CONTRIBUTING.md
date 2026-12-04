# Contributing to Awesome Badminton AI

Thank you for helping maintain an accurate, primary-source open registry of badminton AI technology! Players, coaches, sports scientists, and computer-vision engineers are welcome to submit new tools, shuttlecock trackers, datasets, research papers, or hardware systems.

## Editorial & Verification Standards

Every entry in `data/resources.json` must satisfy these rules:
1. **Primary-source URL only**: Submit official websites, GitHub repositories, arXiv/academic papers, or dataset repositories — never aggregator mirrors or unverified claims.
2. **Neutral, non-promotional summaries**: State clearly what the tool, model, dataset, or hardware actually does without superlatives or invented metrics.
3. **No unverified pricing or currency symbols**: Record high-level `pricingModel` (`open-source`, `free`, `freemium`, `commercial`, `hardware`) without listing promotional monetary figures or currency codes.
4. **Verified GitHub & arXiv metadata**: Repositories must resolve live without `404` or archival unless explicitly tracked, and papers must match their canonical arXiv title and ID.

## Two Ways to Contribute

### Option 1: Submit via GitHub Issue (Fastest)
1. Open **New Issue → [Submit a Badminton AI Resource](.github/ISSUE_TEMPLATE/submit-resource.yml)**.
2. Fill in the canonical name, primary URL, category, pricing/license model, and neutral summary.

### Option 2: Submit a Pull Request Directly
1. Edit `data/resources.json` following `schema/resource.schema.json`.
2. Regenerate the 6-language READMEs and `llms.txt`, then run validation locally:
   ```bash
   node scripts/generate-readmes.mjs
   node scripts/validate.mjs
   node scripts/verify-links.mjs
   ```
3. Open a PR summarizing your verified primary sources.

## Licensing
- Curated registry data, docs, SVG banner, and READMEs are shared under **CC BY 4.0** (`LICENSE`).
- Schemas, scripts, and AI agent skills are shared under **MIT** (`LICENSE-CODE`).
