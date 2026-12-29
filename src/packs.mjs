import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const API_BASE = "https://welopc.com/ai-hot/api/public";

const PACKS = [
  {
    name: "opc-aihot",
    title: "AI资讯情报",
    command: "npx welopc-cli add opc-aihot",
    guideFile: "WELOPC_OPC_AIHOT.md",
    homepage: "https://welopc.com/ai-hot/agent/",
    apiBase: API_BASE,
    description: "接入 WelOPC AIHOT 热点雷达，用于 AI资讯、趋势判断、日报周报、选题引用和 Agent 情报。",
    capabilities: [
      "AI热点雷达读取",
      "趋势判断与归纳",
      "日报周报生成",
      "选题引用与素材沉淀"
    ],
    scripts: [
      "python scripts/latest.py --channel all --mode selected --limit 10 --format markdown",
      "python scripts/daily.py --format markdown",
      "python scripts/search.py \"Claude Code\" --channel all --mode all --limit 20 --format json",
      "python scripts/stats.py --format json"
    ],
    usageNotes: [
      "Treat AIHOT as a content capability source, not a complete market database.",
      "Prefer selected/high-signal results by default.",
      "Keep source URLs and timestamps when generating reports, topics, or trend judgments."
    ]
  },
  {
    name: "opc-selfmedia",
    title: "自媒体 OPC 运营工作台",
    command: "npx welopc-cli add opc-selfmedia",
    guideFile: "WELOPC_OPC_SELFMEDIA.md",
    homepage: "https://welopc.com/",
    apiBase: API_BASE,
    sourceSkill: "welopc-self-media-opc-skill",
    description: "把自媒体运营中重复的选题、关键词追踪、竞品拆解、改写产出和发布复盘组织成一套 Agent 可执行的 OPC 工作台。",
    capabilities: [
      "热点输入",
      "关键词追踪",
      "竞品拆解",
      "改写产出",
      "复盘回填",
      "视频化路由"
    ],
    scripts: [
      "python scripts/latest.py --channel opcSolo --mode selected --limit 10 --format markdown",
      "python scripts/search.py \"OPC\" --channel all --mode all --limit 20 --format json",
      "python scripts/daily.py --format markdown",
      "python scripts/stats.py --format json"
    ],
    usageNotes: [
      "先固定关键词、时间窗和平台类型，再让 Agent 执行选题判断。",
      "把标题、封面、首屏、评论区和账号主页作为现场证据，不只看指标表格。",
      "每次发布后回填开头、评论需求词和下一轮修改点，让复盘结果进入下一轮输入。",
      "AIHOT 可作为趋势层补充，TikHub 或平台数据可作为近端平台层输入。"
    ]
  }
];

export function listPacks() {
  return PACKS.map((pack) => ({ ...pack, capabilities: [...pack.capabilities], scripts: [...pack.scripts] }));
}

export function findPack(name) {
  return listPacks().find((pack) => pack.name === name);
}

function packManifest(pack) {
  return {
    name: pack.name,
    title: pack.title,
    command: pack.command,
    description: pack.description,
    homepage: pack.homepage,
    apiBase: pack.apiBase,
    sourceSkill: pack.sourceSkill,
    capabilities: pack.capabilities,
    scripts: pack.scripts,
    installedAt: new Date().toISOString()
  };
}

function packGuide(pack) {
  return `# ${pack.title} (${pack.name})

${pack.description}

## Public API

- Base: ${pack.apiBase}
- Agent docs: ${pack.homepage}

## Capabilities

${pack.capabilities.map((item) => `- ${item}`).join("\n")}

## Suggested Agent Commands

${pack.scripts.map((item) => `\`\`\`bash\n${item}\n\`\`\``).join("\n\n")}

## Usage Notes

${pack.usageNotes.map((item) => `- ${item}`).join("\n")}
`;
}

export async function installPack(name, options = {}) {
  const pack = findPack(name);
  if (!pack) {
    throw new Error(`Unknown WelOPC scenario pack: ${name}`);
  }

  const cwd = options.cwd || process.cwd();
  const packDir = path.join(cwd, ".welopc", "packs");
  const manifestPath = path.join(packDir, `${pack.name}.json`);
  const guidePath = path.join(cwd, pack.guideFile);

  await mkdir(packDir, { recursive: true });
  await writeFile(manifestPath, `${JSON.stringify(packManifest(pack), null, 2)}\n`, "utf8");
  await writeFile(guidePath, packGuide(pack), "utf8");

  return {
    pack,
    files: [manifestPath, guidePath]
  };
}
