// Database Types para Supabase
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      alerts: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          type: 'robbery' | 'suspicious' | 'shooting' | 'noise' | 'weather' | 'traffic'
          title: string
          description: string
          latitude: number
          longitude: number
          urgency: 'low' | 'medium' | 'high'
          user_id: string
          photo_url: string | null
          status: 'pending' | 'verified' | 'rejected'
          confirmations_count: number
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          type: 'robbery' | 'suspicious' | 'shooting' | 'noise' | 'weather' | 'traffic'
          title: string
          description: string
          latitude: number
          longitude: number
          urgency: 'low' | 'medium' | 'high'
          user_id: string
          photo_url?: string | null
          status?: 'pending' | 'verified' | 'rejected'
          confirmations_count?: number
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          type?: 'robbery' | 'suspicious' | 'shooting' | 'noise' | 'weather' | 'traffic'
          title?: string
          description?: string
          latitude?: number
          longitude?: number
          urgency?: 'low' | 'medium' | 'high'
          user_id?: string
          photo_url?: string | null
          status?: 'pending' | 'verified' | 'rejected'
          confirmations_count?: number
        }
      }
      alert_confirmations: {
        Row: {
          id: string
          created_at: string
          alert_id: string
          user_id: string
        }
        Insert: {
          id?: string
          created_at?: string
          alert_id: string
          user_id: string
        }
        Update: {
          id?: string
          created_at?: string
          alert_id?: string
          user_id?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          email: string
          full_name: string | null
          city: string | null
          neighborhood: string | null
          is_premium: boolean
          premium_expires_at: string | null
          notification_preferences: Json
        }
        Insert: {
          id: string
          created_at?: string
          updated_at?: string
          email: string
          full_name?: string | null
          city?: string | null
          neighborhood?: string | null
          is_premium?: boolean
          premium_expires_at?: string | null
          notification_preferences?: Json
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          email?: string
          full_name?: string | null
          city?: string | null
          neighborhood?: string | null
          is_premium?: boolean
          premium_expires_at?: string | null
          notification_preferences?: Json
        }
      }
      neighborhoods: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          name: string
          city: string
          state: string
          latitude: number
          longitude: number
          safety_score: number
          population: number | null
          area_km2: number | null
          description: string | null
          photo_url: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          name: string
          city: string
          state: string
          latitude: number
          longitude: number
          safety_score: number
          population?: number | null
          area_km2?: number | null
          description?: string | null
          photo_url?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          name?: string
          city?: string
          state?: string
          latitude?: number
          longitude?: number
          safety_score?: number
          population?: number | null
          area_km2?: number | null
          description?: string | null
          photo_url?: string | null
        }
      }
      neighborhood_stats: {
        Row: {
          id: string
          created_at: string
          neighborhood_id: string
          date: string
          robbery_count: number
          theft_count: number
          violence_count: number
          traffic_count: number
          other_count: number
          total_incidents: number
        }
        Insert: {
          id?: string
          created_at?: string
          neighborhood_id: string
          date: string
          robbery_count?: number
          theft_count?: number
          violence_count?: number
          traffic_count?: number
          other_count?: number
          total_incidents?: number
        }
        Update: {
          id?: string
          created_at?: string
          neighborhood_id?: string
          date?: string
          robbery_count?: number
          theft_count?: number
          violence_count?: number
          traffic_count?: number
          other_count?: number
          total_incidents?: number
        }
      }
      saved_routes: {
        Row: {
          id: string
          created_at: string
          user_id: string
          origin: string
          destination: string
          distance_km: number
          duration_minutes: number
          risk_score: number
          risks_avoided: number
          route_data: Json
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          origin: string
          destination: string
          distance_km: number
          duration_minutes: number
          risk_score: number
          risks_avoided: number
          route_data: Json
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          origin?: string
          destination?: string
          distance_km?: number
          duration_minutes?: number
          risk_score?: number
          risks_avoided?: number
          route_data?: Json
        }
      }
      city_news: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          city: string
          title: string
          summary: string
          content: string
          image_url: string | null
          source: string
          published_at: string
          latitude: number | null
          longitude: number | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          city: string
          title: string
          summary: string
          content: string
          image_url?: string | null
          source: string
          published_at: string
          latitude?: number | null
          longitude?: number | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          city?: string
          title?: string
          summary?: string
          content?: string
          image_url?: string | null
          source?: string
          published_at?: string
          latitude?: number | null
          longitude?: number | null
        }
      }
      user_feedback: {
        Row: {
          id: string
          created_at: string
          user_id: string
          type: 'bug' | 'feature' | 'improvement' | 'other'
          message: string
          rating: number | null
          status: 'pending' | 'reviewed' | 'resolved'
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          type: 'bug' | 'feature' | 'improvement' | 'other'
          message: string
          rating?: number | null
          status?: 'pending' | 'reviewed' | 'resolved'
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          type?: 'bug' | 'feature' | 'improvement' | 'other'
          message?: string
          rating?: number | null
          status?: 'pending' | 'reviewed' | 'resolved'
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// Helper types
export type Alert = Database['public']['Tables']['alerts']['Row']
export type AlertInsert = Database['public']['Tables']['alerts']['Insert']
export type AlertUpdate = Database['public']['Tables']['alerts']['Update']

export type UserProfile = Database['public']['Tables']['user_profiles']['Row']
export type UserProfileInsert = Database['public']['Tables']['user_profiles']['Insert']
export type UserProfileUpdate = Database['public']['Tables']['user_profiles']['Update']

export type Neighborhood = Database['public']['Tables']['neighborhoods']['Row']
export type NeighborhoodStats = Database['public']['Tables']['neighborhood_stats']['Row']

export type SavedRoute = Database['public']['Tables']['saved_routes']['Row']
export type CityNews = Database['public']['Tables']['city_news']['Row']
export type UserFeedback = Database['public']['Tables']['user_feedback']['Row']
