import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Verifica se as credenciais do Supabase estão configuradas
const isSupabaseConfigured = supabaseUrl && supabaseAnonKey;

// Cria o cliente apenas se as credenciais estiverem configuradas
export const supabase = isSupabaseConfigured 
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

// Helper functions para operações comuns
export const db = {
  // Alerts
  async getAlerts(limit = 50) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  async createAlert(alert: {
    type: string;
    title: string;
    description: string;
    latitude: number;
    longitude: number;
    urgency: 'low' | 'medium' | 'high';
    user_id: string;
    photo_url?: string;
  }) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('alerts')
      .insert(alert)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async confirmAlert(alertId: string, userId: string) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('alert_confirmations')
      .insert({ alert_id: alertId, user_id: userId })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Neighborhoods
  async getNeighborhood(name: string) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('neighborhoods')
      .select('*')
      .eq('name', name)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getNeighborhoodStats(neighborhoodId: string) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('neighborhood_stats')
      .select('*')
      .eq('neighborhood_id', neighborhoodId)
      .order('date', { ascending: false })
      .limit(30);
    
    if (error) throw error;
    return data;
  },

  // Users
  async getUserProfile(userId: string) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateUserProfile(userId: string, updates: {
    full_name?: string;
    city?: string;
    neighborhood?: string;
    is_premium?: boolean;
  }) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Routes
  async saveRoute(route: {
    user_id: string;
    origin: string;
    destination: string;
    distance_km: number;
    duration_minutes: number;
    risk_score: number;
    risks_avoided: number;
    route_data: any;
  }) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('saved_routes')
      .insert(route)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserRoutes(userId: string, limit = 20) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('saved_routes')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  // News
  async getCityNews(city: string, limit = 10) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('city_news')
      .select('*')
      .eq('city', city)
      .order('published_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  // Feedback
  async submitFeedback(feedback: {
    user_id: string;
    type: 'bug' | 'feature' | 'improvement' | 'other';
    message: string;
    rating?: number;
  }) {
    if (!supabase) throw new Error('Supabase não configurado');
    
    const { data, error } = await supabase
      .from('user_feedback')
      .insert(feedback)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Exporta flag para verificar se está configurado
export const isConfigured = isSupabaseConfigured;
