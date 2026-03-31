'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useChatStore } from '@/lib/store'
import toast from 'react-hot-toast'

interface UserSearchProps {
  onClose: () => void
}

export default function UserSearch({ onClose }: UserSearchProps) {
  const { user } = useChatStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('id, username, avatar_url, status')
          .ilike('username', `%${query}%`)
          .neq('id', user?.id)
          .limit(10)

        if (error) throw error
        setResults(data || [])
      } catch (error: any) {
        toast.error('Search failed: ' + error.message)
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query, user])

  const handleAddFriend = async (friendId: string, friendUsername: string) => {
    try {
      const { error } = await supabase
        .from('friendships')
        .insert({
          user_id: user?.id,
          friend_id: friendId,
          status: 'pending',
        })

      if (error) throw error

      toast.success(`Friend request sent to ${friendUsername}!`)
    } catch (error: any) {
      if (error.code === '23505') {
        toast.error('Friend request already sent')
      } else {
        toast.error('Failed to send friend request')
      }
    }
  }

  const handleMessage = (userId: string) => {
    // This would open/start a conversation
    onClose()
    toast.success('Opening conversation...')
  }

  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by username..."
          className="flex-1 bg-razer-slate-gray border border-razer-border rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:border-razer-green focus:outline-none"
          autoFocus
        />
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-white transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-4">
          <div className="w-5 h-5 border-2 border-razer-green border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {results.length === 0 && !loading && searching && (
        <p className="text-center text-gray-500 text-sm py-4">No users found</p>
      )}

      <div className="space-y-2 max-h-60 overflow-y-auto">
        {results.map((result) => (
          <div
            key={result.id}
            className="flex items-center justify-between p-3 rounded-lg bg-razer-slate-gray/50 border border-razer-border hover:border-razer-green/50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-razer-green/20 to-razer-green/5 flex items-center justify-center text-razer-green font-bold text-sm">
                  {result.username?.charAt(0).toUpperCase()}
                </div>
                <div
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-razer-slate-gray ${
                    result.status === 'online'
                      ? 'bg-razer-green'
                      : result.status === 'away'
                      ? 'bg-yellow-500'
                      : 'bg-gray-500'
                  }`}
                />
              </div>
              <div>
                <p className="text-white font-medium text-sm">{result.username}</p>
                <p className="text-gray-500 text-xs">
                  {result.status === 'online' ? 'Online' : result.status === 'away' ? 'Away' : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleMessage(result.id)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-razer-green/10 text-razer-green border border-razer-green/50 hover:bg-razer-green/20 transition-all"
              >
                Message
              </button>
              <button
                onClick={() => handleAddFriend(result.id, result.username)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-razer-slate-gray text-gray-300 border border-razer-border hover:border-razer-green hover:text-razer-green transition-all"
              >
                Add Friend
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
