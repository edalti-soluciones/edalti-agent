import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ConsentChoice,
  OPEN_CONSENT_EVENT,
  getStoredConsent,
  saveConsent,
} from "@/lib/consent";

const BODY_CLASS = "cookie-banner-open";

const CookieBanner = () => {
  const [open, setOpen] = useState(() => getStoredConsent() === null);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // Mientras el banner está abierto se oculta la burbuja de Chatwoot en móvil (ver index.css).
  useEffect(() => {
    document.body.classList.toggle(BODY_CLASS, open);
    return () => document.body.classList.remove(BODY_CLASS);
  }, [open]);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
      className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:left-6 md:bottom-6 md:max-w-md rounded-xl border border-border bg-background p-5 shadow-2xl"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <h2 id="cookie-banner-title" className="text-base font-semibold text-foreground">
        Usamos cookies
      </h2>
      <p id="cookie-banner-text" className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Usamos cookies técnicas para que el sitio y el chat funcionen. Con tu permiso, también
        usamos cookies analíticas de Google Analytics para entender cómo se usa el sitio. Puedes
        cambiar tu elección cuando quieras desde el pie de página. Más información en nuestra{" "}
        <Link to="/privacidad" className="underline underline-offset-2 hover:text-foreground">
          Política de Privacidad
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-2">
        <Button variant="outline" className="flex-1" onClick={() => choose("rejected")}>
          Rechazar
        </Button>
        <Button className="flex-1" onClick={() => choose("accepted")}>
          Aceptar
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;
