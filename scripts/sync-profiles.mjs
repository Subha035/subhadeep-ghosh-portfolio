#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Daily profile sync — fetches public stats and writes src/data/liveStats.json,
// which src/data/portfolioData.js merges over its built-in fallback values.
//
// Sources (all public, no login needed):
//   • GitHub   — REST API (users + repos). Uses GITHUB_TOKEN when provided
//                by GitHub Actions to avoid rate limits.
//   • LeetCode — GraphQL (submit stats, contest ranking/history, calendar).
//   • TakeUForward — server-rendered profile page (regex parse, best-effort).
// LinkedIn has no public profile API and blocks scraping, so it intentionally
// stays a static link — it is NOT synced here.
//
// Failure policy: if a source fails, its previous values are kept. The script
// always exits 0 (unless it cannot write the file), so a flaky day never
// breaks the site or the workflow.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = join(root, 'src', 'data', 'liveStats.json');
const USERNAME = 'Subha035';
const UA = 'portfolio-daily-sync/1.0 (+https://github.com/Subha035)';

const previous = existsSync(outPath) ? JSON.parse(readFileSync(outPath, 'utf8')) : {};

async function getJson(url, options = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, ...options } });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}

// ── GitHub ───────────────────────────────────────────────────────────────────
const REPO_DETAILS = {
  'leetcode-solutions': 'Daily Java DSA practice — mirrors the LeetCode grind',
  'smartdocs-invoice-verifier': 'Gemini extraction + deterministic invoice verification',
  'neetcode-submissions': 'NeetCode problem submissions',
  System_Design: 'System-design notes and implementations',
  'TastyBite-Backend': 'Spring Boot API with Gemini chat + Firestore',
  ChatBot: 'Spring Boot chat service — JWT + OTP auth, MySQL/JPA',
  FinanceIQ: 'React finance dashboard — Recharts, RBAC, CSV/JSON export',
};

async function fetchGitHub() {
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const user = await getJson(`https://api.github.com/users/${USERNAME}`, { headers });
  const repos = await getJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`, { headers });

  const langCounts = {};
  for (const r of repos) if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
  const languages = Object.entries(langCounts)
    .map(([name, reposCount]) => ({ name, repos: reposCount }))
    .sort((a, b) => b.repos - a.repos);

  const fmt = (iso) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const recent = [...repos]
    .filter((r) => r.name !== USERNAME) // skip the profile-README repo
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 5)
    .map((r) => ({
      name: r.name,
      detail: REPO_DETAILS[r.name] || r.description || 'Public repository — see it on GitHub',
      when: fmt(r.pushed_at),
      lang: r.language || '—',
      url: r.html_url,
    }));

  return { publicRepos: user.public_repos, languages, recent };
}

// ── LeetCode (GraphQL) ───────────────────────────────────────────────────────
async function gql(query, variables) {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`LeetCode GraphQL → HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(`LeetCode GraphQL: ${json.errors[0].message}`);
  return json.data;
}

async function fetchLeetCode() {
  const v = { username: USERNAME };
  const [stats, contest, calendar] = await Promise.all([
    gql(
      `query($username: String!) {
         matchedUser(username: $username) {
           submitStats { acSubmissionNum { difficulty count } }
           profile { ranking }
         }
       }`,
      v
    ),
    gql(
      `query($username: String!) {
         userContestRanking(username: $username) {
           attendedContestsCount rating globalRanking totalParticipants
         }
         userContestRankingHistory(username: $username) { attended rating }
       }`,
      v
    ),
    gql(
      `query($username: String!) {
         matchedUser(username: $username) {
           userCalendar { streak totalActiveDays }
         }
       }`,
      v
    ),
  ]);

  const byDiff = Object.fromEntries(
    stats.matchedUser.submitStats.acSubmissionNum.map((d) => [d.difficulty, d.count])
  );
  const cr = contest.userContestRanking;
  const history = contest.userContestRankingHistory
    .filter((c) => c.attended)
    .map((c) => Math.round(c.rating));

  return {
    totalSolved: byDiff.All,
    easySolved: byDiff.Easy,
    mediumSolved: byDiff.Medium,
    hardSolved: byDiff.Hard,
    globalRank: stats.matchedUser.profile.ranking,
    javaSolved: previous.leetcode?.javaSolved, // LeetCode GraphQL has no per-language split; keep last known
    mysqlSolved: previous.leetcode?.mysqlSolved,
    javascriptSolved: previous.leetcode?.javascriptSolved,
    contestRating: Math.round(cr.rating),
    contestRanking: cr.globalRanking,
    contestParticipants: cr.totalParticipants,
    contestsAttended: cr.attendedContestsCount,
    contestHistory: history.length ? history : previous.leetcode?.contestHistory,
    totalProblems: previous.leetcode?.totalProblems ?? 4156,
    maxStreak: calendar.matchedUser.userCalendar.streak,
    activeDays: calendar.matchedUser.userCalendar.totalActiveDays,
  };
}

// ── TakeUForward (profile page, best-effort scrape) ──────────────────────────
async function fetchTakeUForward() {
  const res = await fetch(`https://takeuforward.org/profile/${USERNAME.toLowerCase()}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; portfolio-daily-sync/1.0)' },
  });
  if (!res.ok) throw new Error(`TakeUForward → HTTP ${res.status}`);
  const html = await res.text();

  // Parse from tag-stripped text: TUF splits numbers across nested spans.
  const text = html.replace(/<[^>]+>/g, ' ');
  const legs = {};
  for (const m of text.matchAll(/(Basic|Core|Pro)\s+(\d+)\s*\/\s*(\d+)/g)) {
    legs[m[1].toLowerCase()] = { solved: Number(m[2]), total: Number(m[3]) };
  }
  const legsSolved = [legs.basic?.solved, legs.core?.solved, legs.pro?.solved].filter(Boolean).reduce((a, b) => a + b, 0);
  const legsTotal = [legs.basic?.total, legs.core?.total, legs.pro?.total].filter(Boolean).reduce((a, b) => a + b, 0);
  const fractions = [...text.matchAll(/(\d+)\s*\/\s*(\d+)/g)];
  const circle = fractions.find((f) => legsSolved > 0 && Number(f[1]) === legsSolved) || fractions[0];
  const prevTuf = previous.takeuforward || {};
  const dsaSolved = legsSolved || (circle ? Number(circle[1]) : 0) || prevTuf.dsaSolved;
  const dsaTotal = (circle && Number(circle[1]) === dsaSolved ? Number(circle[2]) : legsTotal) || prevTuf.dsaTotal;
  const numBefore = (re) => {
    const m = text.match(re);
    return m ? Number(m[1].replace(/,/g, '')) : undefined;
  };

  const out = {
    profileUrl: `https://takeuforward.org/profile/${USERNAME.toLowerCase()}`,
    dsaSolved,
    dsaTotal,
    basic: legs.basic?.solved ?? prevTuf.basic,
    core: legs.core?.solved ?? prevTuf.core,
    pro: legs.pro?.solved ?? prevTuf.pro,
    contributions: numBefore(/([\d,]+)\s+Contributions/) ?? prevTuf.contributions,
    activeDays: numBefore(/(\d+)\s+Active days/) ?? prevTuf.activeDays,
    bestStreak: numBefore(/(\d+)\s+Best streak/) ?? prevTuf.bestStreak,
  };
  if (!out.dsaSolved && !out.bestStreak) throw new Error('TakeUForward: could not parse profile stats (page layout may have changed)');
  return out;
}

// ── Main ─────────────────────────────────────────────────────────────────────
const sources = [
  ['github', fetchGitHub],
  ['leetcode', fetchLeetCode],
  ['takeuforward', fetchTakeUForward],
];

const next = { updatedAt: new Date().toISOString().slice(0, 10) };
for (const [key, fn] of sources) {
  try {
    next[key] = await fn();
    console.log(`✓ ${key} synced`);
  } catch (err) {
    console.warn(`✗ ${key} failed (${err.message}) — keeping previous values`);
    if (previous[key]) next[key] = previous[key];
  }
}

writeFileSync(outPath, JSON.stringify(next, null, 2) + '\n');
console.log(`Wrote ${outPath} (updatedAt=${next.updatedAt})`);
