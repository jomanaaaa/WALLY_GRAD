"use client"

import type React from "react"
import { useState } from "react"

interface AddChildPageProps {
  onChildAdded: (child: {
    childId: number
    name: string
    age: number
    activities: string
    pocketMoney: number
    gender: string
    username: string
    password: string
  }) => void
  onBack: () => void
  parentId: number
}

export default function AddChildPage({ onChildAdded, onBack, parentId }: AddChildPageProps) {
  const [form, setForm] = useState({ name: "", age: "", activities: "", pocketMoney: "", gender: "", username: "", password: "" })
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const { createChild } = await import("@/lib/api")
      const newChild = {
        name: form.name,
        age: Number.parseInt(form.age),
        activities: form.activities,
        pocketMoney: Number.parseFloat(form.pocketMoney),
        gender: form.gender,
        username: form.username,
        password: form.password,
          parent_id: 1// Add this line

      }

      const createdChild = await createChild(newChild, parentId)

      if (createdChild && createdChild.childId) {
        setSuccess(true)
        onChildAdded({
          childId: createdChild.childId,
          name: createdChild.name,
          age: createdChild.age,
          activities: createdChild.activities,
          pocketMoney: createdChild.pocketMoney,
          gender: createdChild.gender,
          username: createdChild.username,
          password: createdChild.password,
        })
        setTimeout(() => {
          setForm({ name: "", age: "", activities: "", pocketMoney: "", gender: "", username: "", password: "" })
          setSuccess(false)
          onBack()
        }, 1500)
      } else {
        setError("Failed to add child. Please ensure the backend is running.")
      }
    } catch (err) {
      console.error("[v0] Error:", err)
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="p-6 text-white flex items-center gap-4" style={{ backgroundColor: "#E91E63" }}>
        <button onClick={onBack} className="text-2xl hover:opacity-80">
          ←
        </button>
        <div>
          <h1 className="text-2xl font-bold">Add a Child</h1>
          <p className="text-sm opacity-90">Tell us about your child</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-md mx-auto">
        {success ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Child Added Successfully!</h2>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Child's Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                placeholder="e.g., Emma"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Age *</label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                required
                min="1"
                max="18"
                placeholder="e.g., 12"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Activities or Training</label>
              <textarea
                value={form.activities}
                onChange={(e) => setForm({ ...form, activities: e.target.value })}
                placeholder="e.g., Piano lessons, Soccer, Swimming"
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Gender *</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">Select Gender</option>
                <option value="boy">Boy</option>
                <option value="girl">Girl</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Username *</label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                placeholder="e.g., emma123"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Password *</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                placeholder="Enter a secure password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Average Monthly Pocket Money ($) *
              </label>
              <input
                type="number"
                value={form.pocketMoney}
                onChange={(e) => setForm({ ...form, pocketMoney: e.target.value })}
                required
                min="0"
                step="0.01"
                placeholder="e.g., 50.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div className="flex gap-2 pt-4">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 py-2 rounded-lg font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: "#E91E63" }}
              >
                {loading ? "Adding..." : "Add Child"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
