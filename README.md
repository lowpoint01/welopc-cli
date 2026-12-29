<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC Classic"/></h1>

<p align="center"><b>简体中文</b>　 /　 <a href="README_EN.md">English</a></p>

**为热点追踪和自媒体运营准备两套独立的工作区指南。**

[`welopc-cli@0.1.1`](https://www.npmjs.com/package/welopc-cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

![WelOPC Classic · add](docs/readme/demo.gif)

*根据本地命令的实际输出重排演示，路径已缩短，部分输出已省略。*

## 快速开始

在空目录中试用，避免覆盖同名工作区文件。

```bash
npx welopc-cli@0.1.1 list
npx welopc-cli@0.1.1 add opc-selfmedia
```

安装自媒体包后，打开 `WELOPC_OPC_SELFMEDIA.md`，按热点、关键词、竞品和复盘四类整理材料。

## 选择场景包

| 场景包 | 生成的指南 | 用途 |
| --- | --- | --- |
| `opc-aihot` | `WELOPC_OPC_AIHOT.md` | 趋势与日报 |
| `opc-selfmedia` | `WELOPC_OPC_SELFMEDIA.md` | 选题与复盘 |


```bash
npx welopc-cli@0.1.1 add opc-aihot
npx welopc-cli@0.1.1 add opc-selfmedia
```

每个命令还会写入 `.welopc/packs/<name>.json`。再次安装会覆盖清单和指南，请先备份手工修改。两个 CLI 都提供 `welopc` 命令，建议使用上面的带版本命令，避免全局安装冲突。

查看另一个版本 → [@ai-welopc/cli](https://github.com/lowpoint01/ai-welopc-cli) · [src/packs.mjs](src/packs.mjs) · [npm test](test/cli.test.mjs)

---

从源码复现演示 · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-selfmedia
```
