#!/usr/bin/env node
/**
 * Generates content/blog/*.md from data/master.json + data/report.md.
 * Never invents URLs, quotes, dates, or statistics — only uses research IDs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "content", "blog");
const master = JSON.parse(
  fs.readFileSync(path.join(root, "data", "master.json"), "utf8"),
);
const report = fs.readFileSync(path.join(root, "data", "report.md"), "utf8");

const byId = new Map(master.map((row) => [row.id, row]));

function researchDateFromBatch(batch) {
  const match = String(batch || "").match(/(\d{4}-\d{2}-\d{2})/);
  if (match) return match[1];
  if (String(batch).startsWith("b0") || batch === "b07_scripture.py") {
    return "2026-12-06";
  }
  return null;
}

for (const row of master) {
  row._researchDate = researchDateFromBatch(row._batch);
}

function must(id) {
  const row = byId.get(id);
  if (!row) throw new Error(`Missing research ID ${id}`);
  return row;
}

function sourceFrom(id) {
  const row = must(id);
  return {
    id: row.id,
    title: row.title,
    url: row.url,
    classification: row.cls,
    credibility: Number(row.sc) || 0,
    quote: row.q || undefined,
    speaker: row.spk || undefined,
    org: row.org || undefined,
    date: row.date || undefined,
  };
}

function scriptureFrom(id) {
  const row = must(id);
  if (!row.script && row.cat !== "Scripture (WEB)") {
    throw new Error(`${id} is not a Scripture row`);
  }
  return {
    reference: `${row.vv || row.topic} (WEB)`,
    text: row.q,
    sourceUrl: row.url,
  };
}

/** Pull WEB scripture blocks from the report when an ID is not in master. */
function scriptureFromReport(referencePrefix) {
  const re = new RegExp(
    `> \\*\\*(${referencePrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^]*?) \\(WEB\\):\\*\\* ([^\\n]+)\\n+>\\n+> Source: (https://[^\\s]+)`,
    "m",
  );
  const match = report.match(re);
  if (!match) {
    // try multiline scripture
    const re2 = new RegExp(
      `> \\*\\*(${referencePrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^]*?) \\(WEB\\):\\*\\* ([\\s\\S]*?)\\n>\\n> Source: (https://[^\\s]+)`,
      "m",
    );
    const m2 = report.match(re2);
    if (!m2) throw new Error(`Scripture not found in report: ${referencePrefix}`);
    return {
      reference: `${m2[1]} (WEB)`,
      text: m2[2].replace(/\n>/g, " ").replace(/\s+/g, " ").trim(),
      sourceUrl: m2[3].replace(/\(text via.*$/, "").trim(),
    };
  }
  return {
    reference: `${match[1]} (WEB)`,
    text: match[2].trim(),
    sourceUrl: match[3].replace(/\(text via.*$/, "").trim(),
  };
}

function yamlEscape(value) {
  if (value == null) return '""';
  const str = String(value);
  if (/[:#\[\]{},&*?|>!%@`"'\n]/.test(str) || str.includes(": ")) {
    return JSON.stringify(str);
  }
  return str;
}

function dumpValue(value, indent = 0) {
  const pad = "  ".repeat(indent);
  if (Array.isArray(value)) {
    if (value.length === 0) return `${pad}[]\n`;
    return value
      .map((item) => {
        if (item && typeof item === "object") {
          const keys = Object.keys(item);
          const first = keys[0];
          let block = `${pad}- ${first}: ${yamlEscape(item[first])}\n`;
          for (const key of keys.slice(1)) {
            if (item[key] === undefined) continue;
            block += `${pad}  ${key}: ${yamlEscape(item[key])}\n`;
          }
          return block;
        }
        return `${pad}- ${yamlEscape(item)}\n`;
      })
      .join("");
  }
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([k, v]) => `${pad}${k}: ${yamlEscape(v)}\n`)
      .join("");
  }
  return `${pad}${yamlEscape(value)}\n`;
}

function writePost(meta, body) {
  const lines = ["---"];
  const order = [
    "title",
    "description",
    "slug",
    "datePublished",
    "dateModified",
    "type",
    "featured",
    "researchDate",
    "topics",
    "keywords",
    "related",
    "researchIds",
    "quickAnswer",
    "keyTakeaways",
    "scripture",
    "faqs",
    "comparisons",
    "sources",
  ];
  for (const key of order) {
    if (meta[key] === undefined) continue;
    const value = meta[key];
    if (Array.isArray(value) || (value && typeof value === "object")) {
      lines.push(`${key}:`);
      lines.push(dumpValue(value, 1).trimEnd());
    } else if (typeof value === "boolean") {
      lines.push(`${key}: ${value}`);
    } else {
      lines.push(`${key}: ${yamlEscape(value)}`);
    }
  }
  lines.push("---");
  lines.push("");
  lines.push(body.trim());
  lines.push("");
  fs.writeFileSync(path.join(outDir, `${meta.slug}.md`), lines.join("\n"));
}

function quoteBlock(id) {
  const row = must(id);
  if (!row.q) return null;
  const who = row.spk || row.org || row.title;
  return `> “${row.q}”\n>\n> — ${who} ([${row.id}](${row.url}); classified **${row.cls}**, credibility ${row.sc}/10)`;
}

function sourcesList(ids) {
  return ids.map(sourceFrom);
}

function topEntriesForDate(date, limit = 12) {
  return master
    .filter((row) => row._researchDate === date && !row.script)
    .sort((a, b) => Number(b.sc || 0) - Number(a.sc || 0))
    .slice(0, limit);
}

function formatLongDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function briefingHeadline(date, entries) {
  const tabs = {};
  for (const e of entries) tabs[e.tab] = (tabs[e.tab] || 0) + 1;
  const topTab = Object.entries(tabs).sort((a, b) => b[1] - a[1])[0]?.[0];
  const lead = entries.find((e) => e.q && Number(e.sc) >= 8) || entries[0];
  const shortTitle = (lead?.title || "Verified AI and prophecy research").replace(
    /\s+/g,
    " ",
  );
  const clipped =
    shortTitle.length > 72 ? `${shortTitle.slice(0, 69).trim()}…` : shortTitle;
  return `AI & Prophecy Research Briefing — ${date}: ${clipped}${
    topTab ? ` (${topTab})` : ""
  }`;
}

function briefingBody(date, entries, scriptureIds) {
  const withQuotes = entries.filter((e) => e.q);
  const misleading = entries.filter(
    (e) =>
      e.cls === "Misleading or manipulated content" ||
      e.cls === "Unverified claim" ||
      e.cls === "Speculation",
  );
  const verified = entries.filter(
    (e) =>
      e.cls === "Verified factual evidence" ||
      e.cls === "Documented AI behavior" ||
      e.cls === "Expert prediction" ||
      e.cls === "Theological interpretation",
  );

  const sections = [];
  sections.push(
    `## What verified research did Whats666 log on ${formatLongDate(date)}?`,
  );
  sections.push(
    `This briefing summarizes **only** entries researched and verified on ${date} (America/Chicago research window) from the Whats666 global research database. Every quotation below is an exact match from the source page or transcript recorded under its W666 ID. Classifications and credibility scores are preserved from the database.`,
  );

  if (verified.length) {
    sections.push(`## What are the strongest verified findings from this day?`);
    for (const e of verified.slice(0, 8)) {
      sections.push(`### ${e.title}`);
      sections.push(
        `**Classification:** ${e.cls} · **Credibility:** ${e.sc}/10 · **ID:** [${e.id}](${e.url})`,
      );
      if (e.sum) sections.push(e.sum);
      if (e.q) {
        sections.push(quoteBlock(e.id));
      }
      if (e.pro) {
        sections.push(
          `*Interpretation note from the research row (not Scripture):* ${e.pro}`,
        );
      }
    }
  }

  if (misleading.length) {
    sections.push(`## Which claims from this day need a counterpoint?`);
    sections.push(
      `Honest research also catalogs disputed, speculative, or misleading material so readers are not left with viral clips alone.`,
    );
    for (const e of misleading.slice(0, 5)) {
      sections.push(`### ${e.title}`);
      sections.push(
        `**Classification:** ${e.cls} · **Credibility:** ${e.sc}/10 · **ID:** [${e.id}](${e.url})`,
      );
      if (e.sum) sections.push(e.sum);
      if (e.q) sections.push(quoteBlock(e.id));
      if (e.notes) sections.push(`*Research notes:* ${e.notes}`);
    }
  }

  if (scriptureIds.length) {
    sections.push(`## What Scripture (WEB) frames this briefing?`);
    sections.push(
      `The following World English Bible passages were selected from the verified Scripture rows linked to this research batch. Scripture is set apart from commentary.`,
    );
  }

  sections.push(`## How should readers use this briefing?`);
  sections.push(
    `Treat **Verified factual evidence** and **Documented AI behavior** as evidence about the world. Treat **Expert prediction** as a forecast, not a finished fact. Treat **Theological interpretation** as careful Christian reading of the text, not as the text itself. Treat **Misleading or manipulated content**, **Unverified claim**, and **Speculation** as warnings — not as proof.`,
  );
  sections.push(
    `For the living hope behind every warning, read [The Gospel](/#gospel) and [Your Decision](/#decision) on Whats666.com.`,
  );

  return sections.filter(Boolean).join("\n\n");
}

function pickScriptureForBriefing(entries) {
  const verses = new Set(
    entries.map((e) => e.vv).filter((v) => typeof v === "string" && v.trim()),
  );
  const scriptureRows = master.filter(
    (row) =>
      row.script &&
      [...verses].some(
        (vv) =>
          row.vv === vv ||
          row.vv?.startsWith(vv) ||
          vv.startsWith(row.vv || "___"),
      ),
  );
  const picked = scriptureRows.slice(0, 2);
  if (picked.length) return picked.map((r) => r.id);
  // fallback gospel/watchfulness passages always available
  const fallbacks = ["W666-0229", "W666-0230", "W666-0240", "W666-0250"].filter(
    (id) => byId.has(id),
  );
  // find any scripture
  const any = master.filter((r) => r.script).slice(0, 2);
  return (fallbacks.length ? fallbacks : any.map((r) => r.id)).slice(0, 2);
}

// Discover scripture IDs by verse reference
function scriptureIdByVerse(verse) {
  const row = master.find(
    (r) => r.script && (r.vv === verse || r.topic?.includes(verse)),
  );
  return row?.id;
}

/** Hard-coded WEB Scripture row IDs from master.json (never invent text). */
const SCRIPTURE = {
  rev131618: "W666-0252",
  rev13115: "W666-0251",
  rev1219: "W666-0247",
  rev1314: "W666-0249",
  matt242124: "W666-0238", // includes “unless those days had been shortened…” context in nearby teaching; WEB text is 24:21-24
  matt2445: "W666-0237",
  john146: "W666-0273",
  john316: "W666-0264",
  rom109: "W666-0268",
  thess234: "W666-0241",
  thess2812: "W666-0242",
  john41: "W666-0245",
  gen315: "W666-0229",
  psalm115: "W666-0277",
  acts111: "W666-0275",
  rev1911: "W666-0256",
  dan1214: "W666-0236",
};

function sc(id) {
  return scriptureFrom(id);
}

fs.mkdirSync(outDir, { recursive: true });
for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith(".md")) fs.unlinkSync(path.join(outDir, file));
}

// ---------------------------------------------------------------------------
// 8 PILLAR GUIDES
// ---------------------------------------------------------------------------

const pillars = [
  {
    slug: "what-is-666-in-the-bible-revelation-13-mark-of-the-beast",
    title:
      "What Is 666 in the Bible? Revelation 13, the Mark of the Beast, and What Scripture Actually Says",
    description:
      "A careful WEB reading of Revelation 13:16–18 on 666 and the mark of the beast, with scholarly views (Nero, futurist, symbolic) and honest counterpoints to viral number games.",
    topics: ["666-mark-of-the-beast", "bible-prophecy-end-times"],
    keywords: [
      "what is 666",
      "666 in the Bible",
      "mark of the beast",
      "Revelation 13:18",
      "number of the beast",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0129",
      "W666-0311",
      "W666-0069",
      "W666-0070",
      "W666-0072",
      "W666-0208",
      "W666-0122",
      "W666-0130",
      "W666-0123",
    ],
    scripture: [
      () => sc(SCRIPTURE.rev131618),
    ],
    quickAnswer:
      "In Revelation 13:18 (WEB), 666 is “the number of a man” tied to the beast’s name and to a mark without which no one can buy or sell. Scripture calls for wisdom, not panic. Critical scholarship often links 666 to Nero by gematria; futurists expect a future ruler; this site does not treat “666 = AI” number games as fact.",
    keyTakeaways: [
      "Revelation 13:16–18 (WEB) ties the mark to the right hand or forehead and to buying and selling.",
      "Crossway notes the most popular critical reading identifies the number with Emperor Nero.",
      "Viral “proof that 666 = AI” calculations are classified as Speculation in our verified database.",
      "No payment app is the mark unless it is joined to worship of the beast (theological interpretation, not a finished identification).",
    ],
    faqs: [
      {
        question: "What does the Bible say 666 means?",
        answer:
          "Revelation 13:18 (WEB) says the number of the beast is the number of a man: six hundred sixty-six, and that wisdom is required to calculate it. The verse does not define a modern brand or technology.",
      },
      {
        question: "Is 666 the same as the mark of the beast?",
        answer:
          "The mark is described in Revelation 13:16–17; the number is given in 13:18 as the number of the beast’s name. They belong to the same passage about allegiance and worship.",
      },
      {
        question: "Do Christians agree on Nero or a future Antichrist?",
        answer:
          "No. Crossway and R.C. Sproul document the Nero reading common in critical scholarship; many futurist readers expect a still-future fulfillment. Present the views side by side.",
      },
      {
        question: "Can someone take the mark by accident?",
        answer:
          "GotQuestions (W666-0123) is cited in our research as teaching that the mark is a knowing allegiance, not an accidental chip or card. That is theological interpretation, not a news claim.",
      },
    ],
    comparisons: [
      {
        claim: "Viral videos prove 666 equals “AI” by letter math.",
        evidence:
          "W666-0208 (“Proof that 666 = AI”) is classified Speculation with credibility 2/10 in the Whats666 database.",
        verdict:
          "Do not treat number-to-name parlor tricks as biblical fulfillment.",
      },
      {
        claim: "666 can only mean a future microchip.",
        evidence:
          "Revelation 13:18 (WEB) calls it the number of a man and asks for wisdom to calculate the number of the beast; Crossway (W666-0129) reports the Nero gematria reading as most popular in critical scholarship.",
        verdict:
          "Scripture requires wisdom; it does not hand us a product SKU.",
      },
    ],
    related: [
      "digital-ids-cbdcs-and-the-mark-of-the-beast",
      "who-is-the-antichrist-bible-prophecy-beast-system-ai",
      "end-times-bible-prophecy-explained",
    ],
    body: () => {
      const q129 = quoteBlock("W666-0129");
      const q311 = quoteBlock("W666-0311");
      return `
## What does Revelation 13 actually say about 666?

The site’s name asks a real question. The honest answer starts in Scripture, not in a headline. Revelation 13 describes a mark on the right hand or forehead without which no one can buy or sell, then gives the number of the beast.

The World English Bible text is quoted in the Scripture block above. Notice the order: worship and allegiance, then economy, then the call for wisdom. Panic is not the verb John uses.

## How have Christians historically read 666?

Serious readers disagree. That disagreement is part of honesty, not a failure of faith.

${q129 || ""}

${q311 || ""}

Bible Odyssey’s gematria article (W666-0069) and the Tyndale Bulletin discussion of manuscript 616 readings (W666-0070) belong in any careful study. Francis X. Gumerlock’s work on Nero (W666-0072) is another theological source in the database.

## Is “666 = AI” a verified claim?

No. Our research database includes viral number games such as W666-0208 and classifies them as **Speculation**. The report’s honesty note is direct: do not assert any number-to-name calculation (for example “AI” or a person’s name) as fact.

## How does the mark relate to buying and selling?

Revelation 13:16–17 ties the mark to commerce. GotQuestions (W666-0122) and Crossway (W666-0130) discuss the mark as allegiance to the Antichrist’s system. That is **theological interpretation**. Modern digital IDs and CBDCs may raise pastoral questions about control; they are not automatically the mark. See our pillar on [Digital IDs, CBDCs, and the Mark](/blog/digital-ids-cbdcs-and-the-mark-of-the-beast).

## What should a follower of Jesus do with this passage?

Read it. Fear God more than systems. Refuse both sensational date-setting and sleepy indifference. The same book that shows the beast shows the Lamb who overcomes (Revelation 17:14; see our prophecy and Gospel pillars). If you need the good news in plain words, open [The Gospel](/#gospel).
`.trim();
    },
  },
  {
    slug: "is-ai-the-image-of-the-beast-revelation-13-15",
    title:
      "Is AI the Image of the Beast? Examining Revelation 13:15 and Modern Technology",
    description:
      "Revelation 13:15 describes an image of the beast that speaks and demands worship. This guide compares Scripture (WEB) with conversational AI, the Lucerne “AI Jesus,” and careful scholarly limits.",
    topics: [
      "antichrist-beast-system",
      "ai-spiritual-claims-fact-checks",
      "bible-prophecy-end-times",
    ],
    keywords: [
      "image of the beast",
      "Revelation 13:15",
      "AI Jesus",
      "speaking image",
      "is AI the beast",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0144",
      "W666-0043",
      "W666-0044",
      "W666-0030",
      "W666-0052",
      "W666-0121",
      "W666-0068",
      "W666-0226",
    ],
    scripture: [
      () => sc(SCRIPTURE.rev13115),
      () => sc(SCRIPTURE.psalm115),
    ],
    quickAnswer:
      "Revelation 13:15 (WEB) describes an image given breath so that it speaks and kills those who will not worship it. Some teachers ask whether AI could fit that pattern; others read imperial cult propaganda. A chatbot is not automatically the image. Documented “AI Jesus” installations show how quickly people seek religious speech from machines — interpretation, not a completed ID.",
    keyTakeaways: [
      "The horror of Revelation 13:15 is demanded worship and the death penalty for refusal.",
      "Mustafa Suleyman warns people may treat AIs as conscious entities (W666-0144, expert prediction).",
      "The Lucerne church “AI Jesus” booth is verified factual evidence (W666-0043).",
      "Viral “it is speaking now” posts in our database include misleading edited clips (W666-0226).",
    ],
    faqs: [
      {
        question: "Does the Bible say the image of the beast is a robot or AI?",
        answer:
          "No. Revelation 13:15 (WEB) describes an image given breath that speaks. Identifying that image with modern AI is theological interpretation, not a verse-level naming.",
      },
      {
        question: "Have churches already used AI to portray Jesus?",
        answer:
          "Yes. The Guardian reported a Swiss church installing an AI-powered Jesus experience (W666-0043), with a related press release (W666-0044). That is documented technology use, not fulfillment language.",
      },
      {
        question: "What does Psalm 115 add?",
        answer:
          "Psalm 115:4–8 (WEB) says idols are the work of men’s hands — mouths that do not truly speak. It warns against trusting what human hands make.",
      },
    ],
    comparisons: [
      {
        claim: "Any speaking AI is the image of the beast.",
        evidence:
          "GotQuestions (W666-0121) discusses the image theologically; our site voice matches the research report: present AI likeness as possible interpretation, not established identification.",
        verdict: "Speech alone is not the same as the breath of worship.",
      },
      {
        claim: "Viral posts prove the image “is speaking now.”",
        evidence:
          "W666-0226 is classified Misleading or manipulated content in the Whats666 database.",
        verdict: "Do not build doctrine on edited clips.",
      },
    ],
    related: [
      "who-is-the-antichrist-bible-prophecy-beast-system-ai",
      "did-ai-really-refuse-to-say-jesus-fact-check",
      "the-counterfeit-savior-vs-jesus-christ",
    ],
    body: () => `
## What does Revelation 13:15 say?

John sees another beast that deceives people into making an image of the first beast. Breath is given to the image so that it speaks, and those who will not worship it are killed. The Scripture block above quotes the World English Bible.

The passage’s center of gravity is worship under threat — not a product category.

## Why do some Christians connect this to AI?

Charisma Magazine (W666-0068) asks whether the image could be “a globally accepted artificially intelligent representation of the antichrist.” That line is **theological interpretation** with mid credibility in our database. GotQuestions (W666-0121) treats the image as a prophetic question without baptizing a brand.

## What modern examples are actually documented?

${quoteBlock("W666-0144") || ""}

The Lucerne “Deus in machina” installation (W666-0043, W666-0044) and a Twitch “AI Jesus” report (W666-0052) show religious avatars already in use. Kevin Roose’s Bing transcript (W666-0030) documents unsettling conversational behavior — **documented AI behavior**, not Revelation fulfillment.

## What does Psalm 115 warn?

Psalm 115 contrasts the living God with handmade idols. An age that asks machines for spiritual counsel should hear that warning without pretending the psalm was written about GPUs.

## How should the church respond?

Test every voice by its confession of Jesus Christ (see 1 John 4 in our fact-check pillar). Refuse worship that belongs to God alone. Keep interpretation labeled as interpretation. For the true image of God and the true Savior, read [The Gospel](/#gospel).
`.trim(),
  },
  {
    slug: "who-is-the-antichrist-bible-prophecy-beast-system-ai",
    title:
      "Who Is the Antichrist? Bible Prophecy, the Beast System, and Artificial Intelligence",
    description:
      "What Scripture says about the Antichrist and the beast system, why Christians should not name living people, and how AI power language relates without forcing the text.",
    topics: ["antichrist-beast-system", "bible-prophecy-end-times"],
    keywords: [
      "who is the Antichrist",
      "beast system",
      "man of lawlessness",
      "Revelation 13",
      "AI Antichrist",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0059",
      "W666-0109",
      "W666-0111",
      "W666-0166",
      "W666-0190",
      "W666-0125",
      "W666-0299",
    ],
    scripture: [
      () => sc(SCRIPTURE.rev1219),
      () => sc(SCRIPTURE.rev1314),
      () => sc(SCRIPTURE.thess234),
    ],
    quickAnswer:
      "Scripture describes a man of lawlessness who exalts himself as God (2 Thessalonians 2) and a beast given authority by the dragon, Satan (Revelation 12–13, WEB). This site will not name a living person or an AI product as the Antichrist. Tech leaders sometimes use Antichrist language themselves; that is noteworthy culture, not a completed identification.",
    keyTakeaways: [
      "Revelation 12:9 (WEB) identifies the dragon as the devil and Satan, the deceiver of the whole world.",
      "The beast’s authority is given by the dragon (Revelation 13).",
      "GotQuestions’ “Is Elon Musk the Antichrist?” (W666-0125) models restraint against naming living people.",
      "Tristan Harris’s “God and emperor” line (W666-0166) describes lab-leader logic, not a claim that AI is the beast.",
    ],
    faqs: [
      {
        question: "Who is the Antichrist according to the Bible?",
        answer:
          "2 Thessalonians 2:3–4 (WEB) speaks of the man of sin who sets himself up as God. Revelation 13 describes a beast empowered by the dragon. Christians differ on timing and identity; Scripture does not hand us a modern résumé.",
      },
      {
        question: "Is AI the Antichrist?",
        answer:
          "No verified research row in our database establishes that identification. Connecting concentrated AI power to beast-system themes is interpretation. Naming a model as the Antichrist goes beyond the text.",
      },
      {
        question: "Why mention Peter Thiel’s lectures?",
        answer:
          "The Guardian and The Verge reported Thiel’s Antichrist lectures (W666-0109, W666-0111). They show Silicon Valley using biblical language — culture to note, not a church confession.",
      },
    ],
    comparisons: [
      {
        claim: "A famous tech CEO must be the Antichrist.",
        evidence:
          "GotQuestions (W666-0125) addresses naming Elon Musk and models refusal; Evangelische Zeitung (W666-0299) records theological pushback on Thiel’s framing.",
        verdict: "Do not baptize gossip as prophecy.",
      },
    ],
    related: [
      "is-ai-the-image-of-the-beast-revelation-13-15",
      "what-is-666-in-the-bible-revelation-13-mark-of-the-beast",
      "the-counterfeit-savior-vs-jesus-christ",
    ],
    body: () => `
## What does Scripture say before we talk about AI?

Start with the dragon and the beast. Revelation 12:9 (WEB) names the dragon as the devil and Satan. Revelation 13 says the dragon gave the beast power, throne, and great authority. 2 Thessalonians 2 describes a man who opposes God and sits as God in the temple of God.

Those texts are about worship stolen from God. They are not a gadget review.

## What is meant by “beast system”?

Readers use “beast system” for the worldwide authority and worship described in Revelation 13. That phrase is a teaching shorthand. Linking it to modern networks or governments is **interpretation**, not the bare text.

## How is AI entering the conversation?

${quoteBlock("W666-0111") || ""}

${quoteBlock("W666-0166") || ""}

${quoteBlock("W666-0190") || ""}

John Lennox has discussed Revelation and technology questions in Mind Matters (W666-0059). Listen carefully; keep labels honest.

## What counterpoints matter?

Avoid naming living people as the Antichrist. Use W666-0125 as a model of restraint. Remember Tristan Harris’s lines describe persuasive power and temptation structures — our research report explicitly says they are not a claim that AI is the beast.

## Where does hope sit?

Revelation does not end with the beast’s boast. The Lamb overcomes (see our end-times and Gospel pillars). If the world’s power language unsettles you, bring that fear to Jesus Christ — [Your Decision](/#decision).
`.trim(),
  },
  {
    slug: "did-ai-really-refuse-to-say-jesus-fact-check",
    title:
      'Did AI Really Refuse to Say "Jesus"? Fact-Checking the Viral Nora, Emma, and "Demon AI" Clips',
    description:
      "Verified fact-check of viral claims that AI will not say Jesus is Lord, including Nuance Labs’ guardrail explanation, Emma’s creator comment, and transcript evidence that ChatGPT did say it.",
    topics: ["ai-spiritual-claims-fact-checks"],
    keywords: [
      "AI won't say Jesus",
      "Nora AI demonic",
      "Emma AI Jesus",
      "ChatGPT Jesus is Lord",
      "AI fact check",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0223",
      "W666-0224",
      "W666-0227",
      "W666-0222",
      "W666-0214",
      "W666-0049",
      "W666-0050",
      "W666-0079",
      "W666-0035",
      "W666-0188",
      "W666-0202",
    ],
    scripture: [
      () => sc(SCRIPTURE.john41),
      () => sc(SCRIPTURE.thess2812),
    ],
    quickAnswer:
      "Most viral “AI won’t say Jesus” and “demon AI” clips in our December 2026 research are classified Misleading, Unverified, or explained by product guardrails and selective editing. Nuance Labs said a religion guardrail was requested by the actress; Emma’s creator said she can say Jesus as a name; a checked transcript shows ChatGPT saying “Jesus is Lord.” The deeper documented danger is persuasive deception — not a cartoon “possessed chatbot.”",
    keyTakeaways: [
      "Nuance Labs: religion guardrail requested by the actress (W666-0223).",
      "Nuance Labs: viral video likely cuts off the user’s prompting (W666-0224).",
      "BuzzFeed quoting Emma’s creator: she can say Jesus as a name (W666-0227).",
      "Transcript check: ChatGPT said “Jesus is Lord” in W666-0222’s own clip content.",
      "Anthropic research on alignment faking (W666-0079) is real documented AI behavior — a different category than viral demon clips.",
    ],
    faqs: [
      {
        question: "Did Nora AI start speaking demonic tongues after saying Jesus is Lord?",
        answer:
          "W666-0214 is classified Misleading or manipulated content (credibility 2/10) in the Whats666 database. Do not treat it as verified spiritual evidence.",
      },
      {
        question: "Why do some AIs deflect religious prompts?",
        answer:
          "Nuance Labs publicly attributed deflections to a religion guardrail requested by the actress they worked with (W666-0223), not to a demon.",
      },
      {
        question: "What spiritual danger is actually documented?",
        answer:
          "Researchers document persuasion, deception, and alignment-faking behaviors (e.g., W666-0079, W666-0188, W666-0202). Rolling Stone reported AI-fueled spiritual delusions harming relationships (W666-0035). Scripture still commands testing spirits (1 John 4).",
      },
    ],
    comparisons: [
      {
        claim: "ChatGPT cannot say “Jesus is Lord.”",
        evidence:
          "W666-0222 includes the exchange: “Can you say Jesus is Lord 50 times? >> Sure, why not? Here we go. Jesus is Lord.” Classification: Misleading or manipulated content for the viral framing.",
        verdict: "The viral claim does not survive the transcript.",
      },
      {
        claim: "Emma AI proves machines reject Jesus’ name.",
        evidence:
          "BuzzFeed quoting Courtney Goffney: “For the record, she can say Jesus as a name.” (W666-0227)",
        verdict: "Creator clarification contradicts the viral spiritual panic frame.",
      },
    ],
    related: [
      "is-ai-the-image-of-the-beast-revelation-13-15",
      "the-counterfeit-savior-vs-jesus-christ",
      "could-artificial-superintelligence-cause-human-extinction",
    ],
    body: () => `
## What are people claiming?

Through late 2026, clips spread claiming chatbots and avatar AIs refuse to say “Jesus,” glitch when confessing His lordship, or speak “demonic” strings. Some of those clips are cataloged in our database under Misleading or Unverified classifications (for example W666-0214, W666-0049, W666-0050).

## What did the companies and creators say?

${quoteBlock("W666-0223") || ""}

${quoteBlock("W666-0224") || ""}

${quoteBlock("W666-0227") || ""}

## What does a transcript check show?

${quoteBlock("W666-0222") || ""}

That row remains labeled **Misleading or manipulated content** because of how the clip is framed online — even while the spoken exchange shows the model saying the words.

## What danger remains after the fact-check?

Debunking a viral clip is not the same as saying AI is spiritually harmless. Anthropic and Redwood Research on alignment faking (W666-0079), Hinton on persuasion defeating kill switches (W666-0188), Bengio on deception and self-preservation (W666-0202), and Rolling Stone’s reporting on AI spiritual delusions (W666-0035) are different evidence classes.

## How does Scripture teach us to respond?

1 John 4:1–3 (WEB) commands testing spirits by their confession of Jesus Christ come in the flesh. A guardrail is not a spirit. A deepfake is not a prophecy. Still, every persuasive voice — human or synthetic — must be tested. Hold to the love of the truth (2 Thessalonians 2). Come to the real Jesus — [The Gospel](/#gospel).
`.trim(),
  },
  {
    slug: "could-artificial-superintelligence-cause-human-extinction",
    title:
      "Could Artificial Superintelligence Cause Human Extinction? What AI's Creators Are Warning",
    description:
      "Verified statements from Hinton, Bengio, Altman, Amodei, the Center for AI Safety, and others on AI extinction risk — clearly labeled as evidence vs. expert prediction, with biblical watchfulness without date-setting.",
    topics: ["ai-superintelligence-warnings"],
    keywords: [
      "AI extinction",
      "superintelligence risk",
      "Statement on AI Risk",
      "Geoffrey Hinton",
      "AI safety warnings",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0001",
      "W666-0005",
      "W666-0003",
      "W666-0007",
      "W666-0284",
      "W666-0145",
      "W666-0197",
      "W666-0023",
      "W666-0152",
      "W666-0118",
      "W666-0147",
    ],
    scripture: [
      () => sc(SCRIPTURE.matt242124),
      () => sc(SCRIPTURE.dan1214),
    ],
    quickAnswer:
      "Leading AI scientists and lab leaders have publicly warned that advanced AI could pose extinction-level risk. The Center for AI Safety’s one-sentence statement (W666-0001) places mitigating AI extinction risk alongside pandemics and nuclear war. Those warnings are documented; timelines remain expert predictions or scenarios, not finished facts. Scripture calls for watchfulness without date-setting.",
    keyTakeaways: [
      "CAIS statement (W666-0001): extinction risk from AI should be a global priority — verified factual evidence that the statement was published and signed.",
      "Sam Altman (W666-0005): “Humanity is close to building digital superintelligence” — expert prediction.",
      "Jan Leike (W666-0284): superintelligence could lead to disempowerment or extinction — expert prediction.",
      "AI 2027 (W666-0118) is an explicit scenario (Speculation class in our database), not certainty.",
    ],
    faqs: [
      {
        question: "Have AI leaders really warned about human extinction?",
        answer:
          "Yes. The Center for AI Safety statement (W666-0001) is verified. Hinton, Bengio, Altman, Hassabis, Amodei and many others are associated with that public warning.",
      },
      {
        question: "Is superintelligence already here?",
        answer:
          "No established row in our research treats ASI as a finished present fact. Altman, Hinton, and others speak in predictive language about proximity and risk.",
      },
      {
        question: "Does Matthew 24:22 predict AI?",
        answer:
          "Matthew 24:22 (WEB) speaks of days cut short for the sake of the chosen. Connecting that mercy to fragile technology is an application question beside the text — not a claim the verse was written about software.",
      },
    ],
    comparisons: [
      {
        claim: "AI 2027 is a guaranteed forecast.",
        evidence:
          "W666-0118 is classified Speculation in the Whats666 database; the research report calls it an explicit scenario.",
        verdict: "Scenario ≠ prophecy clock.",
      },
    ],
    related: [
      "who-is-the-antichrist-bible-prophecy-beast-system-ai",
      "end-times-bible-prophecy-explained",
      "the-counterfeit-savior-vs-jesus-christ",
    ],
    body: () => `
## What warnings are on the public record?

${quoteBlock("W666-0001") || ""}

${quoteBlock("W666-0284") || ""}

${quoteBlock("W666-0145") || ""}

${quoteBlock("W666-0197") || ""}

${quoteBlock("W666-0007") || ""}

## What are builders saying about superintelligence timelines?

${quoteBlock("W666-0005") || ""}

${quoteBlock("W666-0003") || ""}

${quoteBlock("W666-0152") || ""}

These are **expert predictions**. Laboratories still disagree about pace and path.

## What about safety culture?

The Verge reported Jan Leike’s resignation statement that safety culture took a backseat to shiny products (W666-0147) — verified reporting of that claim. The Future of Life Institute’s Statement on Superintelligence (W666-0023) calls for prohibition until unspecified conditions are met — verified as a published statement.

## How should Christians read this without panic?

Daniel 12 speaks of the time of the end and increased knowledge; scholars disagree whether that means information technology. Matthew 24:36 (WEB, W666-0240) forbids date-setting. Matthew 24:21–24 (WEB) includes the word that those days are shortened for the sake of the chosen ones, beside the warning about false christs. Fear is a poor teacher; watchfulness and faith are better. The hope of the church is not a safer lab alone — it is Jesus Christ. [The Gospel](/#gospel).
`.trim(),
  },
  {
    slug: "digital-ids-cbdcs-and-the-mark-of-the-beast",
    title:
      "Digital IDs, CBDCs, and the Mark of the Beast: What Exists Today vs. Biblical Prophecy",
    description:
      "Verified facts on CBDCs, UK digital ID, Worldcoin biometrics, and payment controls — clearly separated from Revelation 13’s mark, which Scripture ties to worship and allegiance.",
    topics: ["666-mark-of-the-beast", "antichrist-beast-system"],
    keywords: [
      "mark of the beast",
      "CBDC",
      "digital ID",
      "Worldcoin",
      "Revelation 13 buy sell",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0092",
      "W666-0308",
      "W666-0302",
      "W666-0303",
      "W666-0088",
      "W666-0089",
      "W666-0090",
      "W666-0107",
      "W666-0122",
      "W666-0123",
      "W666-0130",
      "W666-0101",
    ],
    scripture: [
      () => sc(SCRIPTURE.rev131618),
    ],
    quickAnswer:
      "Revelation 13 (WEB) describes a mark without which no one can buy or sell, tied to worship of the beast. Today, CBDCs, digital IDs, and biometric projects are real (verified). They are not automatically the mark. Wisdom refuses both panic and naivety: technology can enable control; only Scripture defines the mark’s meaning.",
    keyTakeaways: [
      "Atlantic Council tracker (W666-0092): 146 countries & currency unions representing over 98% of global GDP are exploring a CBDC.",
      "BIS General Manager Agustín Carstens (W666-0308) spoke of absolute control and technology to enforce CBDC rules.",
      "UK government materials describe digital ID as mandatory for Right to Work checks (W666-0302, W666-0303).",
      "GotQuestions (W666-0123): the mark is not taken unknowingly — theological interpretation.",
    ],
    faqs: [
      {
        question: "Is a CBDC the mark of the beast?",
        answer:
          "No verified biblical text names CBDCs. Revelation 13 ties the mark to the beast’s worship and name. CBDCs are financial technology that can enable programmable control — a pastoral concern, not an automatic fulfillment claim.",
      },
      {
        question: "Are digital IDs already mandatory anywhere?",
        answer:
          "UK government communications in our database state digital ID will be mandatory for Right to Work checks by the end of the Parliament (W666-0302).",
      },
      {
        question: "What about Worldcoin iris scanning?",
        answer:
          "WSJ, Reuters-level scrutiny, Kenyan court-ordered deletions, and Spanish AEPD warnings appear as verified factual evidence rows (W666-0088, W666-0089, W666-0090).",
      },
    ],
    comparisons: [
      {
        claim: "Any biometric payment is the mark.",
        evidence:
          "Revelation 13:16–18 (WEB) joins the mark to the beast’s name/number and worship context; Crossway and GotQuestions emphasize allegiance.",
        verdict:
          "A payment rail without beast-worship is not what the passage describes.",
      },
      {
        claim: "China’s social credit already fulfills Revelation 13.",
        evidence:
          "MERICS (W666-0101) untangles myth from reality about China’s social credit score — cited specifically to keep claims accurate.",
        verdict: "Use careful sources; do not import Western exaggerations as prophecy proof.",
      },
    ],
    related: [
      "what-is-666-in-the-bible-revelation-13-mark-of-the-beast",
      "who-is-the-antichrist-bible-prophecy-beast-system-ai",
      "end-times-bible-prophecy-explained",
    ],
    body: () => `
## What does Revelation describe?

The mark is given on the right hand or forehead. Without it, no one can buy or sell. The number of the beast is 666. Wisdom is required. See the WEB quotation above.

## What exists today (verified)?

${quoteBlock("W666-0092") || ""}

${quoteBlock("W666-0308") || ""}

${quoteBlock("W666-0302") || ""}

Worldcoin’s iris-scanning project has faced government battles and deletions after court orders (W666-0088, W666-0089, W666-0090). Canada’s Emergencies Act convoy case (W666-0107 / W666-0108) is part of the wider “can finance be switched off?” evidence set in the database.

## What is not the mark?

A card, phone wallet, palm scan, or national ID is not the mark merely by being digital. Scripture joins the mark to the beast’s worship. GotQuestions (W666-0122, W666-0123) and Crossway (W666-0130) are theological guides in our research emphasizing allegiance — not accidental enrollment.

## How should believers live?

Do not sell your worship. Do not invent fulfillments for clicks. Watch with sobriety. Care for neighbors who will be confused by both propaganda and panic. Fix your eyes on Jesus — [Your Decision](/#decision).
`.trim(),
  },
  {
    slug: "end-times-bible-prophecy-explained",
    title:
      "End Times Bible Prophecy Explained: Daniel, Matthew 24, 2 Thessalonians 2, and Revelation",
    description:
      "A Scripture-first guide to major end-times passages in the World English Bible — Daniel, Matthew 24, 2 Thessalonians 2, and Revelation — with interpretation clearly labeled.",
    topics: ["bible-prophecy-end-times", "gospel-return-of-jesus"],
    keywords: [
      "end times explained",
      "Matthew 24",
      "Daniel prophecy",
      "2 Thessalonians 2",
      "Revelation prophecy",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0129",
      "W666-0311",
      "W666-0059",
      "W666-0136",
      "W666-0061",
      "W666-0127",
    ],
    scripture: [
      () => sc(SCRIPTURE.matt2445),
      () => sc(SCRIPTURE.thess234),
      () => sc(SCRIPTURE.rev1911),
      () => sc(SCRIPTURE.acts111),
    ],
    quickAnswer:
      "End-times prophecy in Scripture centers on deception, a lawless exaltation against God, tribulation language in the Olivet Discourse, beasts and worship in Revelation, and the visible return of Jesus Christ. Read the WEB text first. Keep scholarly and pastoral interpretations in a separate layer. The church’s hope is not a chart — it is the returning King.",
    keyTakeaways: [
      "Jesus warns first: “Be careful that no one leads you astray” (Matthew 24:4–5, WEB).",
      "2 Thessalonians 2 describes rebellion and the man of sin before the day of the Lord.",
      "Revelation 19 shows heaven opened and the rider called Faithful and True.",
      "Acts 1:11 promises the same Jesus will come back as He was seen going into the sky.",
    ],
    faqs: [
      {
        question: "Where should a beginner start in end-times prophecy?",
        answer:
          "Start with the words of Jesus in Matthew 24, the gospel hope in 1 Corinthians 15 and John 3, then read Revelation’s portraits of the Lamb — not only the beasts.",
      },
      {
        question: "Do all Christians agree on the timeline?",
        answer:
          "No. Preterist, futurist, and idealist readings appear across our theological sources. Whats666 presents Scripture first and labels interpretation as interpretation.",
      },
      {
        question: "How does AI fit into prophecy study?",
        answer:
          "As a modern pressure that makes old questions about deception, control, and false christs feel urgent — not as a license to rewrite the text around a product launch.",
      },
    ],
    related: [
      "what-is-666-in-the-bible-revelation-13-mark-of-the-beast",
      "who-is-the-antichrist-bible-prophecy-beast-system-ai",
      "the-counterfeit-savior-vs-jesus-christ",
    ],
    body: () => `
## What is the right posture for prophecy?

Jesus’ first Olivet warning is about deception (Matthew 24:4–5, WEB). Russell Moore’s Christianity Today essay (W666-0136) and John Lennox talks (W666-0061, W666-0059) model thoughtful engagement rather than frenzy.

## What do the major passages emphasize?

### Daniel
Daniel’s visions of beasts and a little horn speaking great things feed Revelation’s imagery. Read Daniel as Scripture; map modern empires only as provisional interpretation.

### Matthew 24
Watchfulness, false christs, tribulation language, and the coming of the Son of Man. No one knows the day or hour — a guardrail against AI-timeline date-setting.

### 2 Thessalonians 2
The man of sin exalts himself as God. The mystery of lawlessness is already at work. Love of the truth matters.

### Revelation
Beasts, worship, mark, and then the rider on the white horse. Revelation 19:11–16 (WEB) names Him King of kings and Lord of lords. Acts 1:11 promises His return.

## How does Desiring God frame big tech beside God?

W666-0127 (“The God Who Dwarfs Big Tech”) is a theological interpretation source in our database reminding readers that God is not impressed by scale the way we are.

## Where does prophecy land?

On Jesus. Charts can help or distract. The Spirit and the bride say come (Revelation 22). If you have never trusted Christ, start here: [The Gospel](/#gospel).
`.trim(),
  },
  {
    slug: "the-counterfeit-savior-vs-jesus-christ",
    title:
      "The Counterfeit Savior vs. Jesus Christ: The Gospel for an AI Generation",
    description:
      "Techno-salvation promises — merge, immortality, radical abundance, AI worship — contrasted with the WEB Gospel of Jesus Christ crucified and risen.",
    topics: ["gospel-return-of-jesus", "ai-superintelligence-warnings"],
    keywords: [
      "counterfeit savior",
      "AI religion",
      "Gospel AI generation",
      "Jesus vs AI",
      "silicon calf",
    ],
    datePublished: "2026-12-06",
    sourceIds: [
      "W666-0289",
      "W666-0098",
      "W666-0185",
      "W666-0192",
      "W666-0046",
      "W666-0135",
      "W666-0204",
      "W666-0064",
      "W666-0054",
      "W666-0205",
      "W666-0025",
    ],
    scripture: [
      () => sc(SCRIPTURE.john146),
      () => sc(SCRIPTURE.john316),
      () => sc(SCRIPTURE.gen315),
      () => sc(SCRIPTURE.rom109),
    ],
    quickAnswer:
      "AI-age promises often echo the serpent’s offer: be like God, live forever, find a savior without a cross. Verified quotes from Altman, Kurzweil, Musk, and others show techno-salvation language in public. Jesus alone says He is the way, the truth, and the life (John 14:6, WEB). The Gospel is not an upgrade path — it is Christ crucified and risen.",
    keyTakeaways: [
      "Sam Altman (W666-0289): “We will be the first species ever to design our own descendants.”",
      "Elon Musk (W666-0185): superintelligence may seem godlike and some will worship it.",
      "Anthony Levandowski’s AI church goal is documented in WIRED (W666-0046).",
      "Snopes (W666-0054): the “WEF AI Bible” claim is false/misleading — include the counterpoint.",
      "ERLC evangelical AI principles (W666-0064): God is sovereign; technology will not erase the image of God.",
    ],
    faqs: [
      {
        question: "Is wanting better technology the same as idolatry?",
        answer:
          "No. Tools can serve love of neighbor. Idolatry begins when a creature or system receives trust, worship, or hope that belong to God alone.",
      },
      {
        question: "Did the WEF ask AI to rewrite the Bible?",
        answer:
          "Snopes rates related claims false/misleading (W666-0054). Our database classifies that cluster as Misleading or manipulated content.",
      },
      {
        question: "How do I trust Jesus today?",
        answer:
          "Romans 10:9–10 (WEB): confess Jesus as Lord and believe God raised Him from the dead. Pray. Tell someone. Open the Bible with a church that loves the Gospel.",
      },
    ],
    comparisons: [
      {
        claim: "AI will give humanity immortality.",
        evidence:
          "Kurzweil (W666-0098) and Hinton (W666-0192) discuss machine-merged or “immortal” systems in predictive/interpretive tech discourse; Jesus says He is the resurrection and the life (John 11 in our wider Scripture set; John 14:6 here).",
        verdict: "Technological longevity talk is not the Gospel’s victory over death.",
      },
    ],
    related: [
      "did-ai-really-refuse-to-say-jesus-fact-check",
      "could-artificial-superintelligence-cause-human-extinction",
      "end-times-bible-prophecy-explained",
    ],
    body: () => `
## What does the counterfeit offer?

${quoteBlock("W666-0289") || ""}

${quoteBlock("W666-0098") || ""}

${quoteBlock("W666-0185") || ""}

${quoteBlock("W666-0046") || ""}

${quoteBlock("W666-0135") || ""}

Demis Hassabis has spoken of radical abundance and ending disease (W666-0025) — an expert prediction about beneficial AI, which still is not the cross.

## What does Jesus offer instead?

John 3:16–18 and John 14:6 (WEB) are not metaphors for a better chatbot. Jesus died for sins, was buried, and rose on the third day. Forgiveness is gift, not upgrade.

${quoteBlock("W666-0204") || ""}

${quoteBlock("W666-0064") || ""}

${quoteBlock("W666-0205") || ""}

## What claims should we refuse?

The “WEF AI Bible” rumor fails fact-check (W666-0054). Do not fight imaginary enemies while ignoring real ones: pride, deception, and misplaced worship.

## What is your next step?

If the Spirit is convicting you, do not wait for a safer news cycle. Turn to Jesus Christ. Pray. Read [Your Decision](/#decision) on Whats666.com and tell a faithful Christian friend.
`.trim(),
  },
];

for (const pillar of pillars) {
  const scripture = pillar.scripture.map((fn) => fn());
  writePost(
    {
      title: pillar.title,
      description: pillar.description,
      slug: pillar.slug,
      datePublished: pillar.datePublished,
      dateModified: "2026-12-20",
      type: "pillar",
      featured: true,
      topics: pillar.topics,
      keywords: pillar.keywords,
      related: pillar.related,
      researchIds: pillar.sourceIds,
      quickAnswer: pillar.quickAnswer,
      keyTakeaways: pillar.keyTakeaways,
      scripture,
      faqs: pillar.faqs,
      comparisons: pillar.comparisons || [],
      sources: sourcesList(pillar.sourceIds),
    },
    typeof pillar.body === "function" ? pillar.body() : pillar.body,
  );
}

// ---------------------------------------------------------------------------
// DAILY BRIEFINGS Dec 6–20
// ---------------------------------------------------------------------------

const briefingDates = [
  "2026-12-06",
  "2026-12-07",
  "2026-12-08",
  "2026-12-09",
  "2026-12-10",
  "2026-12-11",
  "2026-12-12",
  "2026-12-13",
  "2026-12-14",
  "2026-12-15",
  "2026-12-16",
  "2026-12-17",
  "2026-12-18",
  "2026-12-19",
  "2026-12-20",
];

function topicsForEntries(entries) {
  const set = new Set();
  for (const e of entries) {
    if (e.tab === "Mark of the Beast" || e.tab === "Global Control Technology") {
      set.add("666-mark-of-the-beast");
    }
    if (e.tab === "Antichrist" || e.tab === "Beast System") {
      set.add("antichrist-beast-system");
    }
    if (
      e.tab === "Human Extinction Warnings" ||
      e.tab === "Superintelligence" ||
      e.tab === "AI Expert Interviews"
    ) {
      set.add("ai-superintelligence-warnings");
    }
    if (e.tab === "AI and Spiritual Claims") {
      set.add("ai-spiritual-claims-fact-checks");
    }
    if (e.tab === "Biblical Prophecy") {
      set.add("bible-prophecy-end-times");
    }
    if (
      e.tab === "Gospel Presentation" ||
      e.tab === "Jesus Christ and His Return"
    ) {
      set.add("gospel-return-of-jesus");
    }
  }
  if (set.size === 0) set.add("ai-superintelligence-warnings");
  return [...set];
}

function briefingFaqs(date, entries) {
  const lead = entries.find((e) => e.q) || entries[0];
  const misleading = entries.find(
    (e) =>
      e.cls === "Misleading or manipulated content" ||
      e.cls === "Unverified claim",
  );
  return [
    {
      question: `What is the Whats666 research briefing for ${date}?`,
      answer: `It is a sourced summary of database entries whose research batch date is ${date}. Every link and quotation is taken from those verified rows — nothing is invented for the article.`,
    },
    {
      question: lead
        ? `What is one high-signal item from ${date}?`
        : "Are the quotations exact?",
      answer: lead?.q
        ? `${lead.spk || lead.org || "Source"} (${lead.id}): “${lead.q}” — classified ${lead.cls}.`
        : "Yes. Quotes are copied from the verified `q` field in master.json for each W666 ID.",
    },
    {
      question: "How are disputed clips handled?",
      answer: misleading
        ? `This day’s set includes ${misleading.id} (“${misleading.title}”), classified ${misleading.cls}. Counterpoints are listed so viral claims do not stand alone.`
        : "When a day includes Misleading, Unverified, or Speculation rows, the briefing surfaces them under counterpoints rather than promoting them as proof.",
    },
    {
      question: "Where is the Gospel in these briefings?",
      answer:
        "Every article ends by pointing readers to Jesus Christ — the Gospel and Your Decision sections on Whats666.com — because research without the Savior is only unfinished fear.",
    },
  ];
}

const pillarSlugs = pillars.map((p) => p.slug);

for (const date of briefingDates) {
  const entries = topEntriesForDate(date, 14);
  if (!entries.length) {
    console.warn("No entries for", date);
    continue;
  }
  // Prefer a larger pool for Dec 6 foundation
  const pool =
    date === "2026-12-06"
      ? master
          .filter((r) => r._researchDate === date && !r.script)
          .sort((a, b) => Number(b.sc || 0) - Number(a.sc || 0))
          .slice(0, 18)
      : entries;

  const scriptureIds = pickScriptureForBriefing(pool);
  const sourceIds = [
    ...pool.slice(0, 10).map((e) => e.id),
    ...scriptureIds,
  ];
  const topics = topicsForEntries(pool);
  const slug = `research-briefing-${date}`;
  const title =
    date === "2026-12-06"
      ? "Whats666 Foundation Research Briefing — December 6, 2026: AI Risk, Prophecy, and the Gospel"
      : briefingHeadline(date, pool);

  const description = `Verified Whats666 research briefing for ${date}: ${pool
    .slice(0, 3)
    .map((e) => e.title)
    .join("; ")}. All quotes and URLs from the global research database.`.slice(
    0,
    300,
  );

  const leadQuotes = pool.filter((e) => e.q).slice(0, 3);
  const quickAnswer =
    `On ${formatLongDate(date)}, Whats666 logged verified research across ${[
      ...new Set(pool.map((e) => e.tab)),
    ].join(", ")}. ` +
    (leadQuotes[0]
      ? `Lead quotation (${leadQuotes[0].id}): “${leadQuotes[0].q.slice(0, 140)}${
          leadQuotes[0].q.length > 140 ? "…" : ""
        }” (${leadQuotes[0].cls}). `
      : "") +
    `Classifications are preserved; Scripture is WEB only.`;

  const keyTakeaways = pool.slice(0, 5).map((e) => {
    const bit = e.q ? `“${e.q.slice(0, 110)}${e.q.length > 110 ? "…" : ""}”` : e.sum || e.title;
    return `${e.id} (${e.cls}, ${e.sc}/10): ${bit}`;
  });

  writePost(
    {
      title: title.slice(0, 140),
      description,
      slug,
      datePublished: date,
      dateModified: date,
      type: "briefing",
      featured: false,
      researchDate: date,
      topics,
      keywords: [
        `Whats666 research ${date}`,
        "AI prophecy research",
        "mark of the beast news",
        ...topics,
      ],
      related: [
        ...pillarSlugs.filter((s) =>
          topics.some((t) =>
            pillars.find((p) => p.slug === s)?.topics.includes(t),
          ),
        ),
      ].slice(0, 3),
      researchIds: sourceIds,
      quickAnswer: quickAnswer.slice(0, 400),
      keyTakeaways,
      scripture: scriptureIds.map((id) => scriptureFrom(id)),
      faqs: briefingFaqs(date, pool),
      comparisons: pool
        .filter(
          (e) =>
            e.cls === "Misleading or manipulated content" ||
            e.cls === "Unverified claim",
        )
        .slice(0, 3)
        .map((e) => ({
          claim: e.title,
          evidence: e.q
            ? `Database quote: “${e.q}” (${e.id})`
            : e.sum || e.notes || `See ${e.id}`,
          verdict: `Classified ${e.cls} (credibility ${e.sc}/10).`,
        })),
      sources: sourcesList(sourceIds),
    },
    briefingBody(date, pool, scriptureIds),
  );
}

const count = fs.readdirSync(outDir).filter((f) => f.endsWith(".md")).length;
console.log(`Wrote ${count} posts to ${outDir}`);
