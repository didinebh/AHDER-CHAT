'use client'

import { Conversation } from '@/lib/supabase'

interface ConversationItemProps {
  conversation: Conversation
  isActive: boolean
  onSelect: () => void
}

export default function ConversationItem({
  conversation,
  isActive,
  onSelect,
}: ConversationItemProps) {
  const { participant, last_message, unread_count } = conversation

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (hours < 1) {
      const mins = Math.floor(diff / (1000 * 60))
      return mins < 1 ? 'Just now' : `${mins}m`
    }
    if (hours < 24) {
      return `${hours}h`
    }
    if (diff < 7 * 24 * 60 * 60 * 1000) {
      return date.toLocaleDateString('en-US', { weekday: 'short' })
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatMessagePreview = () => {
    if (!last_message) return 'Start a conversation'

    if (last_message.media_type === 'image') {
      return '📷 Photo'
    }
    if (last_message.media_type === 'gif') {
      return '🎬 GIF'
    }

    const content = last_message.content || ''
    if (content.length > 30) {
      return content.substring(0, 30) + '...'
    }
    return content
  }

  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
        isActive
          ? 'bg-razer-green/10 border border-razer-green/50'
          : 'bg-transparent border border-transparent hover:bg-razer-slate-gray/50 hover:border-razer-border'
      }`}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-razer-green/20 to-razer-green/5 flex items-center justify-center text-razer-green font-bold">
          {participant.username?.charAt(0).toUpperCase()}
        </div>
        <div
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-razer-black ${
            participant.status === 'online'
              ? 'bg-razer-green neon-glow'
              : participant.status === 'away'
              ? 'bg-yellow-500'
              : 'bg-gray-500'
          }`}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between mb-0.5">
          <span className={`font-medium truncate ${isActive ? 'text-razer-green' : 'text-white'}`}>
            {participant.username}
          </span>
          {last_message?.created_at && (
            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
              {formatTime(last_message.created_at)}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400 truncate">
            {formatMessagePreview()}
          </p>
          {unread_count > 0 && (
            <span className="ml-2 px-2 py-0.5 text-xs font-bold text-razer-black bg-razer-green rounded-full min-w-[20px] text-center">
              {unread_count}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}
