import { appendFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";

/**
 * Ziyaret ve tıklama sayacı. Kimlik, IP ya da çerez tutmaz; yalnızca olay türü,
 * sayfa yolu, reklamdan gelip gelmediği ve birkaç sayı `data/olay.jsonl` dosyasına
 * satır satır yazılır. Reklamdan gelenlerin arama ya da WhatsApp düğmesine basıp
 * basmadığını reklam engelleyicilerden bağımsız görmek için var.
 */
const DIR = path.join(process.cwd(), "data");
const FILE = path.join(DIR, "olay.jsonl");
const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = new Set(["gel", "ara", "wa", "kal"]);

const int = (v: unknown, max: number) => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : 0);

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 500) return new Response(null, { status: 204 });
    const b = JSON.parse(raw) as Record<string, unknown>;
    if (typeof b.t !== "string" || !TYPES.has(b.t)) return new Response(null, { status: 204 });
    const p = typeof b.p === "string" && /^\/[a-z0-9\-/]{0,80}$/.test(b.p) ? b.p : "/";

    const size = await stat(FILE).then((s) => s.size, () => 0);
    if (size > MAX_BYTES) return new Response(null, { status: 204 });

    const line = JSON.stringify({
      z: new Date().toISOString(),
      t: b.t,
      p,
      r: b.r === "ads" ? "ads" : "diger",
      w: int(b.w, 5000),
      s: int(b.s, 3600),
      k: int(b.k, 100),
    });
    await mkdir(DIR, { recursive: true });
    await appendFile(FILE, line + "\n", "utf8");
  } catch {
    // Sayaç hiçbir koşulda ziyaretçiye hata göstermez
  }
  return new Response(null, { status: 204 });
}
