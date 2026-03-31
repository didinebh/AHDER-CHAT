'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useChatStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const router = useRouter()
  const { setUser } = useChatStore()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()

        if (sessionError) {
          console.error('Session error:', sessionError)
          setError('Failed to load session')
          return
        }

        if (session?.user) {
          // Fetch user profile
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single()

          if (profileError) {
            console.error('Profile error:', profileError)
            setError('Failed to load profile')
            return
          }

          if (profile) {
            setUser(profile as any)
            router.push('/dashboard')
            return
          }
        }

        // No session - redirect to login
        router.push('/auth/login')
      } catch (err: any) {
        console.error('Home error:', err)
        setError(err.message)
      }
    }

    checkSession()
  }, [router, setUser])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-razer-black">
        <div className="text-center">
          <h1 className="font-blogh text-6xl font-bold text-razer-green neon-text mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            AHDER
          </h1>
          <p className="text-red-400 mb-4">{error}</p>
          <Link href="/auth/login" className="text-razer-green hover:underline">
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-razer-black">
      <div className="text-center">
        <h1 className="font-blogh text-6xl font-bold text-razer-green neon-text mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          AHDER
        </h1>
        <p className="text-gray-400 text-lg">Loading...</p>
      </div>
    </div>
  )
}
