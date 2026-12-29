<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC Classic"/></h1>

<p align="center"><a href="README.md">简体中文</a>　 /　 <b>English</b></p>

**Prepare two workspace guides for tracking AI news and planning social posts.**

[`welopc-cli@0.1.1`](https://www.npmjs.com/package/welopc-cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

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

---

Reproduce the demo from a checkout · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-selfmedia
```
