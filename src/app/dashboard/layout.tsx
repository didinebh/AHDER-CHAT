'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useChatStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import Sidebar from '@/components/chat/Sidebar'
import FriendsList from '@/components/chat/FriendsList'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { user, setUser, isAuthenticated } = useChatStore()

  useEffect(() => {
    // Check authentication
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session?.user) {
        router.push('/auth/login')
        return
      }

      // Fetch user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()

      if (profile) {
        setUser(profile as any)
        // Update status to online
        await supabase
          .from('profiles')
          .update({ status: 'online' })
          .eq('id', profile.id)
      } else {
        router.push('/auth/login')
      }
    }

    checkAuth()

    // Cleanup on unmount - set status to offline
    return () => {
      if (user?.id) {
        supabase
          .from('profiles')
          .update({ status: 'offline' })
          .eq('id', user.id)
      }
    }
  }, [router, setUser])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-razer-black">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-razer-green border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading AHDER...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex bg-razer-black overflow-hidden">
      {/* Left Sidebar - Navigation */}
      <Sidebar />

      {/* Middle - Friends List */}
      <FriendsList />

      {/* Right - Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {children}
      </main>
    </div>
  )
}
