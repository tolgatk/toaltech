/**
 * Cam tablo bölümü 2026-11-25'te kaldırıldı. Eski adresler 410 (Gone) döner ki
 * arama motorları sayfaları dizinden hızlıca düşürsün; yönlendirme yapılmaz.
 */
const body = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sayfa kaldırıldı</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;color:#0f172a"><h1>Bu sayfa kaldırıldı</h1><p>Aradığınız sayfa artık yayında değil.</p><p><a href="/">ToalTech ana sayfasına dön</a></p></body></html>`;

const gone = () =>
  new Response(body, { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });

export const GET = gone;
export const HEAD = () => new Response(null, { status: 410, headers: { "X-Robots-Tag": "noindex" } });
