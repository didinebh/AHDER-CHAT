'use client'

import { useState, useEffect, useRef } from 'react'
import { useChatStore } from '@/lib/store'
import { supabase, Message } from '@/lib/supabase'
import ChatHeader from '@/components/chat/ChatHeader'
import MessageList from '@/components/chat/MessageList'
import MessageInput from '@/components/chat/MessageInput'
import GifPicker from '@/components/chat/GifPicker'
import toast from 'react-hot-toast'

export default function ChatPage() {
  const { user, activeConversation, setActiveConversation, conversations, addMessage } = useChatStore()
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [showGifPicker, setShowGifPicker] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const activeConv = conversations.find((c) => c.id === activeConversation)

  useEffect(() => {
    if (!activeConversation || !user) {
      setMessages([])
      return
    }

    loadMessages()

    // Subscribe to new messages in this conversation
    const channel = supabase
      .channel(`chat:${activeConversation}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `or(sender_id.eq.${user.id},receiver_id.eq.${activeConversation})`,
        },
        (payload) => {
          const newMessage = payload.new as Message
          setMessages((prev) => [...prev, newMessage])
          addMessage(activeConversation, newMessage)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [activeConversation, user])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadMessages = async () => {
    if (!activeConversation || !user) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .or(`and(sender_id.eq.${user.id},receiver_id.eq.${activeConversation}),and(sender_id.eq.${activeConversation},receiver_id.eq.${user.id})`)
        .order('created_at', { ascending: true })

      if (error) throw error
      setMessages(data || [])
    } catch (error: any) {
      toast.error('Failed to load messages')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = async (content: string, mediaUrl?: string, mediaType?: 'image' | 'gif') => {
    if (!activeConversation || !user) return

    try {
      const { error } = await supabase.from('messages').insert({
        sender_id: user.id,
        receiver_id: activeConversation,
        content: content || null,
        media_url: mediaUrl || null,
        media_type: mediaType || null,
      })

      if (error) throw error
    } catch (error: any) {
      toast.error('Failed to send message')
      console.error(error)
    }
  }

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-razer-black to-razer-slate-gray">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-razer-green/10 flex items-center justify-center">
            <svg className="w-12 h-12 text-razer-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h2 className="font-blogh text-2xl text-white mb-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Welcome to AHDER
          </h2>
          <p className="text-gray-400 max-w-sm">
            Select a conversation from the left or search for a user to start chatting
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <ChatHeader participant={activeConv?.participant} />

      <MessageList
        messages={messages}
        loading={loading}
        currentUserId={user?.id || ''}
        messagesEndRef={messagesEndRef}
      />

      <MessageInput
        onSendMessage={handleSendMessage}
        onOpenGifPicker={() => setShowGifPicker(!showGifPicker)}
      />

      {showGifPicker && (
        <GifPicker
          onSelect={(url) => {
            handleSendMessage('', url, 'gif')
            setShowGifPicker(false)
          }}
          onClose={() => setShowGifPicker(false)}
        />
      )}
    </>
  )
}
