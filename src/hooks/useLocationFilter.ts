"use client";

import { useState, useEffect } from 'react';

export interface Location {
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
}

export function useLocationFilter() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);

  // Busca sugestões de localização
  useEffect(() => {
    if (searchQuery.length < 3) {
      setSuggestions([]);
      return;
    }

    const searchLocations = async () => {
      setLoading(true);
      try {
        // Simulação de busca de localizações (em produção, usar API de geocoding)
        const mockLocations: Location[] = [
          { city: 'São Paulo', state: 'SP', country: 'Brasil', latitude: -23.5505, longitude: -46.6333 },
          { city: 'Rio de Janeiro', state: 'RJ', country: 'Brasil', latitude: -22.9068, longitude: -43.1729 },
          { city: 'Belo Horizonte', state: 'MG', country: 'Brasil', latitude: -19.9167, longitude: -43.9345 },
          { city: 'Curitiba', state: 'PR', country: 'Brasil', latitude: -25.4284, longitude: -49.2733 },
          { city: 'Porto Alegre', state: 'RS', country: 'Brasil', latitude: -30.0346, longitude: -51.2177 },
          { city: 'Salvador', state: 'BA', country: 'Brasil', latitude: -12.9714, longitude: -38.5014 },
          { city: 'Brasília', state: 'DF', country: 'Brasil', latitude: -15.8267, longitude: -47.9218 },
          { city: 'Fortaleza', state: 'CE', country: 'Brasil', latitude: -3.7172, longitude: -38.5433 },
          { city: 'Recife', state: 'PE', country: 'Brasil', latitude: -8.0476, longitude: -34.8770 },
          { city: 'Manaus', state: 'AM', country: 'Brasil', latitude: -3.1190, longitude: -60.0217 }
        ];

        const filtered = mockLocations.filter(loc => 
          loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          loc.state.toLowerCase().includes(searchQuery.toLowerCase())
        );

        setSuggestions(filtered);
      } catch (error) {
        console.error('Erro ao buscar localizações:', error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(searchLocations, 300);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const selectLocation = (location: Location) => {
    setSelectedLocation(location);
    setSearchQuery('');
    setSuggestions([]);
  };

  const clearLocation = () => {
    setSelectedLocation(null);
    setSearchQuery('');
    setSuggestions([]);
  };

  return {
    selectedLocation,
    searchQuery,
    setSearchQuery,
    suggestions,
    loading,
    selectLocation,
    clearLocation
  };
}
