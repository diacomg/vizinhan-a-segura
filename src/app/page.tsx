"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Shield, MapPin, Home, Users, Settings, Bell, Search, AlertTriangle, Clock, CheckCircle, MessageSquare, ChevronRight, Menu, Plus, Info, Star, Zap, Sun, AlertCircle, Phone, Eye, Lock, User, FileText, Globe, Volume2, Wifi, Circle, RefreshCw, Mail, LogOut, CreditCard, Award, TrendingUp, Activity, Navigation, Camera, Upload, X, Check, BarChart3, Calendar, MapPinned, Route, History, Crown, Sparkles, ArrowRight, Play, Pause, RotateCcw } from "lucide-react";

// Importação dinâmica do MapView para evitar SSR
const MapView = dynamic(() => import("@/components/MapView"), {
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

type Screen = 
  | "splash"
  | "home"
  | "map"
  | "alert-quick"
  | "alert-detail"
  | "alert-view"
  | "alert-success"
  | "community"
  | "travel-mode"
  | "safe-route"
  | "navigation"
  | "route-history"
  | "search-neighborhood"
  | "location-filter"
  | "news"
  | "news-detail"
  | "statistics"
  | "profile"
  | "about"
  | "premium";

// Mock data para notícias
const mockNews = [
  {
    id: "1",
    title: "Operação policial prende quadrilha em São Paulo",
    summary: "Polícia Civil realiza operação e prende 12 pessoas envolvidas em roubos na região central.",
    content: "A Polícia Civil de São Paulo realizou nesta manhã uma grande operação que resultou na prisão de 12 pessoas envolvidas em uma série de roubos na região central da cidade.",
    source: "G1 São Paulo",
    city: "São Paulo",
    urgency: "high" as const,
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    latitude: -23.5505,
    longitude: -46.6333
  },
  {
    id: "2",
    title: "Novo sistema de câmeras de segurança instalado",
    summary: "Prefeitura instala 50 novas câmeras de monitoramento em pontos estratégicos.",
    content: "A Prefeitura de São Paulo anunciou hoje a instalação de 50 novas câmeras de segurança em pontos estratégicos da cidade, reforçando o sistema de monitoramento urbano.",
    source: "Folha de S.Paulo",
    city: "São Paulo",
    urgency: "medium" as const,
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    latitude: -23.5505,
    longitude: -46.6333
  },
  {
    id: "3",
    title: "Índices de criminalidade caem 15% no último trimestre",
    summary: "Dados da Secretaria de Segurança mostram redução significativa nos crimes contra o patrimônio.",
    content: "Os dados divulgados pela Secretaria de Segurança Pública mostram uma redução de 15% nos índices de criminalidade no último trimestre, com destaque para a queda nos crimes contra o patrimônio.",
    source: "Estadão",
    city: "São Paulo",
    urgency: "low" as const,
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    latitude: -23.5505,
    longitude: -46.6333
  }
];

// Lista de cidades brasileiras (grandes e pequenas)
const brazilianCities = [
  // Capitais e grandes cidades
  "São Paulo - SP",
  "Rio de Janeiro - RJ",
  "Brasília - DF",
  "Salvador - BA",
  "Fortaleza - CE",
  "Belo Horizonte - MG",
  "Manaus - AM",
  "Curitiba - PR",
  "Recife - PE",
  "Porto Alegre - RS",
  "Belém - PA",
  "Goiânia - GO",
  "Guarulhos - SP",
  "Campinas - SP",
  "São Luís - MA",
  "São Gonçalo - RJ",
  "Maceió - AL",
  "Duque de Caxias - RJ",
  "Natal - RN",
  "Teresina - PI",
  // Cidades médias
  "Campo Grande - MS",
  "São Bernardo do Campo - SP",
  "Nova Iguaçu - RJ",
  "João Pessoa - PB",
  "Santo André - SP",
  "Osasco - SP",
  "Jaboatão dos Guararapes - PE",
  "Ribeirão Preto - SP",
  "Uberlândia - MG",
  "Sorocaba - SP",
  "Contagem - MG",
  "Aracaju - SE",
  "Feira de Santana - BA",
  "Cuiabá - MT",
  "Joinville - SC",
  "Juiz de Fora - MG",
  "Londrina - PR",
  "Aparecida de Goiânia - GO",
  "Porto Velho - RO",
  "Ananindeua - PA",
  // Cidades pequenas
  "Jundiaí - SP",
  "Piracicaba - SP",
  "Bauru - SP",
  "Franca - SP",
  "São José dos Campos - SP",
  "Santos - SP",
  "Mogi das Cruzes - SP",
  "Diadema - SP",
  "Carapicuíba - SP",
  "Itaquaquecetuba - SP",
  "Petrópolis - RJ",
  "Volta Redonda - RJ",
  "Campos dos Goytacazes - RJ",
  "Niterói - RJ",
  "Betim - MG",
  "Montes Claros - MG",
  "Uberaba - MG",
  "Governador Valadares - MG",
  "Ipatinga - MG",
  "Blumenau - SC",
  "Caxias do Sul - RS",
  "Pelotas - RS",
  "Canoas - RS",
  "Cascavel - PR",
  "Foz do Iguaçu - PR",
  "Maringá - PR",
  "Ponta Grossa - PR",
  "Vitória - ES",
  "Vila Velha - ES",
  "Serra - ES",
  "Florianópolis - SC",
  "Palmas - TO",
  "Macapá - AP",
  "Boa Vista - RR",
  "Rio Branco - AC",
  "Santarém - PA",
  "Imperatriz - MA",
  "Mossoró - RN",
  "Petrolina - PE",
  "Caruaru - PE",
  "Arapiraca - AL",
  "Parnamirim - RN",
  "Caucaia - CE",
  "Vitória da Conquista - BA",
  "Ilhéus - BA",
  "Itabuna - BA",
  "Juazeiro - BA",
  "Lauro de Freitas - BA",
  "Camaçari - BA",
  "Paulista - PE",
  "Olinda - PE",
  "Cabo de Santo Agostinho - PE",
  "Garanhuns - PE",
];

export default function VizinhancaSegura() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [selectedAlertType, setSelectedAlertType] = useState<string | null>(null);
  const [travelModeActive, setTravelModeActive] = useState(false);
  
  // Estado para notícias (usando mock data)
  const [news, setNews] = useState(mockNews);
  const [loading, setLoading] = useState(false);
  const [userCity, setUserCity] = useState("Detectando localização...");
  const [locationLoading, setLocationLoading] = useState(true);
  
  // Estado para notificações
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    message: string;
    type: string;
    urgency: string;
  }>>([]);
  
  // Estado para coordenadas do mapa
  const [mapCenter, setMapCenter] = useState<[number, number]>([-23.5505, -46.6333]);
  const [mapZoom, setMapZoom] = useState(14);
  const [filterCity, setFilterCity] = useState<string | null>(null);

  // Estado para filtro de localidade
  const [showLocationFilter, setShowLocationFilter] = useState(false);
  const [citySearchTerm, setCitySearchTerm] = useState("");

  // Estado para navegação
  const [navigationActive, setNavigationActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [routeOrigin, setRouteOrigin] = useState("");
  const [routeDestination, setRouteDestination] = useState("");

  // Geolocalização em tempo real
  useEffect(() => {
    const getUserLocation = () => {
      if (typeof window !== 'undefined' && "geolocation" in navigator) {
        setLocationLoading(true);
        
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            
            // Atualiza coordenadas do mapa
            setMapCenter([latitude, longitude]);
            
            // Geocoding reverso para obter cidade
            try {
              const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=pt-BR`,
                {
                  headers: {
                    'User-Agent': 'VizinhancaSegura/1.0'
                  }
                }
              );
              
              if (!response.ok) {
                throw new Error('Erro ao buscar localização');
              }
              
              const data = await response.json();
              
              // Extrai cidade e estado
              const city = data.address?.city || data.address?.town || data.address?.municipality || "Cidade não identificada";
              const state = data.address?.state || "";
              const stateAbbr = state ? ` - ${state.substring(0, 2).toUpperCase()}` : "";
              
              const fullLocation = `${city}${stateAbbr}`;
              setUserCity(fullLocation);
              setLocationLoading(false);
              
              // Adiciona notificação de localização detectada
              setNotifications(prev => [{
                id: Date.now().toString(),
                title: "Localização Detectada",
                message: `Você está em ${fullLocation}`,
                type: "location",
                urgency: "low"
              }, ...prev]);
              
            } catch (error) {
              console.error("Erro ao obter cidade:", error);
              setUserCity("Localização detectada");
              setLocationLoading(false);
            }
          },
          (error) => {
            console.error("Erro ao obter localização:", error);
            setUserCity("São Paulo - SP");
            setMapCenter([-23.5505, -46.6333]);
            setLocationLoading(false);
            
            // Notifica usuário sobre erro
            setNotifications(prev => [{
              id: Date.now().toString(),
              title: "Localização não disponível",
              message: "Ative a localização para ver dados da sua cidade",
              type: "warning",
              urgency: "medium"
            }, ...prev]);
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
          }
        );
      } else {
        setUserCity("São Paulo - SP");
        setLocationLoading(false);
      }
    };

    // Obtém localização após splash screen
    if (currentScreen !== "splash") {
      getUserLocation();
    }
  }, [currentScreen]);

  // Atualiza localização em tempo real (a cada 30 segundos)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if ((currentScreen === "map" || travelModeActive) && "geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setMapCenter([latitude, longitude]);
        },
        (error) => {
          console.error("Erro ao monitorar localização:", error);
        },
        {
          enableHighAccuracy: true,
          maximumAge: 30000,
          timeout: 27000
        }
      );

      return () => {
        if (watchId !== undefined) {
          navigator.geolocation.clearWatch(watchId);
        }
      };
    }
  }, [currentScreen, travelModeActive]);

  useEffect(() => {
    // Splash screen por 2.5 segundos
    if (currentScreen === "splash") {
      const timer = setTimeout(() => setCurrentScreen("home"), 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Agora';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min atrás`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h atrás`;
    return `${Math.floor(diffInSeconds / 86400)} dias atrás`;
  };

  const refreshNews = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Filtrar cidades baseado na busca
  const filteredCities = brazilianCities.filter(city => 
    city.toLowerCase().includes(citySearchTerm.toLowerCase())
  );

  // Passos de navegação simulados
  const navigationSteps = [
    { instruction: "Siga em frente na Rua Augusta", distance: "500m", icon: ArrowRight },
    { instruction: "Vire à direita na Av. Paulista", distance: "1.2km", icon: ArrowRight },
    { instruction: "Continue reto por 800m", distance: "800m", icon: ArrowRight },
    { instruction: "Vire à esquerda na Rua Consolação", distance: "300m", icon: ArrowRight },
    { instruction: "Destino à direita", distance: "100m", icon: MapPinned },
  ];

  // Função para usar localização atual automaticamente
  const useCurrentLocation = async (field: 'origin' | 'destination') => {
    if (typeof window !== 'undefined' && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=pt-BR`,
              {
                headers: {
                  'User-Agent': 'VizinhancaSegura/1.0'
                }
              }
            );
            
            if (!response.ok) {
              throw new Error('Erro ao buscar endereço');
            }
            
            const data = await response.json();
            
            // Monta endereço completo
            const road = data.address?.road || "";
            const suburb = data.address?.suburb || data.address?.neighbourhood || "";
            const city = data.address?.city || data.address?.town || data.address?.municipality || "";
            const state = data.address?.state || "";
            
            let fullAddress = "";
            if (road) fullAddress += road;
            if (suburb) fullAddress += (fullAddress ? ", " : "") + suburb;
            if (city) fullAddress += (fullAddress ? " - " : "") + city;
            if (state) fullAddress += "/" + state.substring(0, 2).toUpperCase();
            
            if (field === 'origin') {
              setRouteOrigin(fullAddress || "Localização atual");
            } else {
              setRouteDestination(fullAddress || "Localização atual");
            }
            
          } catch (error) {
            console.error("Erro ao obter endereço:", error);
            if (field === 'origin') {
              setRouteOrigin("Localização atual");
            } else {
              setRouteDestination("Localização atual");
            }
          }
        },
        (error) => {
          console.error("Erro ao obter localização:", error);
          alert("Não foi possível obter sua localização. Verifique as permissões.");
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      alert("Geolocalização não disponível no seu navegador.");
    }
  };

  // Splash Screen
  if (currentScreen === "splash") {
    return (
      <div className="h-screen bg-gradient-to-br from-[#0A0E1A] via-[#0F1629] to-[#1A1F3A] flex flex-col items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-[#0EA5E9] blur-3xl opacity-20 rounded-full"></div>
          <div className="relative bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] p-8 rounded-3xl shadow-2xl">
            <Shield className="w-20 h-20 text-white" />
            <MapPin className="w-10 h-10 text-white absolute -bottom-2 -right-2 bg-[#0EA5E9] rounded-full p-1.5" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mt-8 tracking-tight">Vizinhança Segura</h1>
        <p className="text-[#94A3B8] mt-2 text-sm">Sua segurança em primeiro lugar</p>
        <div className="mt-12 flex gap-2">
          <div className="w-2 h-2 bg-[#0EA5E9] rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-[#0EA5E9] rounded-full animate-pulse delay-100"></div>
          <div className="w-2 h-2 bg-[#0EA5E9] rounded-full animate-pulse delay-200"></div>
        </div>
      </div>
    );
  }

  // Notificações Push (aparece em todas as telas)
  const NotificationPush = () => {
    if (notifications.length === 0) return null;
    const latestNotification = notifications[0];
    
    const bgColor = latestNotification.urgency === 'high' 
      ? 'from-[#DC2626] to-[#EF4444]'
      : latestNotification.urgency === 'medium'
      ? 'from-[#F59E0B] to-[#D97706]'
      : 'from-[#0EA5E9] to-[#0284C7]';

    return (
      <div className={`fixed top-4 left-4 right-4 z-50 bg-gradient-to-r ${bgColor} rounded-2xl p-4 shadow-2xl animate-in slide-in-from-top duration-300`}>
        <div className="flex items-start gap-3">
          <div className="bg-white/20 p-2 rounded-xl">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">{latestNotification.title}</p>
            <p className="text-white/90 text-xs mt-0.5">{latestNotification.message}</p>
          </div>
          <button onClick={() => clearNotification(latestNotification.id)} className="text-white/80 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  // Bottom Navigation
  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0F1629]/95 backdrop-blur-xl border-t border-[#1E293B] px-6 py-3 safe-area-bottom z-40">
      <div className="flex justify-around items-center max-w-md mx-auto">
        <button onClick={() => setCurrentScreen("home")} className={`flex flex-col items-center gap-1 ${currentScreen === "home" ? "text-[#0EA5E9]" : "text-[#64748B]"}`}>
          <Home className="w-6 h-6" />
          <span className="text-xs font-medium">Início</span>
        </button>
        <button onClick={() => setCurrentScreen("map")} className={`flex flex-col items-center gap-1 ${currentScreen === "map" ? "text-[#0EA5E9]" : "text-[#64748B]"}`}>
          <MapPin className="w-6 h-6" />
          <span className="text-xs font-medium">Mapa</span>
        </button>
        <button onClick={() => setCurrentScreen("community")} className={`flex flex-col items-center gap-1 ${currentScreen === "community" ? "text-[#0EA5E9]" : "text-[#64748B]"}`}>
          <Users className="w-6 h-6" />
          <span className="text-xs font-medium">Comunidade</span>
        </button>
        <button onClick={() => setCurrentScreen("profile")} className={`flex flex-col items-center gap-1 ${currentScreen === "profile" ? "text-[#0EA5E9]" : "text-[#64748B]"}`}>
          <User className="w-6 h-6" />
          <span className="text-xs font-medium">Perfil</span>
        </button>
      </div>
    </div>
  );

  // Safe Route Screen - Planejamento de rota segura
  if (currentScreen === "safe-route") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Rota Segura</h1>
            <div className="w-6"></div>
          </div>
          <p className="text-[#94A3B8] text-sm text-center">Planeje sua rota com segurança</p>
        </div>

        <div className="px-6 space-y-4">
          {/* Origem */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#10B981]/20 p-2 rounded-xl">
                <MapPin className="w-5 h-5 text-[#10B981]" />
              </div>
              <p className="text-white font-semibold">Origem</p>
            </div>
            <input
              type="text"
              placeholder="Digite o endereço de origem..."
              value={routeOrigin}
              onChange={(e) => setRouteOrigin(e.target.value)}
              className="w-full bg-[#0F1629] text-white rounded-xl px-4 py-3 border border-[#334155] focus:border-[#0EA5E9] outline-none"
            />
            <button 
              onClick={() => useCurrentLocation('origin')}
              className="text-[#0EA5E9] text-sm mt-2 hover:text-[#0284C7] transition-colors"
            >
              Usar localização atual
            </button>
          </div>

          {/* Destino */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#EF4444]/20 p-2 rounded-xl">
                <MapPinned className="w-5 h-5 text-[#EF4444]" />
              </div>
              <p className="text-white font-semibold">Destino</p>
            </div>
            <input
              type="text"
              placeholder="Digite o endereço de destino..."
              value={routeDestination}
              onChange={(e) => setRouteDestination(e.target.value)}
              className="w-full bg-[#0F1629] text-white rounded-xl px-4 py-3 border border-[#334155] focus:border-[#0EA5E9] outline-none"
            />
            <button 
              onClick={() => useCurrentLocation('destination')}
              className="text-[#0EA5E9] text-sm mt-2 hover:text-[#0284C7] transition-colors"
            >
              Usar localização atual
            </button>
          </div>

          {/* Opções de Rota */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <p className="text-white font-semibold mb-4">Preferências</p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[#94A3B8] text-sm">Evitar áreas de risco</span>
                <div className="w-12 h-6 bg-[#10B981] rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#94A3B8] text-sm">Rota mais rápida</span>
                <div className="w-12 h-6 bg-[#334155] rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#94A3B8] text-sm">Evitar pedágios</span>
                <div className="w-12 h-6 bg-[#334155] rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Rotas Sugeridas */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold">Rotas Disponíveis</h3>
            
            {/* Rota 1 - Mais Segura */}
            <div className="bg-gradient-to-br from-[#10B981]/20 to-[#059669]/10 rounded-2xl p-5 border-2 border-[#10B981]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#10B981]" />
                  <span className="text-white font-semibold">Rota Mais Segura</span>
                </div>
                <span className="bg-[#10B981] text-white text-xs px-2 py-1 rounded-full font-semibold">RECOMENDADA</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <p className="text-white font-bold">8.5 km</p>
                  <p className="text-[#94A3B8] text-xs">Distância</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold">18 min</p>
                  <p className="text-[#94A3B8] text-xs">Tempo</p>
                </div>
                <div className="text-center">
                  <p className="text-[#10B981] font-bold">0</p>
                  <p className="text-[#94A3B8] text-xs">Riscos</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setNavigationActive(true);
                  setCurrentScreen("navigation");
                }}
                className="w-full bg-gradient-to-r from-[#10B981] to-[#059669] rounded-xl py-3 text-white font-semibold"
              >
                Iniciar Navegação
              </button>
            </div>

            {/* Rota 2 - Mais Rápida */}
            <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#F59E0B]" />
                  <span className="text-white font-semibold">Rota Mais Rápida</span>
                </div>
                <span className="bg-[#F59E0B]/20 text-[#F59E0B] text-xs px-2 py-1 rounded-full font-semibold">2 ALERTAS</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <p className="text-white font-bold">6.2 km</p>
                  <p className="text-[#94A3B8] text-xs">Distância</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold">12 min</p>
                  <p className="text-[#94A3B8] text-xs">Tempo</p>
                </div>
                <div className="text-center">
                  <p className="text-[#F59E0B] font-bold">2</p>
                  <p className="text-[#94A3B8] text-xs">Riscos</p>
                </div>
              </div>
              <button className="w-full bg-[#334155] rounded-xl py-3 text-white font-semibold">
                Selecionar Rota
              </button>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Navigation Screen - Navegação passo a passo
  if (currentScreen === "navigation") {
    return (
      <div className="min-h-screen bg-[#0A0E1A]">
        <NotificationPush />
        
        {/* Mapa de Navegação */}
        <div className="h-[50vh] relative">
          <MapView
            center={mapCenter}
            zoom={16}
            showUserLocation={true}
            userLocation={mapCenter}
          />
          
          {/* Overlay de Informações */}
          <div className="absolute top-6 left-6 right-6 z-10">
            <div className="bg-[#1E293B]/95 backdrop-blur-xl rounded-2xl p-4 border border-[#334155]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="bg-[#10B981] w-3 h-3 rounded-full animate-pulse"></div>
                  <span className="text-white font-semibold text-sm">Navegação Ativa</span>
                </div>
                <button 
                  onClick={() => {
                    setNavigationActive(false);
                    setCurrentScreen("safe-route");
                  }}
                  className="text-[#EF4444] text-sm font-semibold"
                >
                  Encerrar
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-[#0EA5E9]/20 p-2 rounded-xl">
                  <Navigation className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold">{navigationSteps[currentStep].instruction}</p>
                  <p className="text-[#94A3B8] text-sm">{navigationSteps[currentStep].distance}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Botão SOS */}
          <button className="absolute bottom-6 right-6 z-10 bg-gradient-to-br from-[#EF4444] to-[#DC2626] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl">
            <Phone className="w-8 h-8 text-white" />
          </button>
        </div>

        {/* Painel de Navegação */}
        <div className="bg-[#0F1629] px-6 py-6">
          {/* Estatísticas da Viagem */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-[#1E293B] rounded-xl p-3 text-center border border-[#334155]">
              <p className="text-white font-bold text-lg">5.2 km</p>
              <p className="text-[#94A3B8] text-xs">Restante</p>
            </div>
            <div className="bg-[#1E293B] rounded-xl p-3 text-center border border-[#334155]">
              <p className="text-white font-bold text-lg">12 min</p>
              <p className="text-[#94A3B8] text-xs">Chegada</p>
            </div>
            <div className="bg-[#1E293B] rounded-xl p-3 text-center border border-[#334155]">
              <p className="text-[#10B981] font-bold text-lg">45 km/h</p>
              <p className="text-[#94A3B8] text-xs">Velocidade</p>
            </div>
          </div>

          {/* Próximos Passos */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155] mb-6">
            <h3 className="text-white font-semibold mb-4">Próximos Passos</h3>
            <div className="space-y-3">
              {navigationSteps.slice(currentStep, currentStep + 3).map((step, index) => (
                <div key={index} className={`flex items-center gap-3 ${index === 0 ? 'opacity-100' : 'opacity-50'}`}>
                  <div className={`${index === 0 ? 'bg-[#0EA5E9]' : 'bg-[#334155]'} p-2 rounded-xl`}>
                    <step.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{step.instruction}</p>
                    <p className="text-[#64748B] text-xs">{step.distance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alertas na Rota */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Alertas na Rota</h3>
              <span className="bg-[#10B981]/20 text-[#10B981] text-xs px-2 py-1 rounded-full font-semibold">SEGURO</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#10B981]/20 p-3 rounded-xl">
                <Shield className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <p className="text-white font-medium text-sm">Nenhum alerta detectado</p>
                <p className="text-[#94A3B8] text-xs">Sua rota está segura</p>
              </div>
            </div>
          </div>

          {/* Simulação de Navegação */}
          <div className="mt-6 flex gap-3">
            <button 
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              className="flex-1 bg-[#334155] rounded-xl py-3 text-white font-semibold"
            >
              Passo Anterior
            </button>
            <button 
              onClick={() => setCurrentStep(Math.min(navigationSteps.length - 1, currentStep + 1))}
              className="flex-1 bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] rounded-xl py-3 text-white font-semibold"
            >
              Próximo Passo
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Alert Quick Screen - Envio rápido de alertas
  if (currentScreen === "alert-quick") {
    const alertTypes = [
      { id: "robbery", icon: AlertTriangle, label: "Assalto", color: "from-[#EF4444] to-[#DC2626]" },
      { id: "suspicious", icon: Eye, label: "Movimento Suspeito", color: "from-[#F59E0B] to-[#D97706]" },
      { id: "shooting", icon: Volume2, label: "Tiroteio", color: "from-[#DC2626] to-[#991B1B]" },
      { id: "noise", icon: Volume2, label: "Barulho", color: "from-[#8B5CF6] to-[#7C3AED]" },
      { id: "weather", icon: Sun, label: "Clima", color: "from-[#0EA5E9] to-[#0284C7]" },
      { id: "traffic", icon: Navigation, label: "Trânsito", color: "from-[#F59E0B] to-[#D97706]" },
      { id: "fire", icon: AlertCircle, label: "Incêndio", color: "from-[#EF4444] to-[#DC2626]" },
    ];

    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Enviar Alerta</h1>
            <div className="w-6"></div>
          </div>
          <p className="text-[#94A3B8] text-sm text-center">Selecione o tipo de alerta</p>
        </div>

        <div className="px-6 grid grid-cols-2 gap-4">
          {alertTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => {
                setSelectedAlertType(type.id);
                setCurrentScreen("alert-detail");
              }}
              className={`bg-gradient-to-br ${type.color} rounded-2xl p-6 border border-white/10 hover:scale-105 transition-transform`}
            >
              <type.icon className="w-10 h-10 text-white mx-auto mb-3" />
              <p className="text-white font-semibold text-center">{type.label}</p>
            </button>
          ))}
        </div>

        <div className="px-6 mt-6">
          <div className="bg-[#1E293B] rounded-2xl p-4 border border-[#334155]">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-[#10B981] mt-0.5" />
              <div>
                <p className="text-white font-semibold text-sm mb-1">100% Anônimo</p>
                <p className="text-[#94A3B8] text-xs leading-relaxed">
                  Seus alertas são completamente anônimos. Ninguém saberá quem enviou.
                </p>
              </div>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Alert Detail Screen - Envio detalhado
  if (currentScreen === "alert-detail") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("alert-quick")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Detalhes do Alerta</h1>
            <div className="w-6"></div>
          </div>
        </div>

        <div className="px-6 space-y-4">
          {/* Upload de Foto */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <p className="text-white font-semibold mb-3">Foto (Opcional)</p>
            <button className="w-full bg-[#0F1629] border-2 border-dashed border-[#334155] rounded-xl p-8 hover:border-[#0EA5E9] transition-colors">
              <Camera className="w-10 h-10 text-[#64748B] mx-auto mb-2" />
              <p className="text-[#94A3B8] text-sm">Adicionar foto</p>
            </button>
          </div>

          {/* Descrição */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <p className="text-white font-semibold mb-3">Descrição</p>
            <textarea
              placeholder="Descreva o que aconteceu..."
              className="w-full bg-[#0F1629] text-white rounded-xl p-4 border border-[#334155] focus:border-[#0EA5E9] outline-none resize-none h-32"
            />
          </div>

          {/* Localização */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-semibold">Localização</p>
              <button className="text-[#0EA5E9] text-sm">Ajustar no mapa</button>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#0EA5E9]" />
              <p className="text-[#94A3B8] text-sm">{userCity}</p>
            </div>
          </div>

          {/* Urgência */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <p className="text-white font-semibold mb-3">Nível de Urgência</p>
            <div className="grid grid-cols-3 gap-3">
              <button className="bg-[#10B981]/20 border border-[#10B981] rounded-xl p-3 text-[#10B981] font-semibold">
                Baixa
              </button>
              <button className="bg-[#F59E0B]/20 border border-[#F59E0B] rounded-xl p-3 text-[#F59E0B] font-semibold">
                Média
              </button>
              <button className="bg-[#EF4444]/20 border border-[#EF4444] rounded-xl p-3 text-[#EF4444] font-semibold">
                Alta
              </button>
            </div>
          </div>

          {/* Botão Enviar */}
          <button
            onClick={() => setCurrentScreen("alert-success")}
            className="w-full bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] rounded-2xl py-4 text-white font-bold text-lg"
          >
            Enviar Alerta
          </button>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Alert Success Screen
  if (currentScreen === "alert-success") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] flex flex-col items-center justify-center px-6">
        <div className="bg-gradient-to-br from-[#10B981] to-[#059669] w-24 h-24 rounded-full flex items-center justify-center mb-6">
          <Check className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Alerta Enviado!</h1>
        <p className="text-[#94A3B8] text-center mb-8">
          Seu alerta foi enviado com sucesso e está aguardando validação da comunidade.
        </p>
        <button
          onClick={() => setCurrentScreen("map")}
          className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] rounded-2xl px-8 py-4 text-white font-semibold"
        >
          Ver no Mapa
        </button>
      </div>
    );
  }

  // Travel Mode Screen
  if (currentScreen === "travel-mode") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Modo Viagem</h1>
            <div className="w-6"></div>
          </div>
          <p className="text-[#94A3B8] text-sm text-center">Monitoramento contínuo de segurança</p>
        </div>

        <div className="px-6 space-y-6">
          {/* Toggle Modo Viagem */}
          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-3xl p-8 border border-[#334155] text-center">
            <div className={`w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center ${travelModeActive ? 'bg-gradient-to-br from-[#10B981] to-[#059669]' : 'bg-[#334155]'}`}>
              <Shield className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {travelModeActive ? "Modo Ativo" : "Modo Inativo"}
            </h2>
            <p className="text-[#94A3B8] text-sm mb-6">
              {travelModeActive 
                ? "Você está sendo monitorado em tempo real" 
                : "Ative para receber alertas durante sua viagem"}
            </p>
            <button
              onClick={() => setTravelModeActive(!travelModeActive)}
              className={`w-full rounded-2xl py-4 font-bold text-lg ${
                travelModeActive
                  ? 'bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white'
                  : 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white'
              }`}
            >
              {travelModeActive ? "Desativar" : "Ativar Modo Viagem"}
            </button>
          </div>

          {/* Status da Área */}
          {travelModeActive && (
            <>
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-white font-semibold">Risco da Área Atual</p>
                  <div className="bg-[#10B981]/20 px-3 py-1 rounded-full">
                    <span className="text-[#10B981] text-sm font-semibold">Baixo</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#0EA5E9]" />
                  <p className="text-[#94A3B8] text-sm">{userCity}</p>
                </div>
              </div>

              <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
                <p className="text-white font-semibold mb-4">Alertas Automáticos</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[#94A3B8] text-sm">Notificar áreas de risco</span>
                    <div className="w-12 h-6 bg-[#10B981] rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#94A3B8] text-sm">Sugerir rotas seguras</span>
                    <div className="w-12 h-6 bg-[#10B981] rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#94A3B8] text-sm">Alertas de emergência</span>
                    <div className="w-12 h-6 bg-[#10B981] rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <BottomNav />
      </div>
    );
  }

  // Statistics Screen
  if (currentScreen === "statistics") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Estatísticas</h1>
            <button 
              onClick={() => setShowLocationFilter(!showLocationFilter)}
              className="text-[#0EA5E9]"
            >
              <MapPin className="w-6 h-6" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-2">
            <p className="text-[#94A3B8] text-sm text-center">{filterCity || userCity}</p>
            <button 
              onClick={() => setShowLocationFilter(!showLocationFilter)}
              className="text-[#0EA5E9] text-sm"
            >
              • Alterar
            </button>
          </div>
        </div>

        {/* Filtro de Localidade */}
        {showLocationFilter && (
          <div className="px-6 mb-6">
            <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Filtrar por Cidade</h3>
                <button 
                  onClick={() => setShowLocationFilter(false)}
                  className="text-[#64748B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
                <input
                  type="text"
                  placeholder="Digite a cidade..."
                  value={citySearchTerm}
                  onChange={(e) => setCitySearchTerm(e.target.value)}
                  className="w-full bg-[#0F1629] text-white rounded-xl pl-10 pr-4 py-3 border border-[#334155] focus:border-[#0EA5E9] outline-none"
                />
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto">
                {filteredCities.length > 0 ? (
                  filteredCities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setFilterCity(city);
                        setUserCity(city);
                        setShowLocationFilter(false);
                        setCitySearchTerm("");
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                        (filterCity || userCity) === city
                          ? 'bg-[#0EA5E9]/20 text-[#0EA5E9] border border-[#0EA5E9]'
                          : 'bg-[#0F1629] text-[#94A3B8] hover:bg-[#0F1629]/50'
                      }`}
                    >
                      {city}
                    </button>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-[#64748B] text-sm">Nenhuma cidade encontrada</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="px-6 space-y-6">
          {/* Mapa de Calor Ampliado */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h2 className="text-white font-semibold mb-4">Mapa de Calor</h2>
            <div className="bg-[#0F1629] rounded-xl h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/30 via-[#F59E0B]/30 to-[#EF4444]/30"></div>
            </div>
          </div>

          {/* Tipos de Crime */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h2 className="text-white font-semibold mb-4">Tipos de Ocorrência</h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#94A3B8] text-sm">Assaltos</span>
                  <span className="text-white font-semibold">42%</span>
                </div>
                <div className="w-full bg-[#0F1629] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#EF4444] to-[#DC2626] h-2 rounded-full" style={{ width: '42%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#94A3B8] text-sm">Movimento Suspeito</span>
                  <span className="text-white font-semibold">28%</span>
                </div>
                <div className="w-full bg-[#0F1629] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#F59E0B] to-[#D97706] h-2 rounded-full" style={{ width: '28%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#94A3B8] text-sm">Trânsito</span>
                  <span className="text-white font-semibold">18%</span>
                </div>
                <div className="w-full bg-[#0F1629] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] h-2 rounded-full" style={{ width: '18%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#94A3B8] text-sm">Outros</span>
                  <span className="text-white font-semibold">12%</span>
                </div>
                <div className="w-full bg-[#0F1629] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] h-2 rounded-full" style={{ width: '12%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Horários Mais Perigosos */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h2 className="text-white font-semibold mb-4">Horários de Maior Risco</h2>
            <div className="grid grid-cols-4 gap-2">
              {['00h', '06h', '12h', '18h', '20h', '22h', '23h', '01h'].map((hour, index) => (
                <div key={hour} className="bg-[#0F1629] rounded-xl p-3 text-center">
                  <p className="text-[#94A3B8] text-xs mb-1">{hour}</p>
                  <div className={`w-full h-12 rounded-lg ${
                    index === 4 || index === 5 || index === 6 
                      ? 'bg-gradient-to-t from-[#EF4444] to-[#F59E0B]' 
                      : 'bg-gradient-to-t from-[#10B981] to-[#0EA5E9]'
                  }`}></div>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking de Bairros */}
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h2 className="text-white font-semibold mb-4">Ranking de Segurança</h2>
            <div className="space-y-3">
              {[
                { name: "Jardim Paulista", score: 8.5, trend: "up" },
                { name: "Vila Madalena", score: 7.8, trend: "up" },
                { name: "Pinheiros", score: 7.2, trend: "down" },
                { name: "Centro", score: 6.1, trend: "down" },
              ].map((neighborhood, index) => (
                <div key={neighborhood.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      index === 0 ? 'bg-[#F59E0B] text-white' : 'bg-[#334155] text-[#94A3B8]'
                    }`}>
                      {index + 1}
                    </div>
                    <span className="text-white font-medium">{neighborhood.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#10B981] font-bold">{neighborhood.score}</span>
                    {neighborhood.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-[#EF4444] rotate-180" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Search Neighborhood Screen
  if (currentScreen === "search-neighborhood") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Buscar Bairro</h1>
            <div className="w-6"></div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type="text"
              placeholder="Digite o nome do bairro..."
              className="w-full bg-[#1E293B] text-white rounded-2xl pl-12 pr-4 py-4 border border-[#334155] focus:border-[#0EA5E9] outline-none"
            />
          </div>
        </div>

        <div className="px-6 space-y-4">
          {[
            { name: "Jardim Paulista", score: 8.5, alerts: 3, image: "from-[#10B981]/30 to-[#059669]/20" },
            { name: "Vila Madalena", score: 7.8, alerts: 5, image: "from-[#F59E0B]/30 to-[#D97706]/20" },
            { name: "Pinheiros", score: 7.2, alerts: 8, image: "from-[#0EA5E9]/30 to-[#0284C7]/20" },
          ].map((neighborhood) => (
            <div key={neighborhood.name} className="bg-[#1E293B] rounded-2xl overflow-hidden border border-[#334155]">
              <div className={`h-32 bg-gradient-to-br ${neighborhood.image}`}></div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-bold text-lg">{neighborhood.name}</h3>
                  <div className="bg-[#10B981]/20 px-3 py-1 rounded-full">
                    <span className="text-[#10B981] font-bold">{neighborhood.score}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-[#0F1629] rounded-xl p-2 text-center">
                    <p className="text-white font-bold">{neighborhood.alerts}</p>
                    <p className="text-[#94A3B8] text-xs">Alertas</p>
                  </div>
                  <div className="bg-[#0F1629] rounded-xl p-2 text-center">
                    <p className="text-white font-bold">127</p>
                    <p className="text-[#94A3B8] text-xs">Usuários</p>
                  </div>
                  <div className="bg-[#0F1629] rounded-xl p-2 text-center">
                    <p className="text-white font-bold">24h</p>
                    <p className="text-[#94A3B8] text-xs">Período</p>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] rounded-xl py-3 text-white font-semibold">
                  Ver no Mapa
                </button>
              </div>
            </div>
          ))}
        </div>

        <BottomNav />
      </div>
    );
  }

  // Route History Screen
  if (currentScreen === "route-history") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Histórico de Rotas</h1>
            <div className="w-6"></div>
          </div>
          <p className="text-[#94A3B8] text-sm text-center">Suas rotas seguras recentes</p>
        </div>

        <div className="px-6 space-y-4">
          {[
            { origin: "Casa", destination: "Trabalho", distance: "8.5 km", time: "18 min", risks: 2, date: "Hoje, 08:30" },
            { origin: "Shopping", destination: "Casa", distance: "12.3 km", time: "25 min", risks: 0, date: "Ontem, 19:45" },
            { origin: "Academia", destination: "Mercado", distance: "3.2 km", time: "9 min", risks: 1, date: "Ontem, 18:20" },
          ].map((route, index) => (
            <div key={index} className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-[#0F1629] rounded-xl p-3 h-20 w-20 flex-shrink-0">
                  <Route className="w-full h-full text-[#0EA5E9]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-[#10B981]" />
                    <span className="text-white font-semibold">{route.origin}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPinned className="w-4 h-4 text-[#EF4444]" />
                    <span className="text-white font-semibold">{route.destination}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="bg-[#0F1629] rounded-xl p-2 text-center">
                  <p className="text-white font-bold text-sm">{route.distance}</p>
                  <p className="text-[#94A3B8] text-xs">Distância</p>
                </div>
                <div className="bg-[#0F1629] rounded-xl p-2 text-center">
                  <p className="text-white font-bold text-sm">{route.time}</p>
                  <p className="text-[#94A3B8] text-xs">Tempo</p>
                </div>
                <div className="bg-[#0F1629] rounded-xl p-2 text-center">
                  <p className={`font-bold text-sm ${route.risks === 0 ? 'text-[#10B981]' : 'text-[#F59E0B]'}`}>
                    {route.risks}
                  </p>
                  <p className="text-[#94A3B8] text-xs">Riscos</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-[#64748B] text-xs">{route.date}</span>
                <button className="text-[#0EA5E9] text-sm font-semibold">Ver Detalhes</button>
              </div>
            </div>
          ))}
        </div>

        <BottomNav />
      </div>
    );
  }

  // About Screen
  if (currentScreen === "about") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentScreen("profile")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Sobre o App</h1>
            <div className="w-6"></div>
          </div>
          
          <div className="text-center mb-6">
            <div className="bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Vizinhança Segura</h2>
            <p className="text-[#94A3B8] text-sm">Versão 1.0.0</p>
          </div>
        </div>

        <div className="px-6 space-y-6">
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h3 className="text-white font-semibold mb-3">Sobre Nós</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              O Vizinhança Segura é o app de segurança urbana mais completo do Brasil, 
              oferecendo alertas comunitários, mapa de calor em tempo real, navegação segura 
              e muito mais para proteger você e sua comunidade.
            </p>
          </div>

          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h3 className="text-white font-semibold mb-4">Principais Recursos</h3>
            <div className="space-y-3">
              {[
                { icon: AlertTriangle, text: "Alertas comunitários anônimos" },
                { icon: MapPin, text: "Mapa de calor em tempo real" },
                { icon: Route, text: "Navegação segura inteligente" },
                { icon: Shield, text: "Modo viagem com monitoramento" },
                { icon: BarChart3, text: "Estatísticas avançadas por bairro" },
                { icon: Bell, text: "Notificações inteligentes" },
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="bg-[#0EA5E9]/20 p-2 rounded-xl">
                    <feature.icon className="w-5 h-5 text-[#0EA5E9]" />
                  </div>
                  <span className="text-[#94A3B8] text-sm">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h3 className="text-white font-semibold mb-3">Compromisso com Privacidade</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">
              Seus dados e alertas são 100% anônimos. Levamos sua privacidade a sério 
              e nunca compartilhamos informações pessoais com terceiros.
            </p>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#10B981]" />
              <span className="text-[#10B981] text-sm font-semibold">Criptografia de ponta a ponta</span>
            </div>
          </div>

          <div className="space-y-2">
            <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] text-white font-medium">
              Termos de Uso
            </button>
            <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] text-white font-medium">
              Política de Privacidade
            </button>
            <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] text-white font-medium">
              Contato e Suporte
            </button>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Premium Screen
  if (currentScreen === "premium") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        <div className="bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#0A0E1A] px-6 pt-12 pb-12">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentScreen("profile")} className="text-white">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <div className="w-6"></div>
          </div>
          
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-xl w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <Crown className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Vizinhança Premium</h1>
            <p className="text-white/90 text-sm">Segurança máxima para você e sua família</p>
          </div>
        </div>

        <div className="px-6 -mt-6">
          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-3xl p-6 border-2 border-[#F59E0B] mb-6">
            <div className="bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
              7 DIAS GRÁTIS
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">R$ 19,90/mês</h2>
            <p className="text-[#94A3B8] text-sm">Cancele quando quiser</p>
          </div>

          <div className="space-y-4 mb-6">
            <h3 className="text-white font-semibold">Benefícios Premium</h3>
            
            {[
              { icon: Route, title: "Rotas Seguras Ilimitadas", desc: "Planeje quantas rotas quiser sem limites" },
              { icon: BarChart3, title: "Estatísticas Completas", desc: "Acesso total a dados e análises avançadas" },
              { icon: Bell, title: "Alertas Antecipados", desc: "Seja notificado antes de entrar em áreas de risco" },
              { icon: FileText, title: "Relatórios Semanais", desc: "Receba relatórios detalhados sobre sua região" },
              { icon: Shield, title: "Proteção Familiar", desc: "Adicione até 5 membros da família" },
              { icon: Sparkles, title: "Sem Anúncios", desc: "Experiência premium sem interrupções" },
            ].map((benefit, index) => (
              <div key={index} className="bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-start gap-4">
                <div className="bg-[#F59E0B]/20 p-3 rounded-xl flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">{benefit.title}</p>
                  <p className="text-[#94A3B8] text-sm">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155] mb-6">
            <h3 className="text-white font-semibold mb-4">Comparação de Planos</h3>
            <div className="space-y-3">
              {[
                { feature: "Alertas comunitários", free: true, premium: true },
                { feature: "Mapa de calor", free: true, premium: true },
                { feature: "Rotas seguras", free: "3/dia", premium: "Ilimitado" },
                { feature: "Estatísticas", free: "Básico", premium: "Completo" },
                { feature: "Alertas antecipados", free: false, premium: true },
                { feature: "Relatórios semanais", free: false, premium: true },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-[#94A3B8]">{item.feature}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-[#64748B] w-16 text-center">
                      {typeof item.free === 'boolean' 
                        ? (item.free ? <Check className="w-4 h-4 text-[#10B981] mx-auto" /> : <X className="w-4 h-4 text-[#EF4444] mx-auto" />)
                        : item.free}
                    </span>
                    <span className="text-[#F59E0B] w-16 text-center font-semibold">
                      {typeof item.premium === 'boolean' 
                        ? (item.premium ? <Check className="w-4 h-4 text-[#F59E0B] mx-auto" /> : <X className="w-4 h-4 text-[#EF4444] mx-auto" />)
                        : item.premium}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-2xl py-5 text-white font-bold text-lg mb-3">
            Começar Teste Grátis
          </button>
          
          <p className="text-[#64748B] text-xs text-center">
            Após o período de teste, será cobrado R$ 19,90/mês. Cancele quando quiser.
          </p>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Home / Dashboard
  if (currentScreen === "home") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        {/* Header */}
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Olá, João</h1>
              <p className="text-[#94A3B8] text-sm mt-1 flex items-center gap-2">
                {locationLoading ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    {userCity}
                  </>
                ) : (
                  <>
                    <MapPin className="w-3 h-3" />
                    {userCity}
                  </>
                )}
              </p>
            </div>
            <button 
              onClick={() => {
                // Apenas exibe as notificações existentes, não adiciona automaticamente
                if (notifications.length > 0) {
                  console.log('Notificações:', notifications);
                }
              }}
              className="bg-[#1E293B] p-3 rounded-xl relative"
            >
              <Bell className="w-5 h-5 text-[#0EA5E9]" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#EF4444] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {notifications.length}
                </span>
              )}
            </button>
          </div>

          {/* Safety Score */}
          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[#94A3B8] text-sm">Segurança do Bairro</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-bold text-[#10B981]">7.8</span>
                  <span className="text-[#94A3B8] text-sm">/10</span>
                </div>
              </div>
              <div className="bg-[#10B981]/20 p-4 rounded-2xl">
                <Shield className="w-8 h-8 text-[#10B981]" />
              </div>
            </div>
            
            {/* Mini Heatmap */}
            <div className="bg-[#0A0E1A] rounded-xl p-3 h-24 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/20 via-[#F59E0B]/20 to-[#EF4444]/20"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-[#0EA5E9] w-3 h-3 rounded-full animate-pulse"></div>
              </div>
              <p className="text-[#64748B] text-xs absolute bottom-2 left-3">Mapa de calor da região</p>
            </div>
          </div>

          {/* Weather */}
          <div className="bg-gradient-to-br from-[#0EA5E9]/20 to-[#0284C7]/10 rounded-2xl p-4 mt-4 border border-[#0EA5E9]/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sun className="w-10 h-10 text-[#F59E0B]" />
                <div>
                  <p className="text-white font-semibold text-2xl">24°C</p>
                  <p className="text-[#94A3B8] text-xs">Ensolarado</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[#94A3B8] text-xs">Máx: 28° | Mín: 19°</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-6 mt-6">
          <h2 className="text-white font-semibold mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setCurrentScreen("map")} className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all">
              <MapPin className="w-8 h-8 text-[#0EA5E9] mb-2" />
              <p className="text-white font-medium text-sm">Mapa ao Vivo</p>
            </button>
            <button onClick={() => setCurrentScreen("safe-route")} className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all">
              <Route className="w-8 h-8 text-[#10B981] mb-2" />
              <p className="text-white font-medium text-sm">Rota Segura</p>
            </button>
            <button onClick={() => setCurrentScreen("alert-quick")} className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all">
              <AlertTriangle className="w-8 h-8 text-[#EF4444] mb-2" />
              <p className="text-white font-medium text-sm">Enviar Alerta</p>
            </button>
            <button onClick={() => setCurrentScreen("travel-mode")} className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] hover:border-[#0EA5E9] transition-all">
              <Navigation className="w-8 h-8 text-[#8B5CF6] mb-2" />
              <p className="text-white font-medium text-sm">Modo Viagem</p>
            </button>
          </div>
        </div>

        {/* News */}
        <div className="px-6 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Notícias de {userCity}</h2>
            <div className="flex items-center gap-2">
              <button onClick={refreshNews} className="text-[#0EA5E9] p-2 hover:bg-[#1E293B] rounded-lg transition-colors">
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button onClick={() => setCurrentScreen("news")} className="text-[#0EA5E9] text-sm">Ver todas</button>
            </div>
          </div>
          
          {loading ? (
            <div className="bg-[#1E293B] rounded-2xl p-8 border border-[#334155] flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-[#0EA5E9] animate-spin" />
            </div>
          ) : (
            <div className="space-y-3">
              {news.slice(0, 3).map((article) => {
                const urgencyColor = article.urgency === 'high' 
                  ? 'from-[#EF4444]/30 to-[#DC2626]/20'
                  : article.urgency === 'medium'
                  ? 'from-[#F59E0B]/30 to-[#D97706]/20'
                  : 'from-[#10B981]/30 to-[#059669]/20';

                return (
                  <div 
                    key={article.id}
                    onClick={() => {
                      setSelectedNewsId(article.id);
                      setCurrentScreen("news-detail");
                    }} 
                    className="bg-[#1E293B] rounded-2xl overflow-hidden border border-[#334155] cursor-pointer hover:border-[#0EA5E9] transition-all"
                  >
                    <div className={`h-32 bg-gradient-to-br ${urgencyColor}`}></div>
                    <div className="p-4">
                      <p className="text-white font-medium text-sm line-clamp-2">{article.title}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[#94A3B8] text-xs">{article.source}</p>
                        <p className="text-[#64748B] text-xs">{formatRelativeTime(article.publishedAt)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Alerts */}
        <div className="px-6 mt-6 mb-6">
          <h2 className="text-white font-semibold mb-4">Alertas Recentes</h2>
          <div className="space-y-3">
            <div className="bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center gap-3">
              <div className="bg-[#EF4444]/20 p-3 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">Assalto reportado</p>
                <p className="text-[#94A3B8] text-xs mt-1">Rua Augusta • 180m • 15 min atrás</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#64748B]" />
            </div>
            <div className="bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center gap-3">
              <div className="bg-[#F59E0B]/20 p-3 rounded-xl">
                <Eye className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">Movimento suspeito</p>
                <p className="text-[#94A3B8] text-xs mt-1">Av. Paulista • 450m • 32 min atrás</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#64748B]" />
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Map Screen
  if (currentScreen === "map") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        {/* Header */}
        <div className="bg-gradient-to-b from-[#0F1629] to-transparent px-6 pt-12 pb-4 absolute top-0 left-0 right-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Mapa ao Vivo</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentScreen("search-neighborhood")} className="bg-[#1E293B]/80 backdrop-blur-xl p-3 rounded-xl">
                <Search className="w-5 h-5 text-[#0EA5E9]" />
              </button>
              <button onClick={() => setCurrentScreen("alert-quick")} className="bg-[#EF4444]/90 backdrop-blur-xl p-3 rounded-xl">
                <Plus className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Map Area */}
        <div className="h-screen">
          <MapView
            center={mapCenter}
            zoom={mapZoom}
            showUserLocation={true}
            userLocation={mapCenter}
          />
        </div>

        {/* Location Info Card */}
        <div className="absolute bottom-32 left-6 right-6 z-[1000]">
          <div className="bg-[#1E293B]/95 backdrop-blur-xl rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white font-semibold text-lg">{userCity}</p>
                <p className="text-[#94A3B8] text-sm">Sua localização atual</p>
              </div>
              <div className="bg-[#10B981]/20 p-3 rounded-xl">
                <Shield className="w-6 h-6 text-[#10B981]" />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#EF4444]/20 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                  <AlertTriangle className="w-4 h-4 text-[#EF4444]" />
                </div>
                <p className="text-white font-bold text-lg">3</p>
                <p className="text-[#94A3B8] text-xs">Alertas</p>
              </div>
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#0EA5E9]/20 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-4 h-4 text-[#0EA5E9]" />
                </div>
                <p className="text-white font-bold text-lg">127</p>
                <p className="text-[#94A3B8] text-xs">Usuários</p>
              </div>
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#10B981]/20 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-4 h-4 text-[#10B981]" />
                </div>
                <p className="text-white font-bold text-lg">7.8</p>
                <p className="text-[#94A3B8] text-xs">Score</p>
              </div>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Community Screen
  if (currentScreen === "community") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        {/* Header */}
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-white">Comunidade</h1>
            <button className="bg-[#1E293B] p-3 rounded-xl">
              <Plus className="w-5 h-5 text-[#0EA5E9]" />
            </button>
          </div>
          <p className="text-[#94A3B8] text-sm">Conecte-se com seus vizinhos</p>
        </div>

        {/* Stats */}
        <div className="px-6 mb-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] text-center">
              <Users className="w-6 h-6 text-[#0EA5E9] mx-auto mb-2" />
              <p className="text-white font-bold text-xl">1.2k</p>
              <p className="text-[#94A3B8] text-xs">Membros</p>
            </div>
            <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] text-center">
              <MessageSquare className="w-6 h-6 text-[#8B5CF6] mx-auto mb-2" />
              <p className="text-white font-bold text-xl">342</p>
              <p className="text-[#94A3B8] text-xs">Posts</p>
            </div>
            <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-4 border border-[#334155] text-center">
              <TrendingUp className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
              <p className="text-white font-bold text-xl">89%</p>
              <p className="text-[#94A3B8] text-xs">Ativo</p>
            </div>
          </div>
        </div>

        {/* Community Posts */}
        <div className="px-6 space-y-4">
          <h2 className="text-white font-semibold mb-3">Publicações Recentes</h2>
          
          {/* Post 1 */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] w-12 h-12 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold">Maria Silva</p>
                <p className="text-[#64748B] text-xs">Há 2 horas • Jardim Paulista</p>
              </div>
              <button className="text-[#64748B]">
                <Menu className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-[#94A3B8] text-sm mb-4 leading-relaxed">
              Alguém viu um cachorro perdido na região? É um Golden Retriever, muito dócil. Responde por Thor. 🐕
            </p>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-[#64748B] hover:text-[#0EA5E9] transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm">12</span>
              </button>
              <button className="flex items-center gap-2 text-[#64748B] hover:text-[#EF4444] transition-colors">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">Ajudar</span>
              </button>
            </div>
          </div>

          {/* Post 2 */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] w-12 h-12 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold">Carlos Mendes</p>
                <p className="text-[#64748B] text-xs">Há 5 horas • Vila Madalena</p>
              </div>
              <button className="text-[#64748B]">
                <Menu className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-[#94A3B8] text-sm mb-4 leading-relaxed">
              Atenção vizinhos! Movimento suspeito na Rua Harmonia ontem à noite. Fiquem atentos e acionem a polícia se necessário. 🚨
            </p>
            
            <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#EF4444]" />
                <span className="text-[#EF4444] text-xs font-semibold">Alerta de Segurança</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-[#64748B] hover:text-[#0EA5E9] transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm">28</span>
              </button>
              <button className="flex items-center gap-2 text-[#64748B] hover:text-[#10B981] transition-colors">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">Útil</span>
              </button>
            </div>
          </div>

          {/* Post 3 */}
          <div className="bg-[#1E293B] rounded-2xl p-5 border border-[#334155]">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#10B981] to-[#059669] w-12 h-12 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold">Ana Costa</p>
                <p className="text-[#64748B] text-xs">Há 1 dia • Pinheiros</p>
              </div>
              <button className="text-[#64748B]">
                <Menu className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-[#94A3B8] text-sm mb-4 leading-relaxed">
              Pessoal, estou organizando um grupo de caminhada matinal no parque. Quem tiver interesse, me chama! 🏃‍♀️
            </p>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-[#64748B] hover:text-[#0EA5E9] transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm">45</span>
              </button>
              <button className="flex items-center gap-2 text-[#64748B] hover:text-[#10B981] transition-colors">
                <Star className="w-5 h-5" />
                <span className="text-sm">Participar</span>
              </button>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Profile Screen
  if (currentScreen === "profile") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <NotificationPush />
        
        {/* Header with Cover */}
        <div className="relative">
          <div className="h-32 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7]"></div>
          <div className="absolute -bottom-16 left-6">
            <div className="relative">
              <div className="bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] w-32 h-32 rounded-3xl flex items-center justify-center border-4 border-[#0A0E1A]">
                <User className="w-16 h-16 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#10B981] w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#0A0E1A]">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="px-6 mt-20 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white">João Silva</h1>
              <p className="text-[#94A3B8] text-sm mt-1">@joaosilva</p>
            </div>
            <button className="bg-[#1E293B] px-4 py-2 rounded-xl text-[#0EA5E9] text-sm font-semibold">
              Editar
            </button>
          </div>
          
          <p className="text-[#94A3B8] text-sm mb-4">
            Morador do Jardim Paulista há 5 anos. Sempre atento à segurança do bairro! 🏘️
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-[#1E293B] rounded-xl p-3 text-center border border-[#334155]">
              <p className="text-white font-bold text-xl">127</p>
              <p className="text-[#94A3B8] text-xs">Alertas</p>
            </div>
            <div className="bg-[#1E293B] rounded-xl p-3 text-center border border-[#334155]">
              <p className="text-white font-bold text-xl">342</p>
              <p className="text-[#94A3B8] text-xs">Pontos</p>
            </div>
            <div className="bg-[#1E293B] rounded-xl p-3 text-center border border-[#334155]">
              <p className="text-white font-bold text-xl">8.5</p>
              <p className="text-[#94A3B8] text-xs">Reputação</p>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F1629] rounded-2xl p-5 border border-[#334155] mb-6">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#F59E0B]" />
              Conquistas
            </h2>
            <div className="grid grid-cols-4 gap-3">
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#F59E0B]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <p className="text-[#94A3B8] text-xs">Guardião</p>
              </div>
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#0EA5E9]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Star className="w-6 h-6 text-[#0EA5E9]" />
                </div>
                <p className="text-[#94A3B8] text-xs">Estrela</p>
              </div>
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#10B981]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6 text-[#10B981]" />
                </div>
                <p className="text-[#94A3B8] text-xs">Social</p>
              </div>
              <div className="bg-[#0F1629] rounded-xl p-3 text-center">
                <div className="bg-[#8B5CF6]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Zap className="w-6 h-6 text-[#8B5CF6]" />
                </div>
                <p className="text-[#94A3B8] text-xs">Rápido</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="px-6 space-y-2">
          <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#0EA5E9]/20 p-2 rounded-xl">
                <User className="w-5 h-5 text-[#0EA5E9]" />
              </div>
              <span className="text-white font-medium">Informações Pessoais</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#8B5CF6]/20 p-2 rounded-xl">
                <Bell className="w-5 h-5 text-[#8B5CF6]" />
              </div>
              <span className="text-white font-medium">Notificações</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#10B981]/20 p-2 rounded-xl">
                <Lock className="w-5 h-5 text-[#10B981]" />
              </div>
              <span className="text-white font-medium">Privacidade e Segurança</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button onClick={() => setCurrentScreen("premium")} className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#F59E0B]/20 p-2 rounded-xl">
                <Crown className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <span className="text-white font-medium">Plano Premium</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button onClick={() => setCurrentScreen("statistics")} className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#0EA5E9]/20 p-2 rounded-xl">
                <BarChart3 className="w-5 h-5 text-[#0EA5E9]" />
              </div>
              <span className="text-white font-medium">Estatísticas</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button onClick={() => setCurrentScreen("route-history")} className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#8B5CF6]/20 p-2 rounded-xl">
                <History className="w-5 h-5 text-[#8B5CF6]" />
              </div>
              <span className="text-white font-medium">Histórico de Rotas</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button onClick={() => setCurrentScreen("about")} className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#334155] flex items-center justify-between hover:border-[#0EA5E9] transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-[#64748B]/20 p-2 rounded-xl">
                <Info className="w-5 h-5 text-[#64748B]" />
              </div>
              <span className="text-white font-medium">Sobre o App</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#64748B]" />
          </button>

          <button className="w-full bg-[#1E293B] rounded-2xl p-4 border border-[#EF4444]/30 flex items-center justify-between hover:border-[#EF4444] transition-all mt-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#EF4444]/20 p-2 rounded-xl">
                <LogOut className="w-5 h-5 text-[#EF4444]" />
              </div>
              <span className="text-[#EF4444] font-medium">Sair</span>
            </div>
          </button>
        </div>

        <BottomNav />
      </div>
    );
  }

  // News Screen - Lista completa
  if (currentScreen === "news") {
    return (
      <div className="min-h-screen bg-[#0A0E1A] pb-24">
        <div className="bg-gradient-to-b from-[#0F1629] to-[#0A0E1A] px-6 pt-12 pb-6">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setCurrentScreen("home")} className="text-[#94A3B8]">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-xl font-bold text-white">Notícias</h1>
            <button onClick={refreshNews} className="text-[#0EA5E9] p-2">
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <p className="text-[#94A3B8] text-sm text-center">{userCity} • Atualizado em tempo real</p>
        </div>

        <div className="px-6 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="w-8 h-8 text-[#0EA5E9] animate-spin" />
            </div>
          ) : (
            news.map((article) => {
              const urgencyBadge = article.urgency === 'high' 
                ? { bg: 'bg-[#EF4444]', text: 'URGENTE' }
                : article.urgency === 'medium'
                ? { bg: 'bg-[#F59E0B]', text: 'ATENÇÃO' }
                : { bg: 'bg-[#10B981]', text: 'INFO' };

              const urgencyColor = article.urgency === 'high' 
                ? 'from-[#EF4444]/30 to-[#DC2626]/20'
                : article.urgency === 'medium'
                ? 'from-[#F59E0B]/30 to-[#D97706]/20'
                : 'from-[#10B981]/30 to-[#059669]/20';

              return (
                <div 
                  key={article.id}
                  onClick={() => {
                    setSelectedNewsId(article.id);
                    setCurrentScreen("news-detail");
                  }}
                  className="bg-[#1E293B] rounded-2xl overflow-hidden border border-[#334155] cursor-pointer hover:border-[#0EA5E9] transition-all"
                >
                  <div className={`h-48 bg-gradient-to-br ${urgencyColor} relative`}>
                    <div className={`absolute top-3 left-3 ${urgencyBadge.bg} px-3 py-1 rounded-full`}>
                      <span className="text-white text-xs font-semibold">{urgencyBadge.text}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-bold text-lg mb-2">{article.title}</h3>
                    <p className="text-[#94A3B8] text-sm mb-4 line-clamp-2">{article.summary}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#0EA5E9]" />
                        <span className="text-[#94A3B8] text-sm">{article.city}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[#64748B] text-xs">{article.source}</span>
                        <span className="text-[#64748B] text-xs">{formatRelativeTime(article.publishedAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <BottomNav />
      </div>
    );
  }

  // News Detail Screen
  if (currentScreen === "news-detail" && selectedNewsId) {
    const article = news.find(n => n.id === selectedNewsId);
    if (!article) {
      setCurrentScreen("news");
      return null;
    }

    const urgencyColor = article.urgency === 'high' 
      ? 'from-[#EF4444]/30 to-[#DC2626]/20'
      : article.urgency === 'medium'
      ? 'from-[#F59E0B]/30 to-[#D97706]/20'
      : 'from-[#10B981]/30 to-[#059669]/20';

    const urgencyBadge = article.urgency === 'high' 
      ? { bg: 'bg-[#EF4444]', text: 'URGENTE' }
      : article.urgency === 'medium'
      ? { bg: 'bg-[#F59E0B]', text: 'ATENÇÃO' }
      : { bg: 'bg-[#10B981]', text: 'INFO' };

    return (
      <div className="min-h-screen bg-[#0A0E1A]">
        <div className="relative">
          <div className={`h-64 bg-gradient-to-br ${urgencyColor}`}></div>
          <button onClick={() => setCurrentScreen("news")} className="absolute top-12 left-6 bg-[#0A0E1A]/80 backdrop-blur-xl p-3 rounded-xl">
            <ChevronRight className="w-5 h-5 text-white rotate-180" />
          </button>
          <div className={`absolute top-12 right-6 ${urgencyBadge.bg} px-4 py-2 rounded-full`}>
            <span className="text-white text-sm font-semibold">{urgencyBadge.text}</span>
          </div>
        </div>

        <div className="px-6 -mt-8">
          <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155]">
            <h1 className="text-2xl font-bold text-white mb-4">{article.title}</h1>
            
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0EA5E9]" />
                <span className="text-[#94A3B8] text-sm">{formatRelativeTime(article.publishedAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0EA5E9]" />
                <span className="text-[#94A3B8] text-sm">{article.source}</span>
              </div>
              {article.latitude && article.longitude && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0EA5E9]" />
                  <span className="text-[#94A3B8] text-sm">{article.city}</span>
                </div>
              )}
            </div>

            <div className="bg-[#0F1629] rounded-xl p-4 mb-6">
              <p className="text-white font-medium mb-2">Resumo</p>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{article.summary}</p>
            </div>

            <div className="mb-6">
              <p className="text-white font-medium mb-3">Conteúdo Completo</p>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{article.content}</p>
            </div>

            {article.latitude && article.longitude && (
              <button onClick={() => setCurrentScreen("map")} className="w-full bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] rounded-xl py-4 text-white font-semibold flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" />
                Ver Localização no Mapa
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div className="min-h-screen bg-[#0A0E1A] flex items-center justify-center">
      <p className="text-white">Tela em desenvolvimento</p>
    </div>
  );
}
