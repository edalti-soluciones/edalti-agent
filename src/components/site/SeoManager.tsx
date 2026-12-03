import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applySeo, getPageSeo } from "@/lib/seo";

// Actualiza título, descripción, canonical y metadatos sociales en cada cambio
// de ruta. Debe ir antes de AnalyticsTracker para que el page_view use el título correcto.
const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(getPageSeo(pathname));
  }, [pathname]);

  return null;
};

export default SeoManager;
