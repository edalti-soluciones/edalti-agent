// Inicialización de Google Analytics 4 con Consent Mode v2.
// Está en un archivo aparte (no inline en index.html) para que la CSP no
// necesite 'unsafe-inline' en script-src.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
// Consent Mode v2: todo denegado hasta que el visitante acepte en el banner.
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
// Si ya aceptó en una visita anterior, se aplica antes del primer evento.
try {
  var c = JSON.parse(localStorage.getItem('edalti_cookie_consent') || 'null');
  if (c && c.version === 1 && c.choice === 'accepted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
  }
} catch (e) {}
gtag('js', new Date());
gtag('config', 'G-HH6HM9DZFB', { send_page_view: false });
