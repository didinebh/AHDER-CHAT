import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper types
export type User = {
  id: string
  email: string
  username: string
  avatar_url?: string
  status?: 'online' | 'offline' | 'away'
  created_at: string
}

export type Message = {
  id: string
  sender_id: string
  receiver_id: string
  content?: string
  media_url?: string
  media_type?: 'image' | 'gif'
  created_at: string
  read: boolean
}

export type Conversation = {
  id: string
  participant_id: string
  participant: User
  last_message?: Message
  unread_count: number
}
