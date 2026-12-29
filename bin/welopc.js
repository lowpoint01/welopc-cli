#!/usr/bin/env node
import { installPack, listPacks } from "../src/packs.mjs";

function printHelp() {
  const availablePacks = listPacks()
    .map((pack) => `  ${pack.name}    ${pack.title}`)
    .join("\n");

  console.log(`WelOPC CLI

Usage:
  welopc list
  welopc add <pack>

Available now:
${availablePacks}

Examples:
  npx welopc-cli list
  npx welopc-cli add opc-aihot
  npx welopc-cli add opc-selfmedia
`);
}

async function main() {
  const [, , command, arg] = process.argv;

  if (!command || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  if (command === "list") {
    for (const pack of listPacks()) {
      console.log(`${pack.name}\t${pack.title}\t${pack.description}`);
    }
    return;
  }

  if (command === "add") {
    if (!arg) {
      throw new Error("Missing pack name. Example: welopc add opc-aihot");
    }
    const result = await installPack(arg);
    console.log(`Installed ${result.pack.name}: ${result.pack.title}`);
    for (const file of result.files) {
      console.log(`- ${file}`);
    }
    console.log(`Docs: ${result.pack.homepage}`);
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
