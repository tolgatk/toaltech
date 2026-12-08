import Script from "next/script";

/**
 * Kendi sunucumuza giden ziyaret ve tıklama sayacı (`/api/olay`). Reklamdan gelen
 * ziyaretçi (adreste gclid/gbraid/wbraid) oturum boyunca "ads" olarak işaretlenir.
 * Gönderilenler: sayfaya giriş, arama ve WhatsApp bağlantısı tıklaması, sayfadan
 * çıkışta kalınan süre ve en fazla kaydırma yüzdesi. Kişisel veri gönderilmez.
 */
export default function SiteOlay() {
  return (
    <Script id="site-olay" strategy="afterInteractive">
      {`
(function () {
  var ads = false;
  try {
    if (/[?&](gclid|gbraid|wbraid)=/.test(location.search)) sessionStorage.setItem('tt-ads', '1');
    ads = sessionStorage.getItem('tt-ads') === '1';
  } catch (e) {}
  var t0 = Date.now(), maxK = 0, cikti = false;
  function gonder(t, ek) {
    var d = { t: t, p: location.pathname, r: ads ? 'ads' : 'diger', w: window.innerWidth };
    if (ek) for (var k in ek) d[k] = ek[k];
    var body = JSON.stringify(d);
    try {
      if (navigator.sendBeacon) { navigator.sendBeacon('/api/olay', body); return; }
    } catch (e) {}
    try { fetch('/api/olay', { method: 'POST', body: body, keepalive: true }); } catch (e) {}
  }
  gonder('gel');
  window.addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0) maxK = Math.max(maxK, Math.round((window.scrollY / h) * 100));
  }, { passive: true });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) gonder('ara');
    else if (h.indexOf('wa.me') !== -1 || h.indexOf('whatsapp.com') !== -1) gonder('wa');
  }, true);
  window.addEventListener('pagehide', function () {
    if (cikti) return;
    cikti = true;
    gonder('kal', { s: Math.round((Date.now() - t0) / 1000), k: maxK });
  });
})();
      `}
    </Script>
  );
}
