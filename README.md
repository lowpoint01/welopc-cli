<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC Classic"/></h1>

<p align="center"><b>简体中文</b>　 /　 <a href="README_EN.md">English</a></p>

**为热点追踪和自媒体运营准备两套独立的工作区指南。**

[`welopc-cli@0.1.1`](https://www.npmjs.com/package/welopc-cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

适合独立作者和小型内容团队。早上用 AIHOT 记录“今天发生了什么”，再用自媒体工作台决定“这件事和我的读者有什么关系”。两份指南可以放在同一目录中，分别维护事实和编辑判断。

> 此版本仅内置两个场景。生成的指南列出外部命令，安装器本身不会抓取新闻、连接社交账号或发布帖子。

[快速开始](#快速开始) · [工作原理](#工作原理) · [实战](#实战) · [常见问题](#常见问题)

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

## 工作原理

```mermaid
flowchart LR
  AIHOT[AI热点] --> Sources[来源记录] --> Brief[选题简报]
  SelfMedia[自媒体运营] --> Brief[选题简报] --> Review[复核]
```

这个流程从本地场景表读取定义。第一次使用 `npx` 可能需要下载 npm 包。包加载完成后，列出场景和生成文件都在本地进行。

| 入口 | 行为 | 结果 |
| --- | --- | --- |
| [bin/welopc.js](bin/welopc.js) | 解析命令和场景名 | 打印列表或写入路径 |
| [src/packs.mjs](src/packs.mjs) | 按完整名称查找场景 | 返回场景描述、用途与示例 |
| `installPack(name, { cwd })` | 写入指定目录，默认当前目录 | 返回 `pack` 和 `files` |

## 实战

### 从一条消息到一份选题简报

假设某款表格工具刚增加批量分类功能。先把两份指南装到同一个空目录，再让编辑依据下表记录选题。表格是填写示例，CLI 不会自动生成这些判断。

```bash
npx welopc-cli@0.1.1 add opc-aihot
npx welopc-cli@0.1.1 add opc-selfmedia
node -p "require('./.welopc/packs/opc-aihot.json').capabilities"
node -p "require('./.welopc/packs/opc-selfmedia.json').sourceSkill"
```

| 环节 | 记录示例 | 交接标准 |
| --- | --- | --- |
| AIHOT | 官方更新链接、发布时间、原始说明 | 能追溯到一手来源 |
| OPC | 读者是需要整理售后工单的小店主 | 明确平台、时间窗和关键词 |
| 选题 | 混合退款与换货的留言该归哪类？ | 准备一组匿名样本供测试 |
| 复盘 | 保存读者反例，补充分类规则 | 明确下一轮要验证的问题 |

第二条检查应显示 `welopc-self-media-opc-skill`。把自己的选题保存到独立的 `brief.md`，这样重新生成指南时不会覆盖编辑记录。

## 常见问题

**找不到 `scripts/latest.py`？** 指南引用的是配套 AIHOT 环境中的脚本。`add` 只创建 Markdown 与 JSON。先检查 [WelOPC 主项目](https://github.com/lowpoint01/welopc.com) 的数据来源和部署说明，再选择自己的数据接入方式。

**出现 `Unknown WelOPC scenario pack`？** 运行相同版本的 `list`，复制第一列的完整名称。不要把 npm 包名当作场景名。修改场景表后，在源码根目录执行 `npm test` 检查名称是否唯一且可查。

---

从源码复现演示 · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-selfmedia
```
