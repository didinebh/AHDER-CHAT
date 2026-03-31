'use client'

import { useState } from 'react'
import { useChatStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

interface NewGroupModalProps {
  onClose: () => void
  onCreateGroup: (groupId: string) => void
}

export default function NewGroupModal({ onClose, onCreateGroup }: NewGroupModalProps) {
  const { user } = useChatStore()
  const [groupName, setGroupName] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  // Search users
  useState(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }

    const timer = setTimeout(async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, username, avatar_url, status')
        .ilike('username', `%${searchQuery}%`)
        .neq('id', user?.id)
        .limit(10)

      if (!error && data) {
        setSearchResults(data)
      }
    }, 300)

    return () => clearTimeout(timer)
  })

  const toggleUser = (userId: string) => {
    setSelectedUsers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    )
  }

  const handleCreateGroup = async () => {
    if (!groupName.trim()) {
      toast.error('Please enter a group name')
      return
    }

    if (selectedUsers.length < 1) {
      toast.error('Select at least one member')
      return
    }

    setLoading(true)

    try {
      // Create group
      const { data: group, error: groupError } = await supabase
        .from('groups')
        .insert({
          name: groupName,
          description: '',
          created_by: user?.id,
        })
        .select()
        .single()

      if (groupError) throw groupError

      // Add members (including creator)
      const members = [user?.id, ...selectedUsers].filter(Boolean)
      const memberData = members.map((userId) => ({
        group_id: group.id,
        user_id: userId,
        role: userId === user?.id ? 'admin' : 'member',
      }))

      const { error: membersError } = await supabase.from('group_members').insert(memberData)

      if (membersError) throw membersError

      toast.success('Group created successfully!')
      onCreateGroup(group.id)
    } catch (error: any) {
      toast.error('Failed to create group: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass rounded-2xl p-6 w-full max-w-md border border-razer-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-blogh text-xl text-razer-green" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Create Group
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Group Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-1.5">Group Name</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Enter group name..."
            className="w-full bg-razer-slate-gray border border-razer-border rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:border-razer-green focus:outline-none"
          />
        </div>

        {/* Search Users */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-1.5">Add Members</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full bg-razer-slate-gray border border-razer-border rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:border-razer-green focus:outline-none"
          />
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-4 max-h-40 overflow-y-auto space-y-2">
            {searchResults.map((result) => (
              <button
                key={result.id}
                onClick={() => toggleUser(result.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                  selectedUsers.includes(result.id)
                    ? 'bg-razer-green/10 border border-razer-green'
                    : 'bg-razer-slate-gray/50 border border-razer-border hover:border-razer-green/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-razer-green/20 to-razer-green/5 flex items-center justify-center text-razer-green text-sm font-bold">
                    {result.username?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white text-sm">{result.username}</span>
                </div>
                {selectedUsers.includes(result.id) && (
                  <svg className="w-5 h-5 text-razer-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Selected Users */}
        {selectedUsers.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-400 mb-2">
              {selectedUsers.length} member{selectedUsers.length > 1 ? 's' : ''} selected
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg bg-razer-slate-gray border border-razer-border text-gray-300 hover:bg-razer-charcoal transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleCreateGroup}
            disabled={loading || !groupName.trim()}
            className="flex-1 px-4 py-2.5 rounded-lg bg-razer-green text-razer-black font-medium hover:bg-razer-green-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create Group'}
          </button>
        </div>
      </div>
    </div>
  )
}
