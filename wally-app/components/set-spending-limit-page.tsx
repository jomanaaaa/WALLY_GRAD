"use client"

import type React from "react"
import { useState } from "react"

interface SetSpendingLimitPageProps {
  childName: string
  childId: number
  onLimitSet: (limit: { amount: number; frequency: "daily" | "weekly" }) => void
  onBack: () => void
}

export default function SetSpendingLimitPage({ childName, childId, onLimitSet, onBack }: SetSpendingLimitPageProps) {
  const [form, setForm] = useState({ amount: "", frequency: "weekly" as "daily" | "weekly" })
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      onLimitSet({
        amount: Number.parseFloat(form.amount),
        frequency: form.frequency,
      })
      setSuccess(true)
      setTimeout(() => {
        setForm({ amount: "", frequency: "weekly" })
        setSuccess(false)
        onBack()
      }, 1500)
    } catch (err) {
      console.error("[v0] Error:", err)
      setError("Failed to set spending limit. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="p-6 text-white flex items-center gap-4" style={{ backgroundColor: "#00A86B" }}>
        <button onClick={onBack} className="text-2xl hover:opacity-80">
          ←
        </button>
        <div>
          <h1 className="text-2xl font-bold">Set Spending Limit</h1>
          <p className="text-sm opacity-90">For {childName}</p>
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
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Spending Limit Set!</h2>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Spending Limit Amount</label>
              <div className="flex items-center">
                <span className="text-2xl font-bold text-gray-800 mr-2">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                  placeholder="0.00"
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">Frequency</label>
              <div className="space-y-2">
                <label
                  className="flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-green-500 transition"
                  style={form.frequency === "daily" ? { borderColor: "#00A86B", backgroundColor: "#F0FFF4" } : {}}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value="daily"
                    checked={form.frequency === "daily"}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        frequency: e.target.value as "daily" | "weekly",
                      })
                    }
                    className="w-4 h-4 mr-3"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">Daily Limit</p>
                    <p className="text-xs text-gray-600">Resets every day</p>
                  </div>
                </label>

                <label
                  className="flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-green-500 transition"
                  style={form.frequency === "weekly" ? { borderColor: "#00A86B", backgroundColor: "#F0FFF4" } : {}}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value="weekly"
                    checked={form.frequency === "weekly"}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        frequency: e.target.value as "daily" | "weekly",
                      })
                    }
                    className="w-4 h-4 mr-3"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">Weekly Limit</p>
                    <p className="text-xs text-gray-600">Resets every Monday</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm text-gray-600 mb-1">Summary:</p>
              <p className="text-lg font-bold text-gray-800">
                ${form.amount || "0.00"} {form.frequency === "daily" ? "per day" : "per week"}
              </p>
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
                style={{ backgroundColor: "#00A86B" }}
              >
                {loading ? "Setting..." : "Set Limit"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
