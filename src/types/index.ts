export interface Profile {
  id: string
  email: string
  username: string
  avatar_url?: string
  status?: 'online' | 'offline' | 'away'
  bio?: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  content?: string
  media_url?: string
  media_type?: 'image' | 'gif'
  created_at: string
  read: boolean
}

export interface Friendship {
  id: string
  user_id: string
  friend_id: string
  status: 'pending' | 'accepted' | 'blocked'
  created_at: string
}

export interface Conversation {
  id: string
  participant_id: string
  participant: Profile
  last_message?: Message
  unread_count: number
}
