# plain-english-copy-gate

Check ad copy, decks and client messages for vague, AI-sounding writing before anyone sees them. Includes slopcheck, a script that scores a file and lists the lines to fix.

A Claude Code skill. It is part of [cosmisk-skills](https://github.com/vishant-art/cosmisk-skills), a set of skills for running Meta ads for D2C brands. The lessons come from Smashed, our performance marketing agency. Published by [Cosmisk](https://cosmisk.com).

## Install

```bash
git clone https://github.com/vishant-art/plain-english-copy-gate ~/.claude/skills/plain-english-copy-gate
```

Start a new Claude Code session and the skill loads. To use it in one project only, clone it into that project's `.claude/skills/` folder.

## Needs

- Node.js 18 or later. No packages to install.

## First run

```bash
cd ~/.claude/skills/plain-english-copy-gate
echo "Unlock your glow. It's not just skincare, it's a ritual." > test.txt
node scripts/slopcheck.mjs test.txt
```

It prints a score, the flagged phrases with their line numbers, and why each one reads as machine-written. 0 to 15 ship, 16 to 35 rewrite the flagged lines, 36 or more start again. A low score is not a review: read every line yourself.

## Inside

- `SKILL.md`: the method and the rules, with the reason for each.
- `scripts/`: helper scripts. Run any of them with `--help` first.

## Use with care

 echo "Read the rules in SKILL.md before letting Claude change a live ad account. Start with dry runs and check every change it reports.";; *) echo "Read the rules in SKILL.md and check what Claude produces before you use it.";; esac ) Example numbers are labelled as examples. Nothing here promises a result.

## Licence

MIT. See [LICENSE](LICENSE).
