"use client";

import { useState, useEffect } from 'react';
import { fetchLocalNews, fetchUrgentNews, detectUserCity, NewsArticle } from '@/lib/newsApi';

export function useNews() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [urgentNews, setUrgentNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userCity, setUserCity] = useState<string>('São Paulo');

  // Detecta cidade do usuário
  useEffect(() => {
    detectUserCity().then(city => setUserCity(city));
  }, []);

  // Carrega notícias iniciais
  useEffect(() => {
    loadNews();
  }, [userCity]);

  // Atualiza notícias a cada 5 minutos
  useEffect(() => {
    const interval = setInterval(() => {
      loadNews();
    }, 5 * 60 * 1000); // 5 minutos

    return () => clearInterval(interval);
  }, [userCity]);

  const loadNews = async () => {
    try {
      setLoading(true);
      const [allNews, urgent] = await Promise.all([
        fetchLocalNews({ city: userCity, limit: 10 }),
        fetchUrgentNews(userCity)
      ]);
      setNews(allNews);
      setUrgentNews(urgent);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar notícias');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const refreshNews = () => {
    loadNews();
  };

  return {
    news,
    urgentNews,
    loading,
    error,
    userCity,
    refreshNews
  };
}
