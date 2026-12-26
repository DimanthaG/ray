import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  console.warn('Missing env.NEXT_PUBLIC_SUPABASE_URL, using fallback for build static evaluation')
}

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      persistSession: false,
    },
  }
)

// Server-side admin client with service role key (bypasses RLS)
// Use this in API routes for admin operations
let adminClient: typeof supabase | undefined

export function createAdminClient() {
  if (typeof window !== 'undefined') {
    throw new Error('createAdminClient() is server-only')
  }
  if (adminClient) return adminClient

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!supabaseServiceKey) {
    // Fallback to anon key if service role key is not set (for development)
    console.warn('SUPABASE_SERVICE_ROLE_KEY not set, using ANON_KEY (RLS will apply)')
    return (adminClient = supabase)
  }

  return (adminClient = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }))
}

export type Client = {
  id: number
  name: string
  email: string
  project: string
  status: 'active' | 'inactive' | 'pending'
  created_at: string
}

export type Portfolio = {
  id: number
  title: string
  description: string
  image_url: string
  category: string
  created_at: string
}

export type ExhibitionRegistration = {
  id: number
  first_name: string
  last_name: string
  company: string
  division: string | null
  job_title: string | null
  nationality: string
  country: string
  address: string
  country_code: string
  phone_number: string
  email: string | null // Made optional since no email system
  business_type: string
  entry_code: string
  status: 'registered' | 'checked_in' | 'cancelled'
  created_at: string
  updated_at: string
}

export type TradeExpoRegistration = {
  id: number
  first_name: string
  last_name: string
  company: string
  division: string | null
  job_title: string | null
  nationality: string
  country: string
  address: string
  country_code: string
  phone_number: string
  email: string | null
  business_type: string
  company_size: string
  years_in_business: number
  products_services: string
  target_markets: string | null
  exhibition_goals: string
  entry_code: string
  status: 'registered' | 'checked_in' | 'cancelled'
  created_at: string
  updated_at: string
}

export type Agent = {
  id: number
  name: string
  email: string
  phone: string | null
  title: string | null
  bio: string | null
  profile_image_url: string | null
  qr_code: string
  location: string | null
  website: string | null
  linkedin_url: string | null
  whatsapp_number: string | null
  is_active: boolean
  is_verified: boolean
  created_at: string
  updated_at: string
}

export type Database = {
  public: {
    Tables: {
      clients: {
        Row: Client
        Insert: Omit<Client, 'id' | 'created_at'>
        Update: Partial<Omit<Client, 'id' | 'created_at'>>
      }
      portfolio: {
        Row: Portfolio
        Insert: Omit<Portfolio, 'id' | 'created_at'>
        Update: Partial<Omit<Portfolio, 'id' | 'created_at'>>
      }
      exhibition_registrations: {
        Row: ExhibitionRegistration
        Insert: Omit<ExhibitionRegistration, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<ExhibitionRegistration, 'id' | 'created_at' | 'updated_at'>>
      }
      trade_expo_registrations: {
        Row: TradeExpoRegistration
        Insert: Omit<TradeExpoRegistration, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<TradeExpoRegistration, 'id' | 'created_at' | 'updated_at'>>
      }
      agents: {
        Row: Agent
        Insert: Omit<Agent, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Agent, 'id' | 'created_at' | 'updated_at'>>
      }
    }
  }
} 