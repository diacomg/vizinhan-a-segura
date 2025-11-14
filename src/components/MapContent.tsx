"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { AlertTriangle, Shield, Navigation } from "lucide-react";
import type { Alert, MapViewProps } from "./MapView";

// Fix para ícones do Leaflet no Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Componente para centralizar o mapa quando a localização muda
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function MapContent({
  center = [-23.5505, -46.6333], // São Paulo por padrão
  zoom = 14,
  alerts = [],
  showUserLocation = true,
  userLocation = [-23.5505, -46.6333],
}: MapViewProps) {
  // Alertas de exemplo se não fornecidos
  const defaultAlerts: Alert[] = [
    {
      id: "1",
      type: "danger",
      latitude: -23.5505,
      longitude: -46.6333,
      title: "Assalto reportado",
      description: "Rua Augusta",
      distance: "180m",
      time: "15 min atrás",
    },
    {
      id: "2",
      type: "warning",
      latitude: -23.5629,
      longitude: -46.6544,
      title: "Movimento suspeito",
      description: "Av. Paulista",
      distance: "450m",
      time: "32 min atrás",
    },
    {
      id: "3",
      type: "safe",
      latitude: -23.5489,
      longitude: -46.6388,
      title: "Área segura",
      description: "Parque Ibirapuera",
      distance: "1.2km",
      time: "Agora",
    },
  ];

  const displayAlerts = alerts.length > 0 ? alerts : defaultAlerts;

  const getAlertColor = (type: string) => {
    switch (type) {
      case "danger":
        return "#EF4444";
      case "warning":
        return "#F59E0B";
      case "safe":
        return "#10B981";
      default:
        return "#0EA5E9";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "danger":
        return <AlertTriangle className="w-4 h-4 text-[#EF4444]" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />;
      case "safe":
        return <Shield className="w-4 h-4 text-[#10B981]" />;
      default:
        return <Navigation className="w-4 h-4 text-[#0EA5E9]" />;
    }
  };

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        className="rounded-2xl"
      >
        <MapUpdater center={center} />
        
        {/* Tile Layer - OpenStreetMap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Localização do Usuário */}
        {showUserLocation && (
          <>
            <Circle
              center={userLocation}
              radius={100}
              pathOptions={{
                color: "#0EA5E9",
                fillColor: "#0EA5E9",
                fillOpacity: 0.2,
              }}
            />
            <Marker position={userLocation}>
              <Popup>
                <div className="text-center p-2">
                  <div className="bg-[#0EA5E9]/20 p-2 rounded-xl inline-block mb-2">
                    <Navigation className="w-5 h-5 text-[#0EA5E9]" />
                  </div>
                  <p className="font-semibold text-sm">Sua Localização</p>
                  <p className="text-xs text-gray-600">Você está aqui</p>
                </div>
              </Popup>
            </Marker>
          </>
        )}

        {/* Alertas no Mapa */}
        {displayAlerts.map((alert) => (
          <div key={alert.id}>
            <Circle
              center={[alert.latitude, alert.longitude]}
              radius={150}
              pathOptions={{
                color: getAlertColor(alert.type),
                fillColor: getAlertColor(alert.type),
                fillOpacity: 0.15,
              }}
            />
            <Marker position={[alert.latitude, alert.longitude]}>
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={`p-2 rounded-lg ${
                        alert.type === "danger"
                          ? "bg-[#EF4444]/20"
                          : alert.type === "warning"
                          ? "bg-[#F59E0B]/20"
                          : "bg-[#10B981]/20"
                      }`}
                    >
                      {getAlertIcon(alert.type)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{alert.title}</p>
                      <p className="text-xs text-gray-600">{alert.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                    <span>{alert.distance}</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          </div>
        ))}
      </MapContainer>

      {/* Legenda */}
      <div className="absolute bottom-4 left-4 bg-[#1E293B]/95 backdrop-blur-xl rounded-2xl p-4 border border-[#334155] z-[1000]">
        <p className="text-white font-semibold text-sm mb-3">Legenda</p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#EF4444]"></div>
            <span className="text-[#94A3B8] text-xs">Perigo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
            <span className="text-[#94A3B8] text-xs">Atenção</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
            <span className="text-[#94A3B8] text-xs">Seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#0EA5E9]"></div>
            <span className="text-[#94A3B8] text-xs">Você</span>
          </div>
        </div>
      </div>
    </div>
  );
}
