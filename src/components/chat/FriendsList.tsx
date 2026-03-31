'use client'

import { useState, useEffect } from 'react'
import { useChatStore } from '@/lib/store'
import { supabase, User } from '@/lib/supabase'
import UserSearch from './UserSearch'
import ConversationItem from './ConversationItem'

export default function FriendsList() {
  const { user, conversations, setConversations, setActiveConversation, activeConversation } = useChatStore()
  const [loading, setLoading] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    if (!user) return

    loadConversations()

    // Subscribe to new messages
    const channel = supabase
      .channel('messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `receiver_id=eq.${user.id}`,
        },
        () => {
          // Reload conversations on new message
          loadConversations()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user])

  const loadConversations = async () => {
    if (!user) return

    try {
      // Get all messages where user is sender or receiver
      const { data: messages, error } = await supabase
        .from('messages')
        .select(`
          *,
          sender:sender_id (id, username, avatar_url, status),
          receiver:receiver_id (id, username, avatar_url, status)
        `)
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Group by conversation partner
      const convMap = new Map<string, any>()

      messages?.forEach((msg: any) => {
        const partnerId = msg.sender_id === user.id ? msg.receiver_id : msg.sender_id
        const partner = msg.sender_id === user.id ? msg.receiver : msg.sender

        if (!convMap.has(partnerId)) {
          convMap.set(partnerId, {
            id: partnerId,
            participant: {
              id: partner.id,
              username: partner.username,
              avatar_url: partner.avatar_url,
              status: partner.status,
            },
            last_message: {
              id: msg.id,
              content: msg.content,
              media_url: msg.media_url,
              media_type: msg.media_type,
              created_at: msg.created_at,
            },
            unread_count: 0,
          })
        }
      })

      setConversations(Array.from(convMap.values()))
    } catch (error) {
      console.error('Error loading conversations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectConversation = (userId: string) => {
    setActiveConversation(userId)
  }

  return (
    <aside className="w-72 glass border-r border-razer-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-razer-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-blogh text-xl text-razer-green" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Messages
          </h2>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="w-8 h-8 rounded-lg bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-razer-green hover:border-razer-green transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* Search bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full bg-razer-slate-gray border border-razer-border rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:border-razer-green focus:outline-none transition-all"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* User Search Panel */}
      {searchOpen && (
        <div className="border-b border-razer-border">
          <UserSearch onClose={() => setSearchOpen(false)} />
        </div>
      )}

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-razer-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : conversations.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No conversations yet</p>
            <p className="text-gray-600 text-xs mt-1">Search for users to start chatting</p>
          </div>
        ) : (
          conversations.map((conv) => (
            <ConversationItem
              key={conv.id}
              conversation={conv}
              isActive={activeConversation === conv.id}
              onSelect={() => handleSelectConversation(conv.id)}
            />
          ))
        )}
      </div>
    </aside>
  )
}
