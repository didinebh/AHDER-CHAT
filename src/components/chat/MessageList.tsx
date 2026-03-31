'use client'

import { Message } from '@/lib/supabase'
import MessageBubble from './MessageBubble'

interface MessageListProps {
  messages: Message[]
  loading: boolean
  currentUserId: string
  messagesEndRef: React.RefObject<HTMLDivElement>
}

export default function MessageList({
  messages,
  loading,
  currentUserId,
  messagesEndRef,
}: MessageListProps) {
  const format_date = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const yesterday = new Date(now)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === now.toDateString()) {
      return 'Today'
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    }
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }

  // Group messages by date
  const groupedMessages = messages.reduce((acc, message) => {
    const dateKey = format_date(message.created_at)
    if (!acc[dateKey]) {
      acc[dateKey] = []
    }
    acc[dateKey].push(message)
    return acc
  }, {} as Record<string, Message[]>)

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-razer-green border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading messages...</p>
        </div>
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-sm">No messages yet</p>
          <p className="text-gray-600 text-xs mt-1">Say hello and start the conversation!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {Object.entries(groupedMessages).map(([dateLabel, dayMessages]) => (
        <div key={dateLabel}>
          {/* Date separator */}
          <div className="flex items-center justify-center mb-4">
            <span className="px-3 py-1 text-xs text-gray-500 bg-razer-slate-gray rounded-full border border-razer-border">
              {dateLabel}
            </span>
          </div>

          {/* Messages */}
          <div className="space-y-2">
            {dayMessages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                isOwn={message.sender_id === currentUserId}
                showAvatar={
                  index === 0 ||
                  dayMessages[index - 1]?.sender_id !== message.sender_id
                }
              />
            ))}
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  )
}
