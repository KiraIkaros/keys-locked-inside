import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Sorry — we slipped out of your coat pocket while you wrestled the grocery bags, heard the latch click, and frankly decided we'd earned a promotion to full-time indoor keys.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
