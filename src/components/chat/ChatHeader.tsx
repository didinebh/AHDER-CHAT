'use client'

import { User } from '@/lib/supabase'

interface ChatHeaderProps {
  participant?: User
}

export default function ChatHeader({ participant }: ChatHeaderProps) {
  if (!participant) {
    return null
  }

  return (
    <header className="h-16 glass border-b border-razer-border flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-razer-green/20 to-razer-green/5 flex items-center justify-center text-razer-green font-bold">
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

        {/* User info */}
        <div>
          <h3 className="font-medium text-white">{participant.username}</h3>
          <p className="text-xs text-gray-400">
            {participant.status === 'online'
              ? 'Online'
              : participant.status === 'away'
              ? 'Away'
              : 'Offline'}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="w-9 h-9 rounded-lg bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-razer-green hover:border-razer-green/50 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </button>
        <button className="w-9 h-9 rounded-lg bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-razer-green hover:border-razer-green/50 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
        <button className="w-9 h-9 rounded-lg bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500/50 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </header>
  )
}
