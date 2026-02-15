import L from "leaflet";
import { useEffect, useMemo, useRef } from "react";

type LatLng = { lat: number; lng: number };

export default function LeafletLogoMap({
  className,
  center,
  zoom = 17,
  logoSrc = "/logo.png",
  fallbackText = "LK",
  openUrl,
}: {
  className?: string;
  center: LatLng;
  zoom?: number;
  logoSrc?: string;
  fallbackText?: string;
  openUrl?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const icon = useMemo(() => {
    // Use a divIcon so we can render the company logo as the marker.
    // If the logo file is missing, fall back to a simple text badge.
    const html = `
      <div style="position:relative;width:56px;height:64px;">
        <div style="position:absolute;left:50%;top:0;transform:translateX(-50%);width:52px;height:52px;border-radius:18px;background:#ffffff;border:1px solid rgba(148,163,184,0.75);box-shadow:0 14px 40px rgba(2,6,23,0.18);display:flex;align-items:center;justify-content:center;overflow:hidden;">
          <img
            src="${logoSrc}"
            alt=""
            style="width:38px;height:38px;object-fit:contain;display:block;"
            onerror="this.style.display='none'; this.parentElement && (this.parentElement.innerHTML = '<div style=&quot;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-weight:800;color:#0b2a66;font-size:16px;line-height:1;&quot;>${fallbackText}</div>');"
          />
        </div>
        <div style="position:absolute;left:50%;top:44px;transform:translateX(-50%) rotate(45deg);width:16px;height:16px;background:#ffffff;border-right:1px solid rgba(148,163,184,0.75);border-bottom:1px solid rgba(148,163,184,0.75);box-shadow:0 10px 26px rgba(2,6,23,0.14);"></div>
      </div>
    `;

    return L.divIcon({
      className: "",
      html,
      iconSize: [56, 64],
      iconAnchor: [28, 62],
    });
  }, [fallbackText, logoSrc]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Init once
    if (!mapRef.current) {
      mapRef.current = L.map(el, {
        center: [center.lat, center.lng],
        zoom,
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(mapRef.current);
    } else {
      mapRef.current.setView([center.lat, center.lng], zoom);
    }

    // (Re)create marker
    if (markerRef.current) {
      markerRef.current.remove();
      markerRef.current = null;
    }
    markerRef.current = L.marker([center.lat, center.lng], { icon }).addTo(mapRef.current);

    if (openUrl) {
      markerRef.current.on("click", () => window.open(openUrl, "_blank", "noopener,noreferrer"));
    }

    return () => {
      // Keep the map instance across re-renders; cleanup only on unmount.
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [center.lat, center.lng, icon, openUrl, zoom]);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      markerRef.current?.remove();
      markerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}

