"use client";

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  publishedAt: Date;
  urgency: 'low' | 'medium' | 'high';
  category: string;
  city: string;
  latitude?: number;
  longitude?: number;
}

interface FetchNewsOptions {
  city?: string;
  category?: string;
  limit?: number;
  latitude?: number;
  longitude?: number;
}

// Detecta cidade do usuário via geolocalização
export async function detectUserCity(): Promise<string> {
  try {
    if ('geolocation' in navigator) {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      // Em produção, usar API de geocoding reverso para obter cidade
      // Por enquanto, retorna São Paulo como padrão
      return 'São Paulo';
    }
  } catch (error) {
    console.error('Erro ao detectar localização:', error);
  }
  return 'São Paulo';
}

// Busca notícias locais (simulação - em produção usar API real)
export async function fetchLocalNews(options: FetchNewsOptions = {}): Promise<NewsArticle[]> {
  const { city = 'São Paulo', category, limit = 10, latitude, longitude } = options;

  // Simulação de dados (em produção, fazer requisição para API de notícias)
  const mockNews: NewsArticle[] = [
    {
      id: '1',
      title: 'Assalto em série na região central',
      summary: 'Polícia investiga série de assaltos ocorridos na última semana no centro da cidade.',
      content: 'A Polícia Civil está investigando uma série de assaltos que ocorreram na região central nos últimos dias. Segundo testemunhas, os criminosos agem em dupla e fogem de moto. As autoridades pedem que a população fique atenta e denuncie qualquer atividade suspeita.',
      source: 'G1',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      urgency: 'high',
      category: 'Segurança',
      city: city,
      latitude: latitude || -23.5505,
      longitude: longitude || -46.6333
    },
    {
      id: '2',
      title: 'Operação policial prende quadrilha',
      summary: 'Operação da PM resulta na prisão de 8 pessoas envolvidas em roubos de veículos.',
      content: 'Uma operação conjunta da Polícia Militar e Civil resultou na prisão de 8 pessoas suspeitas de integrar uma quadrilha especializada em roubo de veículos. Foram apreendidos 5 carros roubados e diversas armas.',
      source: 'Folha',
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      urgency: 'medium',
      category: 'Segurança',
      city: city,
      latitude: latitude || -23.5505,
      longitude: longitude || -46.6333
    },
    {
      id: '3',
      title: 'Novo sistema de câmeras instalado',
      summary: 'Prefeitura instala 50 novas câmeras de segurança em pontos estratégicos.',
      content: 'A prefeitura concluiu a instalação de 50 novas câmeras de monitoramento em pontos estratégicos da cidade. O sistema está integrado à central de operações da Guarda Municipal e promete aumentar a segurança dos moradores.',
      source: 'UOL',
      publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      urgency: 'low',
      category: 'Infraestrutura',
      city: city,
      latitude: latitude || -23.5505,
      longitude: longitude || -46.6333
    },
    {
      id: '4',
      title: 'Movimento suspeito em bairro residencial',
      summary: 'Moradores relatam aumento de movimentação suspeita durante a madrugada.',
      content: 'Moradores de um bairro residencial têm relatado aumento de movimentação suspeita durante a madrugada. A Guarda Municipal reforçou o patrulhamento na região e orienta que qualquer atividade suspeita seja denunciada imediatamente.',
      source: 'Estadão',
      publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000),
      urgency: 'medium',
      category: 'Segurança',
      city: city,
      latitude: latitude || -23.5505,
      longitude: longitude || -46.6333
    },
    {
      id: '5',
      title: 'Aplicativo de segurança ganha novos recursos',
      summary: 'App da prefeitura agora permite reportar incidentes em tempo real.',
      content: 'O aplicativo de segurança da prefeitura recebeu uma atualização importante. Agora os usuários podem reportar incidentes em tempo real, incluindo fotos e localização exata. A ferramenta promete agilizar o atendimento das autoridades.',
      source: 'G1',
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      urgency: 'low',
      category: 'Tecnologia',
      city: city,
      latitude: latitude || -23.5505,
      longitude: longitude || -46.6333
    }
  ];

  // Filtra por categoria se especificado
  let filtered = mockNews;
  if (category) {
    filtered = filtered.filter(news => news.category === category);
  }

  // Filtra por proximidade se latitude/longitude fornecidos
  if (latitude && longitude) {
    filtered = filtered.filter(news => {
      if (!news.latitude || !news.longitude) return false;
      const distance = calculateDistance(latitude, longitude, news.latitude, news.longitude);
      return distance < 10; // Menos de 10km
    });
  }

  return filtered.slice(0, limit);
}

// Busca notícias urgentes
export async function fetchUrgentNews(city: string): Promise<NewsArticle[]> {
  const allNews = await fetchLocalNews({ city, limit: 50 });
  return allNews.filter(news => news.urgency === 'high');
}

// Calcula distância entre dois pontos (fórmula de Haversine)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Raio da Terra em km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

// Formata tempo relativo
export function formatRelativeTime(date: Date | string): string {
  // Converte para Date se for string
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // Valida se é uma data válida
  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    return 'Data inválida';
  }
  
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Agora';
  if (diffMins < 60) return `${diffMins} min atrás`;
  if (diffHours < 24) return `${diffHours}h atrás`;
  if (diffDays === 1) return 'Ontem';
  if (diffDays < 7) return `${diffDays} dias atrás`;
  return dateObj.toLocaleDateString('pt-BR');
}
