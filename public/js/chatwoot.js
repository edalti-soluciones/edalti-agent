// Carga del widget de Chatwoot (chat.edalti.com).
// Está en un archivo aparte (no inline en index.html) para que la CSP no
// necesite 'unsafe-inline' en script-src.
(function (d, t) {
  var BASE_URL = "https://chat.edalti.com";
  var g = d.createElement(t), s = d.getElementsByTagName(t)[0];
  g.src = BASE_URL + "/packs/js/sdk.js";
  g.async = true;
  s.parentNode.insertBefore(g, s);
  g.onload = function () {
    window.chatwootSDK.run({
      websiteToken: 'rnpBCJC4qRANCj3fBFr4cCnB',
      baseUrl: BASE_URL
    });
  };
})(document, "script");
