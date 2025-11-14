import { MapPin, Navigation, Shield, AlertTriangle, Clock, X, ChevronRight, Search, Loader } from "lucide-react";
import { useLocationFilter } from "@/hooks/useLocationFilter";
import { useSafeRoutes } from "@/hooks/useSafeRoutes";

interface LocationFilterScreenProps {
  onBack: () => void;
  onLocationSelected: (city: string, lat: number, lon: number) => void;
}

export function LocationFilterScreen({ onBack, onLocationSelected }: LocationFilterScreenProps) {
  const { selectedLocation, searchQuery, setSearchQuery, suggestions, loading, selectLocation, clearLocation } = useLocationFilter();

  const handleSelectLocation = (location: any) => {
    selectLocation(location);
    onLocationSelected(location.city, location.latitude, location.longitude);
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="text-[#94A3B8]">
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          <h1 className="text-xl font-bold text-white">Filtrar Localização</h1>
          <div className="w-6"></div>
        </div>
        <p className="text-[#94A3B8] text-sm text-center">Escolha uma cidade para ver notícias locais</p>
      </div>

      {/* Search Bar */}
      <div className="px-6 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Digite uma cidade..."
            className="w-full bg-[#1E293B] text-white rounded-2xl pl-12 pr-4 py-4 border border-[#334155] focus:border-[#0EA5E9] focus:outline-none"
          />
          {loading && (
            <Loader className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#0EA5E9] animate-spin" />
          )}
        </div>
      </div>

      {/* Selected Location */}
      {selectedLocation && (
        <div className="px-6 mb-6">
          <div className="bg-gradient-to-br from-[#0EA5E9]/20 to-[#0284C7]/10 rounded-2xl p-5 border border-[#0EA5E9]/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-[#0EA5E9]/20 p-3 rounded-xl">
                  <MapPin className="w-6 h-6 text-[#0EA5E9]" />
                </div>
                <div>
                  <p className="text-white font-semibold">{selectedLocation.city}</p>
                  <p className="text-[#94A3B8] text-sm">{selectedLocation.state}, {selectedLocation.country}</p>
                </div>
              </div>
              <button onClick={clearLocation} className="text-[#EF4444]">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="px-6 space-y-2">
          <h2 className="text-white font-semibold mb-3">Sugestões</h2>
          {suggestions.map((location, index) => (
            <button
              key={index}
              onClick={() => handleSelectLocation(location)}
              className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#0EA5E9]/20 p-2 rounded-xl">
                  <MapPin className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="text-left">
                  <p className="text-white font-medium">{location.city}</p>
                  <p className="text-[#94A3B8] text-sm">{location.state}, {location.country}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#64748B]" />
            </button>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && searchQuery.length >= 3 && suggestions.length === 0 && (
        <div className="px-6 py-12 text-center">
          <div className="bg-[#1E293B] rounded-2xl p-8 border border-[#334155]">
            <MapPin className="w-12 h-12 text-[#64748B] mx-auto mb-4" />
            <p className="text-white font-medium mb-2">Nenhuma cidade encontrada</p>
            <p className="text-[#94A3B8] text-sm">Tente buscar por outra cidade</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface SafeRouteScreenProps {
  onBack: () => void;
}

export function SafeRouteScreen({ onBack }: SafeRouteScreenProps) {
  const { origin, setOrigin, destination, setDestination, routes, selectedRoute, selectRoute, loading, clearRoutes } = useSafeRoutes();

  const handleSetOrigin = () => {
    // Simula definir origem (em produção, usar geolocalização ou busca)
    setOrigin({
      latitude: -23.5505,
      longitude: -46.6333,
      name: 'Sua Localização'
    });
  };

  const handleSetDestination = () => {
    // Simula definir destino (em produção, usar busca de endereço)
    setDestination({
      latitude: -23.5629,
      longitude: -46.6544,
      name: 'Av. Paulista, 1000'
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="text-[#94A3B8]">
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          <h1 className="text-xl font-bold text-white">Rota Segura</h1>
          <button onClick={clearRoutes} className="text-[#EF4444] text-sm">
            Limpar
          </button>
        </div>
        <p className="text-[#94A3B8] text-sm text-center">Encontre o caminho mais seguro</p>
      </div>

      {/* Origin & Destination */}
      <div className="px-6 mb-6 space-y-3">
        <button
          onClick={handleSetOrigin}
          className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all flex items-center gap-3"
        >
          <div className="bg-[#10B981]/20 p-3 rounded-xl">
            <MapPin className="w-5 h-5 text-[#10B981]" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[#94A3B8] text-xs">Origem</p>
            <p className="text-white font-medium">{origin?.name || 'Definir origem'}</p>
          </div>
        </button>

        <button
          onClick={handleSetDestination}
          className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all flex items-center gap-3"
        >
          <div className="bg-[#EF4444]/20 p-3 rounded-xl">
            <Navigation className="w-5 h-5 text-[#EF4444]" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[#94A3B8] text-xs">Destino</p>
            <p className="text-white font-medium">{destination?.name || 'Definir destino'}</p>
          </div>
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="px-6 py-12 text-center">
          <Loader className="w-12 h-12 text-[#0EA5E9] mx-auto mb-4 animate-spin" />
          <p className="text-white font-medium">Calculando rotas seguras...</p>
        </div>
      )}

      {/* Routes */}
      {!loading && routes.length > 0 && (
        <div className="px-6 space-y-3">
          <h2 className="text-white font-semibold mb-3">Rotas Disponíveis</h2>
          {routes.map((route) => {
            const isSelected = selectedRoute?.id === route.id;
            const safetyColor = route.safetyScore >= 8 
              ? 'text-[#10B981]' 
              : route.safetyScore >= 6 
              ? 'text-[#F59E0B]' 
              : 'text-[#EF4444]';

            const borderColor = isSelected ? 'border-[#0EA5E9]' : 'border-[#334155]';

            return (
              <button
                key={route.id}
                onClick={() => selectRoute(route)}
                className={`w-full bg-[#1E293B] rounded-2xl p-5 border ${borderColor} hover:border-[#0EA5E9] transition-all`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${route.safetyScore >= 8 ? 'bg-[#10B981]/20' : route.safetyScore >= 6 ? 'bg-[#F59E0B]/20' : 'bg-[#EF4444]/20'} p-3 rounded-xl`}>
                      <Shield className={`w-6 h-6 ${safetyColor}`} />
                    </div>
                    <div className="text-left">
                      <p className="text-white font-semibold">Rota {route.id}</p>
                      <p className={`text-sm font-bold ${safetyColor}`}>
                        Segurança: {route.safetyScore.toFixed(1)}/10
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="bg-[#0EA5E9] p-2 rounded-full">
                      <Navigation className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                    <MapPin className="w-4 h-4 text-[#0EA5E9] mx-auto mb-1" />
                    <p className="text-white text-sm font-semibold">{(route.distance / 1000).toFixed(1)} km</p>
                    <p className="text-[#94A3B8] text-xs">Distância</p>
                  </div>
                  <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                    <Clock className="w-4 h-4 text-[#0EA5E9] mx-auto mb-1" />
                    <p className="text-white text-sm font-semibold">{route.duration} min</p>
                    <p className="text-[#94A3B8] text-xs">Tempo</p>
                  </div>
                  <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                    <AlertTriangle className="w-4 h-4 text-[#0EA5E9] mx-auto mb-1" />
                    <p className="text-white text-sm font-semibold">{route.incidents}</p>
                    <p className="text-[#94A3B8] text-xs">Alertas</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && routes.length === 0 && origin && destination && (
        <div className="px-6 py-12 text-center">
          <div className="bg-[#1E293B] rounded-2xl p-8 border border-[#334155]">
            <Navigation className="w-12 h-12 text-[#64748B] mx-auto mb-4" />
            <p className="text-white font-medium mb-2">Nenhuma rota encontrada</p>
            <p className="text-[#94A3B8] text-sm">Tente definir origem e destino novamente</p>
          </div>
        </div>
      )}
    </div>
  );
}
