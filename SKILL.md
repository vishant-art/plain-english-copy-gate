---
name: plain-english-copy-gate
description: Write and check client-facing text (decks, audits, reports, ad scripts, captions, emails, site copy) so it reads as plain spoken English with real numbers and real names. Runs a scored AI-tell check (slopcheck), a structural-tell pass and a line-by-line human read. Use when asked to "check this copy", "de-AI this", "does this sound robotic", "review the deck text", or before any text goes to a client.
---

# Plain English copy gate

A gate for any words a client, customer or founder will read. It has three parts:

1. Plain-English rules you write to.
2. A scored check, `scripts/slopcheck.mjs`, that flags the word-level AI tells.
3. A structural pass and a line-by-line read that the script cannot do.

All three are required. The script is the smallest of the three.

## When to use

- Before sending a deck, audit, report, proposal, email, WhatsApp message, ad script, caption or landing page copy.
- When someone says a draft "sounds like AI", "sounds robotic", or "I don't get what the concept is".
- When writing creative concepts for an editor or a creator to shoot.

Do not use it to score writing about the rules themselves (such as this file). The script cannot tell a word being mentioned from a word being used, so a guide that quotes banned words scores high.

## Inputs you need

- The draft, saved as `.txt`, `.md`, `.html` or `.csv`.
- The source of every number in it: the ad account export, the store's order report, the price list, the brief. You check against these, so have them open.
- Who reads it and how: read on a call, read on a phone, shot by an editor.

## The one rule underneath all the others

**Write words that can go inside quotation marks. Do not write descriptions of words.**

| Flagged | Passed |
|---|---|
| "The creator explains that mouth breathing can affect sleep quality." | "I can literally kiss the woman who introduced me to these nasal strips." |
| "Aspirational text overlays highlighting the benefits of quality sleep." | Card 1: "Blocked nose?" Card 2: "Still waking up tired?" Card 3: "This changed my sleep." |

Why: the left column is a summary of work nobody has done yet. An editor cannot shoot it, a creator cannot say it, a client cannot argue with it. In the rejected deck this rule came from, the only two concepts out of nine that read as human were the two that contained real quoted lines.

## The plain-English rules

Each rule has a reason. The reasons are the lessons; keep them when you explain a fix.

1. **Every headline has a real number or a named thing** (a campaign, a product, a page, a city). If the headline could sit in any client's deck, rewrite it.
   Why: abstract headlines make the reader do the work, and they feel written by a machine.
   - Rejected: "About a third of the money went to ads that were not meant to sell."
   - Accepted: "Example: ₹85,000 out of ₹2.4 lakh was spent on awareness and page-like ads. These ads got 0 sales."
2. **Titles say plainly what the slide or section shows.** "Which ads we run for each type of buyer", "Meta budget and expected results".
   Why: a reader skimming titles should get the whole document.
3. **No slogans or taglines.** "One person, one message, one place", "Every rupee should end in a conversation we can count", "Find her, talk, visit, buy" boxes.
   Why: slogans sound clever to the writer and empty to the client, who is paying for facts.
4. **No metaphors.** "Meta has been working with its eyes half closed" becomes "Meta did not get correct sales data."
   Why: a metaphor has to be translated back into the fact. Give the fact.
5. **No "not X, Y" and no "X, but Y" contrasts.** Say Y and delete "not X".
   Why: this seesaw is the single loudest AI tell. In one rejected deck, seven of nine end lines used it.
6. **No "&" in headings, no clever headlines, no abstract nouns doing the work** ("signal", "foundation", "proof", "premium", "the key", "the base", "the good news", "here's").
7. **Check every number against its source**, including what the number covers.
   Why: a cost per chat that was true for WhatsApp ads only was once written as the cost "across all ads". The number was right; the claim was wrong.
8. **Short, full sentences that a person would say out loud.** Explain jargon once in brackets: pixel (the code that tells Meta when someone buys).
   Why: decks are often read aloud on a call. Fragments ("Budget flat, gifting sells more") and dense stat strings ("2.45 vs 1.87, Oct to Feb") cannot be read aloud.
9. **Do not claim profit from ROAS.** Write "₹X in sales for every ₹1 spent" and say profit depends on the client's margins.
   Why: ROAS is revenue. "Your ads are making money" is a claim you have not checked.
10. **State what was not verified in its own section.** Do not soften it into hedged prose.

## The eight word-level tells (what slopcheck counts)

| ID | Tell | Weight | Fix |
|---|---|---|---|
| SEESAW | "It's not X, it's Y." | 4 | Say Y. |
| CHANT | "Breathe better. Sleep better. Wake up better." | 4 | Keep one line. |
| UNSHOOTABLE | aesthetic, calming, aspirational, seamless, elevated, clean product shots | 3 | Name the framing, distance or object: "Overhead, hands only, 40 cm above the bed." |
| REPORTED | "The creator explains that...", "talks about..." | 4 | Write the line, in quotes. |
| HEDGE | may help, can encourage, is designed to, works to | 2 | Verify and state plainly, or cut. |
| FILLER | journey, ritual, moment, experience, wellbeing, curated, authentic, immersive, unlock | 2 | Delete it and check nothing was lost. |
| SOMETIMES | "Sometimes, ...", "Often, ...", "In a world..." | 3 | Start on the concrete noun. |
| SMALLBIG | "The smallest habits make the biggest difference", "game-changer", "all it takes is" | 4 | Replace with the actual number. |

Two positive signals lower the score: **quoted lines** (dialogue, on-screen text, captions) and **hard numbers** (seconds, prices, sizes, percentages). A deck with no hard numbers has nothing anyone can check, cost or schedule.

**Verbatim repeats:** any sentence over 35 characters that appears twice costs 3 points. The same end line pasted into two concepts is proof a template was filled.

## The structural tells (the script misses these)

Read the draft once just for shape. These make text read as AI-written even when every word passes.

- **Bold-first paragraphs.** Every paragraph opens with a bolded phrase and a colon. Fine in a reference table; wrong in a message or a report a person reads top to bottom.
- **Announcer labels.** "The point:", "The catch:", "Here's the thing:", "Bottom line:". Delete the label and say the sentence.
- **Mid-dot and slash phrase strings.** "Fast · simple · proven", "Find / Talk / Visit / Buy". Write a sentence.
- **Fragment lines.** "Same products. Same website." Spoken scripts especially must be full sentences that lead into each other with "so", "then", "because".
- **Story before point.** Three paragraphs of setup before the finding. A founder reading this said: "we are not being very direct, there is a lot of story going on." Put the finding in the first sentence.
- **Triplets everywhere.** Every list has exactly three items, every sentence has three clauses.
- **List-reading in scripts.** "Step 1:", "First:", bullet beats in the spoken column of a script.

## Method

1. **Write to the rules first.** Start each section with the fact and its number. For creative concepts, write the hooks and on-screen text as quoted lines before you write any description.
2. **Check every number.** Open the source next to the draft. For each number confirm the value, the date range, the currency symbol and what it covers (one ad type, one campaign, the whole account). Use one currency symbol consistently (do not mix "Rs" and "₹").
3. **Run the script.**
   ```
   node scripts/slopcheck.mjs draft.md
   ```
   Score bands: **15 or under: ship. 16 to 35: rewrite the flagged lines. 36 or more: start again.** Exit code is 1 when any file scores above 15, so it can sit in a pre-send hook. Copy under 250 words (a headline, an ad) is scored as if it were 250 words, so a single flag in a short ad may still say SHIP: read every flag it lists, whatever the score.
4. **Fix flags by rewriting the whole line.** Swapping a synonym does not work: replacing "seamless" with "smooth" keeps the problem. Write what is actually on screen or in the data.
5. **Do the structural pass** from the list above.
6. **Read every line yourself as the reader.** Titles, tags, table headers, footers, button text and captions included. Read headlines aloud as if you were the founder talking to the client across a table.
7. **Report what you checked.** The score is one line at the end. Example: "Checked 14 numbers against the export, filled 2 placeholders, removed 1 guessed reason, slopcheck 6.2."

## A score of 0 is not a review

The script only flags phrases. It says nothing about whether the copy is true, specific or persuasive. A real email once scored 0 and was still rejected as sloppy. It contained:

- a guessed reason presented as fact ("the sale closed before you had a proper look"),
- unfilled placeholders,
- "Rs" and "₹" mixed in one message,
- a feature claim nobody had checked against the product,
- stiff phrasing ("I have...") that no person would say.

Never show "SCORE 0, SHIP" as proof that copy is good. Mention it as one small step after the read.

## Common traps

- **Gaming the score.** Adding numbers or quotes only to lower it. The numbers must be real and sourced.
- **False positives.** Terms of art can trip a rule (for example "solution-aware" is an awareness-stage term, and the script already exempts it). When a flag is wrong, narrow the rule in the script and leave the writing alone. Both directions must stay possible or the tool becomes something to game.
- **Human-written is not clean.** A strategist's hand-written sheet once scored about 20 because of nine "the creator explains" lines. The question the gate asks is "can this be quoted".
- **Checking only the body.** Slide titles, chart captions and table headers are where slogans hide.
- **Running it on the wrong file.** Run it on the deliverable itself.

## Calibration

The script was checked against four real documents before it was trusted. It had to rank them the way a human reviewer already had:

| Document | Score | Verdict |
|---|---|---|
| Rejected creative deck (0 hard numbers in about 1,000 words) | 125.1 | START AGAIN |
| Human strategist's concept sheet | 20.1 | REWRITE FLAGGED LINES |
| Voice-over scripts for a pet brand | 0 | SHIP |
| Shot-by-shot concept sheet for a kids' brand | 0 | SHIP |

The rejected deck came back from the client with a note saying it sounded robotic and that the concept could not be understood. That second half matters: a low score is necessary and not enough. A concept is understandable only when someone who was not in the room could shoot it from the page.

## Worked example

Draft slide:

> **Unlocking growth: it's not about spending more, it's about spending smarter**
> Our analysis highlights that a significant portion of budget may not be driving results. Sometimes, the smallest changes make the biggest difference.

slopcheck flags SMALLBIG twice, SEESAW, REPORTED (highlights), FILLER (unlocking) and SOMETIMES, each with its line number, and scores the draft 84 (START AGAIN). The rewrite below scores 0 with 5 hard numbers counted. The structural pass flags a story-first body and no number.

Rewrite (example numbers):

> **Where the ₹2.4 lakh went in October**
> ₹85,000 was spent on awareness and page-like ads. These ads got 0 sales. The two sales campaigns spent ₹1.55 lakh and brought 41 orders.
> We plan to move the ₹85,000 into the sales campaign that had the lowest cost per order (₹3,100).

Then check: 85,000 + 1,55,000 = 2,40,000, and 41 orders matches the store's order report for the same dates, as well as the ad platform's count.

## What good output looks like

- Every title can be understood without the body.
- Every number has a source you opened, and the sentence says what it covers.
- Creative concepts contain the actual spoken and on-screen lines in quotes, with timings.
- slopcheck at 15 or under, and a short note of what you checked by hand.
- Nothing in it could be pasted into another client's document unchanged.
