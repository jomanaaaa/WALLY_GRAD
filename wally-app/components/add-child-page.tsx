"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface Hobby {
  id: number
  hobbyname: string
}

interface AddChildPageProps {
  onChildAdded: (child: {
    child_id: number
    firstname: string
    age: number
    gender: string
    username: string
    password_hash: string
    balance: string
    spending_limit: string
    hobbies: number[]
  }) => void
    parentId: number   // ✅ ADD THIS

  onBack: () => void
}

export default function AddChildPage({ onChildAdded, onBack,parentId }: AddChildPageProps) {
  const [form, setForm] = useState({
    firstname: "",
    age: "",
    gender: "",
    username: "",
    password_hash: "",
    balance: "",
    spending_limit: "",
    hobbies: [] as number[],
  })
  const [hobbyOptions, setHobbyOptions] = useState<Hobby[]>([])
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Fetch hobbies from backend
  useEffect(() => {
    async function fetchHobbies() {
      try {
        const { getHobbies } = await import("@/lib/api")
        const hobbies: Hobby[] = await getHobbies()
        setHobbyOptions(hobbies)
      } catch (err) {+
        console.error("Failed to fetch hobbies:", err)
      }
    }
    fetchHobbies()
  }, [])
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setLoading(true)
  setError("")

  try {
    const { createChild } = await import("@/lib/api")

    const newChild = {
      firstname: form.firstname,
      age: Number(form.age),
      gender: form.gender,
      username: form.username,
      password_hash: form.password_hash,
      balance: Number(form.balance) || 0,
      spending_limit: Number(form.spending_limit) || 0,
      hobbies: form.hobbies,
      parent_id: 1, // test parent
    }

    console.log("📤 Sending child to backend:", newChild)

    const createdChild = await createChild(newChild)

    console.log("📥 Returned from backend:", createdChild)
    console.log("childId:", createdChild?.childId)
    console.log("child_id:", createdChild?.child_id)

    // Normalize ID
    const cid =
      createdChild.childId ||
      createdChild.child_id ||
      createdChild.id ||
      null

    if (cid) {
      setSuccess(true)

      onChildAdded({
        child_id: cid,
        firstname: createdChild.firstname,
        age: createdChild.age,
        gender: createdChild.gender,
        username: createdChild.username,
        password_hash: createdChild.password_hash,
        balance: createdChild.balance,
        spending_limit: createdChild.spending_limit,
        hobbies: createdChild.hobbies,
      })

      // Reset form & go back
      setTimeout(() => {
        setForm({
          firstname: "",
          age: "",
          gender: "",
          username: "",
          password_hash: "",
          balance: "",
          spending_limit: "",
          hobbies: [],
        })
        setSuccess(false)
        onBack()
      }, 1500)
    } else {
      setError("Failed to add child. Check backend.")
    }
  } catch (err) {
    console.error("❌ Error adding child:", err)
    setError("An error occurred. Please try again.")
  } finally {
    setLoading(false)
  }
}

  const toggleHobby = (id: number) => {
    setForm((prev) => ({
      ...prev,
      hobbies: prev.hobbies.includes(id)
        ? prev.hobbies.filter((h) => h !== id)
        : [...prev.hobbies, id],
    }))
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="p-6 text-white flex items-center gap-4" style={{ backgroundColor: "#E91E63" }}>
        <button onClick={onBack} className="text-2xl hover:opacity-80">←</button>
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

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">First Name *</label>
              <input
                type="text"
                value={form.firstname}
                onChange={(e) => setForm({ ...form, firstname: e.target.value })}
                required
                placeholder="e.g., Emma"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* Age */}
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

            {/* Gender */}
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

            {/* Username */}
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

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Password *</label>
              <input
                type="password_hash"
                value={form.password_hash}
                onChange={(e) => setForm({ ...form, password_hash: e.target.value })}
                required
                placeholder="Enter a secure password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* Balance */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Balance ($)</label>
              <input
                type="number"
                value={form.balance}
                onChange={(e) => setForm({ ...form, balance: e.target.value })}
                placeholder="e.g., 0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* Spending Limit */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Spending Limit ($)</label>
              <input
                type="number"
                value={form.spending_limit}
                onChange={(e) => setForm({ ...form, spending_limit: e.target.value })}
                placeholder="e.g., 50"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* Hobbies */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Hobbies</label>
              <div className="flex flex-wrap gap-2">
                {hobbyOptions.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => toggleHobby(h.id)}
                    className={`px-3 py-1 rounded-full border ${
                      form.hobbies.includes(h.id) ? "bg-pink-500 text-white" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {h.hobbyname}
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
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
