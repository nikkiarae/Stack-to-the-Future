import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const image = await readFile(join(process.cwd(), "public", "brand", "stack-share-card.png"));

  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/png" },
  });
}
