import { create } from 'zustand'
import { User, Message, Conversation } from './supabase'

interface ChatState {
  // Auth state
  user: User | null
  isAuthenticated: boolean

  // Chat state
  conversations: Conversation[]
  activeConversation: string | null
  messages: Map<string, Message[]>

  // Actions
  setUser: (user: User | null) => void
  setConversations: (conversations: Conversation[]) => void
  setActiveConversation: (userId: string | null) => void
  addMessage: (conversationId: string, message: Message) => void
  markMessagesRead: (conversationId: string) => void
  reset: () => void
}

export const useChatStore = create<ChatState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  conversations: [],
  activeConversation: null,
  messages: new Map(),

  setUser: (user) => set({
    user,
    isAuthenticated: !!user
  }),

  setConversations: (conversations) => set({ conversations }),

  setActiveConversation: (userId) => {
    set({ activeConversation: userId })
    if (userId) {
      get().markMessagesRead(userId)
    }
  },

  addMessage: (conversationId, message) => {
    const messages = get().messages
    const existing = messages.get(conversationId) || []
    messages.set(conversationId, [...existing, message])
    set({ messages })
  },

  markMessagesRead: (conversationId) => {
    // Mark all messages from this conversation as read
    // This would typically update the database
    console.log('Marking messages as read for:', conversationId)
  },

  reset: () => set({
    user: null,
    isAuthenticated: false,
    conversations: [],
    activeConversation: null,
    messages: new Map(),
  }),
}))
