import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function entryOutputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function writeEntryArtifact(text: string): string {
  const directory = entryOutputDirectory();
  mkdirSync(directory, { recursive: true });

  const artifactPath = join(directory, "entry.txt");
  writeFileSync(artifactPath, text, { encoding: "utf8", flag: "w" });
  return artifactPath;
}
