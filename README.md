# welopc-cli

WelOPC 早期独立命令行工具，提供 AI 热点和自媒体场景包安装入口。

[npm · welopc-cli@0.1.1](https://www.npmjs.com/package/welopc-cli) · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

本仓库以 npm 公开发行版 `0.1.1` 为起点。运行环境为 Node.js 18 或更高版本。

两个 CLI 使用相同的命令名。可用 `npx welopc-cli@0.1.1 list` 明确选择这个版本，避免全局安装冲突。运行 `npm test` 检查场景包索引。 更多场景包请看 [@ai-welopc/cli](https://github.com/lowpoint01/ai-welopc-cli)。

WelOPC scenario pack installer for OpenClaw and agent workflows.

## Install Scenario Packs

```bash
npx welopc-cli add opc-aihot
npx welopc-cli add opc-selfmedia
```

AIHOT creates:

- `.welopc/packs/opc-aihot.json`
- `WELOPC_OPC_AIHOT.md`

Self-media OPC creates:

- `.welopc/packs/opc-selfmedia.json`
- `WELOPC_OPC_SELFMEDIA.md`

The AIHOT scenario pack connects agents to WelOPC AIHOT:

- AI热点雷达读取
- 趋势判断与归纳
- 日报周报生成
- 选题引用与素材沉淀

The self-media OPC scenario pack connects agents to:

- 热点输入
- 关键词追踪
- 竞品拆解
- 改写产出
- 复盘回填

Docs: https://welopc.com/ai-hot/agent/
