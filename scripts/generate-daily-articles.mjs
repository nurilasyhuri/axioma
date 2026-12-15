/**
 * Answer-First SEO & GEO Article Auditor (Core-Update Safe)
 * Replaces the legacy duplicate daily generator for NUSA IT SOLUTIONS.
 *
 * Usage:
 *   bun scripts/generate-daily-articles.mjs --audit
 */
import { ARTICLES } from '../src/data/articles';

const BUYING_KW_RE = /\b(jasa|software|erp|pembuatan|vendor|harga|biaya|sistem|aplikasi)\b/i;
const seen = new Set();
let warnings = 0;

console.log(`Auditing ${ARTICLES.length} pillar articles in src/data/articles.ts...\n`);

for (const art of ARTICLES) {
  const issues = [];
  if (seen.has(art.slug)) {
    issues.push('duplicate slug');
  }
  seen.add(art.slug);

  if (/-jakarta-jabodetabek$/.test(art.slug)) {
    issues.push('city-swap doorway slug (-jakarta-jabodetabek)');
  }
  if (!BUYING_KW_RE.test(art.title)) {
    issues.push('missing buying keyword in title');
  }
  if (!art.description || art.description.length < 100 || art.description.length > 160) {
    issues.push(`description length ${art.description?.length || 0} (target 120-155)`);
  }
  if (!art.quickAnswer || art.quickAnswer.length < 80) {
    issues.push('missing or thin quickAnswer (Answer-First)');
  }
  if (!art.faqs || art.faqs.length < 3) {
    issues.push('fewer than 3 FAQs');
  }

  if (issues.length > 0) {
    warnings += issues.length;
    console.log(`WARN ${art.slug}:`);
    for (const issue of issues) console.log(`  - ${issue}`);
  }
}

console.log(`\nAudit complete: ${ARTICLES.length} articles checked, ${warnings} warning(s).`);
if (warnings > 0) process.exitCode = 1;
