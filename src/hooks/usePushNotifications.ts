"use client";

import { useState, useEffect } from 'react';
import { NewsArticle } from '@/lib/newsApi';

export interface PushNotification {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'news' | 'safety' | 'info';
  urgency: 'low' | 'medium' | 'high';
  timestamp: string;
  data?: any;
}

export function usePushNotifications() {
  const [notifications, setNotifications] = useState<PushNotification[]>([]);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  // Solicita permissão para notificações
  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(perm => {
          setPermission(perm);
        });
      }
    }
  }, []);

  // Simula recebimento de notificações push
  useEffect(() => {
    // Em produção, conectar com Firebase Cloud Messaging ou similar
    const interval = setInterval(() => {
      // Simula notificação aleatória a cada 30-60 segundos
      const shouldNotify = Math.random() > 0.5;
      if (shouldNotify && permission === 'granted') {
        simulateNotification();
      }
    }, 45000); // 45 segundos

    return () => clearInterval(interval);
  }, [permission]);

  const simulateNotification = () => {
    const mockNotifications: PushNotification[] = [
      {
        id: Date.now().toString(),
        title: 'Alerta de Segurança',
        message: 'Movimento suspeito detectado a 180m de você',
        type: 'alert',
        urgency: 'high',
        timestamp: new Date().toISOString()
      },
      {
        id: Date.now().toString(),
        title: 'Notícia Urgente',
        message: 'Operação policial em andamento no centro',
        type: 'news',
        urgency: 'high',
        timestamp: new Date().toISOString()
      },
      {
        id: Date.now().toString(),
        title: 'Trânsito',
        message: 'Congestionamento na Av. Paulista',
        type: 'info',
        urgency: 'medium',
        timestamp: new Date().toISOString()
      }
    ];

    const randomNotification = mockNotifications[Math.floor(Math.random() * mockNotifications.length)];
    
    // Adiciona à lista de notificações
    setNotifications(prev => [randomNotification, ...prev].slice(0, 10));

    // Mostra notificação nativa do navegador
    if (permission === 'granted') {
      new Notification(randomNotification.title, {
        body: randomNotification.message,
        icon: '/icon.svg',
        badge: '/icon.svg',
        tag: randomNotification.id,
        requireInteraction: randomNotification.urgency === 'high'
      });
    }
  };

  const sendNotification = (notification: Omit<PushNotification, 'id' | 'timestamp'>) => {
    const newNotification: PushNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };

    setNotifications(prev => [newNotification, ...prev].slice(0, 10));

    if (permission === 'granted') {
      new Notification(newNotification.title, {
        body: newNotification.message,
        icon: '/icon.svg',
        badge: '/icon.svg',
        tag: newNotification.id,
        requireInteraction: newNotification.urgency === 'high'
      });
    }
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return {
    notifications,
    permission,
    sendNotification,
    clearNotification,
    clearAllNotifications
  };
}
