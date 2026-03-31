'use client'

import { Message } from '@/lib/supabase'
import { useState } from 'react'

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
  showAvatar?: boolean
}

export default function MessageBubble({ message, isOwn, showAvatar = true }: MessageBubbleProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div
      className={`flex gap-3 message-in ${
        isOwn ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {/* Avatar placeholder */}
      <div className={`w-8 flex-shrink-0 ${showAvatar ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-razer-green/20 to-razer-green/5 flex items-center justify-center text-razer-green text-xs font-bold">
          {isOwn ? 'Y' : '?'}
        </div>
      </div>

      {/* Message content */}
      <div
        className={`max-w-[70%] ${
          isOwn ? 'items-end' : 'items-start'
        } flex flex-col`}
      >
        <div
          className={`rounded-2xl px-4 py-2.5 ${
            isOwn
              ? 'bg-razer-green text-razer-black rounded-br-sm'
              : 'bg-razer-slate-gray text-white border border-razer-border rounded-bl-sm'
          }`}
        >
          {/* Text content */}
          {message.content && (
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
              {message.content}
            </p>
          )}

          {/* Media content */}
          {message.media_url && (
            <div className="mt-2">
              {message.media_type === 'image' || message.media_type === 'gif' ? (
                <div className="relative rounded-lg overflow-hidden">
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-razer-slate-gray animate-pulse rounded-lg" />
                  )}
                  <img
                    src={message.media_url}
                    alt="Shared media"
                    className={`max-w-full max-h-64 object-cover transition-opacity duration-300 ${
                      imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                    onLoad={() => setImageLoaded(true)}
                  />
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Timestamp */}
        <span className="text-xs text-gray-500 mt-1 px-1">
          {formatTime(message.created_at)}
        </span>
      </div>
    </div>
  )
}
