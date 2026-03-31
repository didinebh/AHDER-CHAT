'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useChatStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'

interface SidebarProps {
  logoUrl?: string
}

export default function Sidebar({ logoUrl }: SidebarProps) {
  const router = useRouter()
  const { user, reset } = useChatStore()
  const [activeTab, setActiveTab] = useState<'chat' | 'friends' | 'settings'>('chat')

  const handleLogout = async () => {
    await supabase.auth.signOut()
    reset()
    router.push('/auth/login')
  }

  const navItems = [
    {
      id: 'chat' as const,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      label: 'Messages',
      href: '/dashboard',
    },
    {
      id: 'friends' as const,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      label: 'Friends',
      href: '/dashboard/friends',
    },
    {
      id: 'settings' as const,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'Settings',
      href: '/dashboard/settings',
    },
  ]

  return (
    <aside className="w-20 glass-dark flex flex-col items-center py-6 border-r border-razer-border">
      {/* Logo - Top Left */}
      <div className="mb-8">
        {logoUrl ? (
          <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-razer-green/50">
            <Image src={logoUrl} alt="AHDER Logo" width={48} height={48} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl bg-razer-green/10 border-2 border-razer-green flex items-center justify-center">
            <span className="text-razer-green font-bold text-lg" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              A
            </span>
          </div>
        )}
      </div>

      {/* Navigation Icons */}
      <nav className="flex-1 flex flex-col items-center gap-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id)
              router.push(item.href)
            }}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              activeTab === item.id
                ? 'bg-razer-green/10 border border-razer-green text-razer-green'
                : 'bg-razer-slate-gray border border-razer-border text-gray-400 hover:text-razer-green hover:border-razer-green/50'
            }`}
            title={item.label}
          >
            {item.icon}
          </button>
        ))}
      </nav>

      {/* User profile & Logout */}
      <div className="mt-auto flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-razer-green/20 to-razer-green/5 flex items-center justify-center text-razer-green font-bold border border-razer-green/30">
            {user?.avatar_url ? (
              <Image
                src={user.avatar_url}
                alt={user.username || 'User'}
                width={40}
                height={40}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              user?.username?.charAt(0).toUpperCase() || 'U'
            )}
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-razer-green rounded-full border-2 border-razer-black" />
        </div>

        <button
          onClick={handleLogout}
          className="w-12 h-12 rounded-xl bg-razer-slate-gray border border-razer-border flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500/50 transition-all"
          title="Logout"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </aside>
  )
}
