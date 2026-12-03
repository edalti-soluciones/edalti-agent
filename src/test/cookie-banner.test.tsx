import { describe, it, expect, beforeEach, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CookieBanner from "@/components/site/CookieBanner";
import {
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  getStoredConsent,
  openCookieSettings,
} from "@/lib/consent";

const renderBanner = () =>
  render(
    <MemoryRouter>
      <CookieBanner />
    </MemoryRouter>
  );

describe("CookieBanner", () => {
  type GtagFn = (...args: unknown[]) => void;
  let gtag: ReturnType<typeof vi.fn<GtagFn>>;

  beforeEach(() => {
    window.localStorage.clear();
    document.body.className = "";
    gtag = vi.fn<GtagFn>();
    window.gtag = gtag;
  });

  it("se muestra si no hay elección guardada", () => {
    renderBanner();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(document.body).toHaveClass("cookie-banner-open");
  });

  it("no se muestra si ya hay elección guardada", () => {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ version: CONSENT_VERSION, choice: "rejected", date: "2026-12-01" })
    );
    renderBanner();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("vuelve a preguntar si la versión guardada es antigua", () => {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ version: CONSENT_VERSION - 1, choice: "accepted", date: "2026-01-01" })
    );
    renderBanner();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("Aceptar concede analytics_storage y guarda la elección", () => {
    renderBanner();
    fireEvent.click(screen.getByRole("button", { name: "Aceptar" }));
    expect(gtag).toHaveBeenCalledWith(
      "consent",
      "update",
      expect.objectContaining({ analytics_storage: "granted", ad_storage: "denied" })
    );
    expect(getStoredConsent()?.choice).toBe("accepted");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body).not.toHaveClass("cookie-banner-open");
  });

  it("Rechazar deniega analytics_storage y guarda la elección", () => {
    renderBanner();
    fireEvent.click(screen.getByRole("button", { name: "Rechazar" }));
    expect(gtag).toHaveBeenCalledWith(
      "consent",
      "update",
      expect.objectContaining({ analytics_storage: "denied" })
    );
    expect(getStoredConsent()?.choice).toBe("rejected");
  });

  it("se reabre desde Configurar cookies", () => {
    renderBanner();
    fireEvent.click(screen.getByRole("button", { name: "Rechazar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    act(() => openCookieSettings());
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
