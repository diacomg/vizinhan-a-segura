"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";

// Importação dinâmica do mapa para evitar erros de SSR
const MapContent = dynamic(() => import("./MapContent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gradient-to-br from-[#1E293B] via-[#0F1629] to-[#0A0E1A] flex items-center justify-center">
      <div className="text-center">
        <div className="bg-[#0EA5E9]/20 p-4 rounded-2xl inline-block mb-4">
          <MapPin className="w-8 h-8 text-[#0EA5E9] animate-pulse" />
        </div>
        <p className="text-white font-medium">Carregando mapa...</p>
      </div>
    </div>
  ),
});

export interface Alert {
  id: string;
  type: "danger" | "warning" | "safe";
  latitude: number;
  longitude: number;
  title: string;
  description: string;
  distance: string;
  time: string;
}

export interface MapViewProps {
  center?: [number, number];
  zoom?: number;
  alerts?: Alert[];
  showUserLocation?: boolean;
  userLocation?: [number, number];
}

export default function MapView(props: MapViewProps) {
  return <MapContent {...props} />;
}
