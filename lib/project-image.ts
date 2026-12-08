import fs from "node:fs";
import path from "node:path";

const extensions = ["png", "webp", "jpg"] as const;

export function getProjectImage(slug: string): string | null {
  for (const ext of extensions) {
    const file = path.join(
      process.cwd(),
      "public",
      "projects",
      `${slug}.${ext}`,
    );
    if (fs.existsSync(file)) return `/projects/${slug}.${ext}`;
  }
  return null;
}
