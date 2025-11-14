"use client";

import { useState, useEffect } from 'react';

export interface RoutePoint {
  latitude: number;
  longitude: number;
  name: string;
}

export interface SafeRoute {
  id: string;
  origin: RoutePoint;
  destination: RoutePoint;
  distance: number; // em metros
  duration: number; // em minutos
  safetyScore: number; // 0-10
  incidents: number;
  waypoints: RoutePoint[];
  alternativeRoutes?: SafeRoute[];
}

export function useSafeRoutes() {
  const [origin, setOrigin] = useState<RoutePoint | null>(null);
  const [destination, setDestination] = useState<RoutePoint | null>(null);
  const [routes, setRoutes] = useState<SafeRoute[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<SafeRoute | null>(null);
  const [loading, setLoading] = useState(false);

  // Calcula rotas seguras quando origem e destino são definidos
  useEffect(() => {
    if (origin && destination) {
      calculateSafeRoutes();
    }
  }, [origin, destination]);

  const calculateSafeRoutes = async () => {
    if (!origin || !destination) return;

    setLoading(true);
    try {
      // Simulação de cálculo de rotas (em produção, usar API de rotas + dados de segurança)
      const mockRoutes: SafeRoute[] = [
        {
          id: '1',
          origin,
          destination,
          distance: 2500,
          duration: 15,
          safetyScore: 8.5,
          incidents: 1,
          waypoints: [
            origin,
            { latitude: origin.latitude + 0.005, longitude: origin.longitude + 0.005, name: 'Ponto intermediário 1' },
            { latitude: destination.latitude - 0.005, longitude: destination.longitude - 0.005, name: 'Ponto intermediário 2' },
            destination
          ]
        },
        {
          id: '2',
          origin,
          destination,
          distance: 3200,
          duration: 20,
          safetyScore: 9.2,
          incidents: 0,
          waypoints: [
            origin,
            { latitude: origin.latitude + 0.008, longitude: origin.longitude + 0.003, name: 'Rota alternativa 1' },
            { latitude: destination.latitude - 0.003, longitude: destination.longitude - 0.008, name: 'Rota alternativa 2' },
            destination
          ]
        },
        {
          id: '3',
          origin,
          destination,
          distance: 2100,
          duration: 12,
          safetyScore: 6.8,
          incidents: 4,
          waypoints: [
            origin,
            { latitude: origin.latitude + 0.003, longitude: origin.longitude + 0.007, name: 'Rota rápida' },
            destination
          ]
        }
      ];

      // Ordena por score de segurança (maior primeiro)
      const sortedRoutes = mockRoutes.sort((a, b) => b.safetyScore - a.safetyScore);
      setRoutes(sortedRoutes);
      setSelectedRoute(sortedRoutes[0]); // Seleciona a mais segura por padrão
    } catch (error) {
      console.error('Erro ao calcular rotas:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectRoute = (route: SafeRoute) => {
    setSelectedRoute(route);
  };

  const clearRoutes = () => {
    setOrigin(null);
    setDestination(null);
    setRoutes([]);
    setSelectedRoute(null);
  };

  return {
    origin,
    setOrigin,
    destination,
    setDestination,
    routes,
    selectedRoute,
    selectRoute,
    loading,
    clearRoutes,
    calculateSafeRoutes
  };
}
