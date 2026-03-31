'use client'

import { useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { useChatStore } from '@/lib/store'
import toast from 'react-hot-toast'

interface MessageInputProps {
  onSendMessage: (content: string, mediaUrl?: string, mediaType?: 'image' | 'gif') => void
  onOpenGifPicker: () => void
}

export default function MessageInput({ onSendMessage, onOpenGifPicker }: MessageInputProps) {
  const { user } = useChatStore()
  const [content, setContent] = useState('')
  const [sending, setSending] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!content.trim() && !fileInputRef.current?.files?.length) return

    setSending(true)

    try {
      // Handle file upload
      if (fileInputRef.current?.files?.[0]) {
        const file = fileInputRef.current.files[0]
        const fileExt = file.name.split('.').pop()
        const fileName = `${user?.id}-${Date.now()}.${fileExt}`
        const filePath = `chat-media/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('ahder-uploads')
          .upload(filePath, file)

        if (uploadError) throw uploadError

        const { data: urlData } = await supabase.storage
          .from('ahder-uploads')
          .getPublicUrl(filePath)

        onSendMessage('', urlData.publicUrl, 'image')
      } else {
        onSendMessage(content)
      }

      setContent('')
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (error: any) {
      toast.error('Failed to send message: ' + error.message)
    } finally {
      setSending(false)
    }
  }

  const handleFileSelect = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="p-4 glass border-t border-razer-border">
      <form onSubmit={handleSubmit} className="flex items-end gap-3">
        {/* File upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={() => {}}
        />
        <button
          type="button"
          onClick={handleFileSelect}
          className="w-10 h-10 rounded-xl bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-razer-green hover:border-razer-green/50 transition-all flex-shrink-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>

        {/* GIF button */}
        <button
          type="button"
          onClick={onOpenGifPicker}
          className="w-10 h-10 rounded-xl bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-razer-green hover:border-razer-green/50 transition-all flex-shrink-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>

        {/* Text input */}
        <div className="flex-1 relative">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSubmit(e)
              }
            }}
            placeholder="Type a message..."
            rows={1}
            className="w-full bg-razer-slate-gray border border-razer-border rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:border-razer-green focus:outline-none resize-none max-h-32"
            style={{ minHeight: '44px' }}
          />
        </div>

        {/* Send button */}
        <button
          type="submit"
          disabled={sending || (!content.trim() && !fileInputRef.current?.files?.length)}
          className="w-10 h-10 rounded-xl bg-razer-green text-razer-black flex items-center justify-center hover:bg-razer-green-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  )
}
