// Kullanım: node scripts/olay-ozet.mjs   (sunucuda /opt/toaltech içinde)
// data/olay.jsonl dosyasını gün ve kaynak bazında özetler.
import { readFileSync } from "node:fs";

let rows = [];
try {
  rows = readFileSync("data/olay.jsonl", "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
} catch {
  console.log("Henüz kayıt yok.");
  process.exit(0);
}
const out = {};
for (const r of rows) {
  if (!r.p.startsWith("/drone-cekimi")) continue;
  const key = `${r.z.slice(0, 10)} ${r.r}`;
  const o = (out[key] ??= { gel: 0, ara: 0, wa: 0, cikis: 0, sure: [], kaydirma: [], telefon: 0 });
  if (r.t === "gel") { o.gel++; if (r.w && r.w < 768) o.telefon++; }
  if (r.t === "ara") o.ara++;
  if (r.t === "wa") o.wa++;
  if (r.t === "kal") { o.cikis++; o.sure.push(r.s); o.kaydirma.push(r.k); }
}
const med = (a) => (a.length ? [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)] : "-");
console.log("gun kaynak | giris (telefon) | ara | whatsapp | ortanca sure sn | ortanca kaydirma % | 10 sn altinda cikan");
for (const k of Object.keys(out).sort()) {
  const o = out[k];
  console.log(`${k} | ${o.gel} (${o.telefon}) | ${o.ara} | ${o.wa} | ${med(o.sure)} | ${med(o.kaydirma)} | ${o.sure.filter((s) => s < 10).length}/${o.cikis}`);
}
