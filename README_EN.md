<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC Classic"/></h1>

<p align="center"><a href="README.md">简体中文</a>　 /　 <b>English</b></p>

**Prepare two workspace guides for tracking AI news and planning social posts.**

[`welopc-cli@0.1.1`](https://www.npmjs.com/package/welopc-cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

For independent editors and small teams, AIHOT answers “What happened today?” and the social media pack asks “Why should our readers care?” Keep both guides in one workspace so the evidence stays separate from the editorial decision.

> This edition bundles two scenarios. The guides list external commands. The installer itself does not fetch stories, connect social accounts or publish posts.

[Quick start](#quick-start) · [How it works](#how-it-works) · [Walkthrough](#walkthrough) · [Troubleshooting](#troubleshooting)

![WelOPC Classic · add](docs/readme/demo.gif)

*Animated replay of local command output, with shortened paths and selected results.*

## Quick start

Use an empty directory to avoid overwriting existing workspace files.

```bash
npx welopc-cli@0.1.1 list
npx welopc-cli@0.1.1 add opc-selfmedia
```

Open `WELOPC_OPC_SELFMEDIA.md` and organize inputs around trends, keywords, competing posts and follow-up notes.

## Choose a pack

| Pack | Generated guide | Use |
| --- | --- | --- |
| `opc-aihot` | `WELOPC_OPC_AIHOT.md` | Trend reports |
| `opc-selfmedia` | `WELOPC_OPC_SELFMEDIA.md` | Editorial planning |

```bash
npx welopc-cli@0.1.1 add opc-aihot
npx welopc-cli@0.1.1 add opc-selfmedia
```

Each command also writes `.welopc/packs/<name>.json`. Reinstallation overwrites the manifest and guide. Back up local edits first. Both CLIs expose `welopc`, so use the versioned invocations above to avoid global command collisions.

Compare editions → [@ai-welopc/cli](https://github.com/lowpoint01/ai-welopc-cli) · [src/packs.mjs](src/packs.mjs) · [npm test](test/cli.test.mjs)

## How it works

```mermaid
flowchart LR
  AIHOT --> Sources --> Brief
  SelfMedia --> Brief --> Review
```

The registry is embedded in the package. The first `npx` invocation may download it from npm. Once loaded, catalog lookup and file creation happen locally.

| Entry | Operation | Result |
| --- | --- | --- |
| [bin/welopc.js](bin/welopc.js) | Parse the command and pack name | Print rows or written paths |
| [src/packs.mjs](src/packs.mjs) | Match an exact pack name | Return descriptions, uses and examples |
| `installPack(name, { cwd })` | Write to the supplied directory or current working directory | Return `pack` and `files` |

## Walkthrough

### turn a news item into a pitch

Suppose a spreadsheet tool just added bulk classification. Put both guides in an empty directory and have an editor record the pitch below. The entries illustrate editorial decisions you supply yourself.

```bash
npx welopc-cli@0.1.1 add opc-aihot
npx welopc-cli@0.1.1 add opc-selfmedia
node -p "require('./.welopc/packs/opc-aihot.json').capabilities"
node -p "require('./.welopc/packs/opc-selfmedia.json').sourceSkill"
```

| Stage | Example entry | Ready when |
| --- | --- | --- |
| AIHOT | Official release link, timestamp and wording | Traceable to the publisher |
| OPC | Readers run small shops with support queues | Platform, time window and keywords are fixed |
| Pitch | How should a mixed refund and exchange request be classified? | An anonymized test set is ready |
| Follow-up | Save counterexamples and revise the rule | A follow-up question is recorded |

The second check prints `welopc-self-media-opc-skill`. Store editorial decisions in a separate `brief.md` so reinstalling the packs leaves those notes intact.

## Troubleshooting

**Missing `scripts/latest.py`?** The guide references a companion AIHOT environment. The installer creates Markdown and JSON only. Consult the [WelOPC project](https://github.com/lowpoint01/welopc.com) for data sources and deployment options.

**Unknown WelOPC scenario pack?** Run `list` with the same version and copy the exact first column. Package names and pack IDs differ. After editing the registry, run `npm test` from the checkout to check uniqueness and lookup.

---

Reproduce the demo from a checkout · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-selfmedia
```
