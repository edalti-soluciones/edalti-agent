// Gestión del consentimiento de cookies (Google Consent Mode v2).
// El estado por defecto (todo denegado) se fija en index.html antes de cargar
// GA4; aquí se guarda la elección del visitante y se le comunica a gtag.

export const CONSENT_STORAGE_KEY = "edalti_cookie_consent";
// Subir la versión obliga a volver a preguntar (p. ej. si cambian las cookies usadas).
export const CONSENT_VERSION = 1;
export const OPEN_CONSENT_EVENT = "edalti:open-cookie-settings";

export type ConsentChoice = "accepted" | "rejected";

export interface StoredConsent {
  version: number;
  choice: ConsentChoice;
  date: string;
}

export function getStoredConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed?.version !== CONSENT_VERSION) return null;
    if (parsed.choice !== "accepted" && parsed.choice !== "rejected") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function applyConsent(choice: ConsentChoice): void {
  if (typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    analytics_storage: choice === "accepted" ? "granted" : "denied",
    // No usamos publicidad: estas señales quedan siempre denegadas.
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function saveConsent(choice: ConsentChoice): void {
  const value: StoredConsent = {
    version: CONSENT_VERSION,
    choice,
    date: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Sin localStorage (modo privado estricto): la elección vale solo para esta visita.
  }
  applyConsent(choice);
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
