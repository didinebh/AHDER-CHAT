'use client'

import { useState, useEffect } from 'react'
import { useChatStore } from '@/lib/store'

interface GifPickerProps {
  onSelect: (url: string) => void
  onClose: () => void
}

interface Gif {
  id: string
  title: string
  url: string
  preview: string
}

export default function GifPicker({ onSelect, onClose }: GifPickerProps) {
  const { user } = useChatStore()
  const [gifs, setGifs] = useState<Gif[]>([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)

  const apiKey = process.env.NEXT_PUBLIC_GIPHY_API_KEY

  const fetchGifs = async (searchQuery = 'trending', pageNum = 0) => {
    setLoading(true)
    try {
      const endpoint = searchQuery === 'trending'
        ? `https://api.giphy.com/v1/gifs/trending?api_key=${apiKey}&limit=20&offset=${pageNum * 20}&rating=g`
        : `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${encodeURIComponent(searchQuery)}&limit=20&offset=${pageNum * 20}&rating=g`

      const res = await fetch(endpoint)
      const data = await res.json()

      const formattedGifs: Gif[] = data.data.map((gif: any) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.fixed_height.url,
        preview: gif.images.fixed_height_downsampled.url,
      }))

      if (pageNum === 0) {
        setGifs(formattedGifs)
      } else {
        setGifs((prev) => [...prev, ...formattedGifs])
      }
    } catch (error) {
      console.error('Failed to fetch GIFs:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (apiKey) {
      fetchGifs()
    } else {
      // Fallback: Use placeholder GIFs if no API key
      setGifs([
        { id: '1', title: 'Hello', url: 'https://media.giphy.com/media/l0HlHFRbmaZtBRhXG/giphy.gif', preview: '' },
        { id: '2', title: 'Cool', url: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif', preview: '' },
        { id: '3', title: 'Love', url: 'https://media.giphy.com/media/26FLdmIp6wJr91JAI/giphy.gif', preview: '' },
        { id: '4', title: 'Laugh', url: 'https://media.giphy.com/media/3o6Zt6ML6BklcajjsA/giphy.gif', preview: '' },
        { id: '5', title: 'Wow', url: 'https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif', preview: '' },
        { id: '6', title: 'Happy', url: 'https://media.giphy.com/media/26u4cqiYI30juCOuI/giphy.gif', preview: '' },
        { id: '7', title: 'Thumbs Up', url: 'https://media.giphy.com/media/111ebonMs90YLu/giphy.gif', preview: '' },
        { id: '8', title: 'Bye', url: 'https://media.giphy.com/media/d30nZayWVvZiSfZS/giphy.gif', preview: '' },
      ])
    }
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      fetchGifs(query.trim(), 0)
      setPage(0)
    } else {
      fetchGifs('trending', 0)
      setPage(0)
    }
  }

  return (
    <div className="absolute bottom-full right-0 mb-4 w-80 glass rounded-xl border border-razer-border overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-3 border-b border-razer-border flex items-center justify-between">
        <span className="text-sm font-medium text-white">GIF Picker</span>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-razer-slate-gray transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="p-3 border-b border-razer-border">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search GIFs..."
          className="w-full bg-razer-slate-gray border border-razer-border rounded-lg px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-razer-green focus:outline-none"
        />
      </form>

      {/* GIF Grid */}
      <div className="p-3 max-h-80 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-razer-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : gifs.length === 0 ? (
          <p className="text-center text-gray-500 text-sm py-8">No GIFs found</p>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {gifs.map((gif) => (
              <button
                key={gif.id}
                onClick={() => onSelect(gif.url)}
                className="relative aspect-square rounded-lg overflow-hidden border border-razer-border hover:border-razer-green transition-all group"
              >
                <img
                  src={gif.preview || gif.url}
                  alt={gif.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs text-white">Send</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Load more */}
      {!loading && gifs.length > 0 && apiKey && (
        <div className="p-3 border-t border-razer-border">
          <button
            onClick={() => {
              setPage(page + 1)
              fetchGifs(query || 'trending', page + 1)
            }}
            className="w-full py-2 text-sm text-razer-green hover:bg-razer-green/10 rounded-lg transition-all"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  )
}
