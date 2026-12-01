#!/usr/bin/env node
/* slopcheck — flags the specific patterns that make creative decks read as AI-written.
   Usage: node slopcheck.mjs <file> [file...]
   Works on .html .md .txt .csv — HTML tags are stripped first.
   No dependencies. Node 18 or newer.

   Every rule here was derived from a real rejected deck, not invented.
   Lower score = more human. 0-15 ship, 16-35 rewrite the flagged lines, 36+ start again.
   Exit code: 0 if every file scores 15 or under, 1 if any file scores higher, 2 on usage error.

   A score of 0 is not a review. The script only flags phrases. Read every line yourself. */

import fs from "fs";

const RULES = [
  {
    id: "SEESAW",
    weight: 4,
    label: "Negation-affirmation seesaw",
    why: "\"It's not X, it's Y\" is the single loudest AI tell. One per deck is a style choice; four is a template.",
    re: [
      /\b(?:it|that|this|these|they)(?:'s| is| are)? ?not (?:just |only |about )?[^.!?\n]{2,50}[.,;]\s*(?:it'?s|it is|they'?re|just|sometimes|but|the)\b/gi,
      /\b(?:isn'?t|aren'?t|wasn'?t|doesn'?t|didn'?t|won'?t) [^.!?\n]{2,50}\.\s*(?:it'?s|it is|they'?re|sometimes|just)\b/gi,
      /\bnot (?:just|only) [^.!?\n]{2,40}\bbut\b/gi,
    ],
  },
  {
    id: "CHANT",
    weight: 4,
    label: "Triadic chant",
    why: "Three parallel two-word sentences ending on the same word. Reads as a slogan generator.",
    re: [/\b(\w+)\s+(\w+)\.\s+\w+\s+\2\.\s+\w+\s+\2\./gi, /\b(\w+)\.\s+\1\w*\.\s+\1\w*\./gi],
  },
  {
    id: "UNSHOOTABLE",
    weight: 3,
    label: "Unshootable direction",
    why: "An editor cannot shoot 'aesthetic'. Name the framing, the lens distance, or the object.",
    re: [
      /\b(?:aesthetic|aspirational|calming|soothing|dreamy|ethereal|vibrant|cosy|cozy|inviting|eye-?catching|captivating|engaging|dynamic|stunning|gorgeous|beautiful(?:ly)?|effortless(?:ly)?|seamless(?:ly)?|elevat(?:e|ed|ing))\b/gi,
      /\bclean product shots?\b/gi,
      /\brefreshed (?:morning|and|,)/gi,
    ],
  },
  {
    id: "REPORTED",
    weight: 4,
    label: "Reported speech instead of speech",
    why: "'The creator explains that...' means nobody wrote the line. Write the words she says, in quotes.",
    re: [
      /\b(?:explains?|explaining|talks? about|talking about|shares? how|highlight(?:s|ing)|emphasis(?:es|ing)|emphasiz(?:es|ing)|reveals? that|discusses?|mentions? that|goes into an? |describ(?:es|ing) how|showcas(?:es|ing)|reacting to)\b/gi,
    ],
  },
  {
    id: "HEDGE",
    weight: 2,
    label: "Hedge stack",
    why: "'may help with' is legal cover, not copy. Either the claim is verified and stated plainly, or it is cut.",
    re: [
      /\b(?:may|can|could|might) (?:help|assist|support|aid|encourage|improve|reduce)\b/gi,
      /\b(?:helps? with|encourag(?:es|ing)|promot(?:es|ing)|support(?:s|ing)|is designed to|aims? to|works? to)\b/gi,
    ],
  },
  {
    id: "FILLER",
    weight: 2,
    label: "Abstract filler noun",
    why: "Journey, ritual, moment, solution, wellbeing. Words that survive being deleted.",
    re: [
      /\b(?:journey|ritual|moment(?:s)?|experience|connection|well-?being|foundation|transformation|lifestyle|essence|narrative|storytelling|touchpoints?|holistic|curated|thoughtfully|authentic(?:ity)?|resonates?|immersive|unlock(?:s|ing)?|empower(?:s|ing)?)\b/gi,
      // "solution" is filler — except in "solution-aware" / "problem-solution",
      // which are Schwartz awareness-ladder terms of art, not decoration.
      /(?<!problem[\s\u2011-])\bsolutions?\b(?!\s*[\u2011-]?\s*aware)/gi,
    ],
  },
  {
    id: "SOMETIMES",
    weight: 3,
    label: "'Sometimes' / 'Often' opener",
    why: "A wisdom-voice opener that says nothing. Almost always precedes a seesaw.",
    re: [/(?:^|[.!?]\s+|\n)\s*(?:Sometimes|Often|Perhaps|After all|In a world)\b/g],
  },
  {
    id: "SMALLBIG",
    weight: 4,
    label: "Smallest/biggest trope",
    why: "'The smallest habits make the biggest difference' and its family. Pure template.",
    re: [
      /\bsmall(?:est)?[^.!?\n]{0,40}big(?:gest)?\b/gi,
      /\ball it takes is\b/gi,
      /\bmakes? (?:all )?the (?:biggest )?difference\b/gi,
      /\bgame[- ]?chang(?:er|ing)\b/gi,
    ],
  },
];

const strip = (s, f) =>
  f.endsWith(".html")
    ? s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, "\n").replace(/&[a-z#0-9]+;/gi, " ")
    : s;

function analyse(file) {
  const raw = fs.readFileSync(file, "utf8");
  const text = strip(raw, file);
  const lines = text.split("\n");
  const words = (text.match(/[A-Za-z']+/g) || []).length;
  // Short copy (a headline, an ad) is scored as if it were 250 words long, so one cliché in
  // ten words reads 16 (rewrite), not 400.
  const per1k = (n) => (words ? (n * 1000) / Math.max(words, 250) : 0);

  const hits = [];
  for (const rule of RULES) {
    for (const re of rule.re) {
      lines.forEach((ln, i) => {
        const t = ln.trim();
        if (!t) return;
        const m = t.match(new RegExp(re.source, re.flags));
        if (m) m.forEach((x) => hits.push({ rule, line: i + 1, hit: x.trim().replace(/\s+/g, " ").slice(0, 68), ctx: t.slice(0, 90) }));
      });
    }
  }

  // positive signals
  const quotes = (text.match(/[“"][^“”"\n]{4,120}[”"]/g) || []).length;
  const numbers = (text.match(/\b\d+(?:[.,]\d+)?\s*(?:s\b|sec|second|fps|mm|cm|kg|%|₹|\$)|(?:₹|\bRs\.?|\$)\s?\d|\b\d+–\d+s\b/gi) || []).length;

  // verbatim repeats
  const sents = text.split(/(?<=[.!?])\s+/).map((s) => s.trim().replace(/\s+/g, " ")).filter((s) => s.length > 35);
  const seen = new Map();
  sents.forEach((s) => seen.set(s, (seen.get(s) || 0) + 1));
  const dupes = [...seen.entries()].filter(([, n]) => n > 1);

  const slop = hits.reduce((a, h) => a + h.rule.weight, 0);
  const score = per1k(slop) + dupes.length * 3 - Math.min(per1k(quotes) * 1.2, 12) - Math.min(per1k(numbers) * 0.8, 10);

  return { file, words, hits, quotes, numbers, dupes, score: Math.max(0, Math.round(score * 10) / 10) };
}

const verdict = (s) => (s <= 15 ? "SHIP" : s <= 35 ? "REWRITE FLAGGED LINES" : "START AGAIN");

const files = process.argv.slice(2);
if (!files.length || files.includes("--help") || files.includes("-h")) {
  console.log("Usage: node slopcheck.mjs <file> [file...]\nScores .html .md .txt .csv files for AI-writing tells.\n0-15 SHIP, 16-35 REWRITE FLAGGED LINES, 36+ START AGAIN.\nA score of 0 is not a review: read every line yourself.");
  process.exit(files.length ? 0 : 2);
}
let worst = 0;
for (const file of files) {
  if (!fs.existsSync(file)) {
    console.error(`slopcheck: file not found: ${file}`);
    process.exit(2);
  }
  const r = analyse(file);
  worst = Math.max(worst, r.score);
  console.log("\n" + "═".repeat(76));
  console.log(file.split("/").pop());
  console.log("═".repeat(76));
  console.log(
    `words ${r.words}   quoted lines ${r.quotes}   hard numbers ${r.numbers}   verbatim repeats ${r.dupes.length}`
  );
  console.log(`SCORE ${r.score}  →  ${verdict(r.score)}\n`);

  const byRule = {};
  for (const h of r.hits) (byRule[h.rule.id] ||= []).push(h);
  const order = Object.entries(byRule).sort((a, b) => b[1].length - a[1].length);
  for (const [id, hs] of order) {
    const rule = hs[0].rule;
    console.log(`  ${id}  ×${hs.length}  — ${rule.label}`);
    console.log(`     ${rule.why}`);
    const shown = new Set();
    hs.filter((h) => !shown.has(h.line + h.hit) && shown.add(h.line + h.hit)).slice(0, 6)
      .forEach((h) => console.log(`     line ${h.line}: "${h.hit}"`));
    console.log("");
  }
  if (r.dupes.length) {
    console.log("  VERBATIM REPEATS — the same sentence used in more than one concept:");
    r.dupes.slice(0, 3).forEach(([s, n]) => console.log(`     ×${n}  "${s.slice(0, 72)}"`));
    console.log("");
  }
  if (!r.hits.length && !r.dupes.length) console.log("  No flags. This is not a review: read every line yourself.\n");
}
process.exit(worst <= 15 ? 0 : 1);
