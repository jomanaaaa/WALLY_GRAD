"use client"

import type React from "react"
import { useState } from "react"
import { createGoal, updateGoal, type ApiGoal } from "@/lib/api"

interface Goal {
  name: string
  targetAmount: number
  currentAmount: number
  timeRange: string
  goalId?: number
}

interface SetGoalPageProps {
  currentGoal: Goal | null
  childId: number
  onGoalSet: (goal: Goal) => void
  onBack: () => void
}

export default function SetGoalPage({ currentGoal, childId, onGoalSet, onBack }: SetGoalPageProps) {
  const [goalName, setGoalName] = useState(currentGoal?.name || "")
  const [targetAmount, setTargetAmount] = useState(currentGoal?.targetAmount || "")
  const [currentAmount, setCurrentAmount] = useState(currentGoal?.currentAmount || "")
  const [timeRange, setTimeRange] = useState(currentGoal?.timeRange || "1-month")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const timeRangeOptions = [
    { value: "1-month", label: "1 Month", weeks: 4 },
    { value: "3-months", label: "3 Months", weeks: 12 },
    { value: "6-months", label: "6 Months", weeks: 26 },
    { value: "1-year", label: "1 Year", weeks: 52 },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!goalName.trim()) {
      setError("Please enter a goal name")
      setLoading(false)
      return
    }

    const target = Number.parseFloat(targetAmount as string)
    const current = Number.parseFloat(currentAmount as string)

    if (isNaN(target) || target <= 0) {
      setError("Please enter a valid target amount")
      setLoading(false)
      return
    }

    if (isNaN(current) || current < 0) {
      setError("Please enter a valid current amount")
      setLoading(false)
      return
    }

    if (current > target) {
      setError("Current amount cannot be more than target amount")
      setLoading(false)
      return
    }

    const newGoal: Goal = {
      name: goalName,
      targetAmount: target,
      currentAmount: current,
      timeRange: timeRange,
      goalId: currentGoal?.goalId,
    }

    const apiGoal: ApiGoal = {
      name: goalName,
      targetAmount: target,
      currentAmount: current,
      timeRange: timeRange,
    }

    console.log("[v0] Submitting goal:", { apiGoal, childId, isUpdate: !!currentGoal?.goalId })

    let result
    if (currentGoal?.goalId) {
      result = await updateGoal(currentGoal.goalId, apiGoal, childId)
    } else {
      result = await createGoal(apiGoal, childId)
    }

    if (result) {
      console.log("[v0] Goal saved successfully:", result)
      onGoalSet(newGoal)
      setSuccess(true)
      setTimeout(() => {
        onBack()
      }, 1500)
    } else {
      setError("Failed to save goal. Please check the console for details.")
    }

    setLoading(false)
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: "#0052CC" }}>
        <button onClick={onBack} className="mb-4 text-sm font-semibold opacity-90 hover:opacity-100">
          ← Back
        </button>
        <h1 className="text-2xl font-bold">Set Your Saving Goal</h1>
        <p className="text-sm opacity-90">What are you saving for?</p>
      </div>

      {/* Content */}
      <div className="p-6 max-w-md mx-auto">
        {success ? (
          <div className="bg-green-50 rounded-2xl p-6 text-center border-2 border-green-200">
            <p className="text-2xl mb-2">✅</p>
            <h2 className="text-xl font-bold text-green-800 mb-2">Goal Set Successfully!</h2>
            <p className="text-sm text-green-700">Your goal has been saved. Keep saving!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Goal Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">What's your goal?</label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="e.g., PlayStation 5, Bike, Laptop"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">Give your goal a name</p>
            </div>

            {/* Target Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">How much does it cost?</label>
              <div className="flex items-center">
                <span className="text-xl font-bold text-gray-800 mr-2">$</span>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">The total amount you need to save</p>
            </div>

            {/* Current Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">How much have you saved so far?</label>
              <div className="flex items-center">
                <span className="text-xl font-bold text-gray-800 mr-2">$</span>
                <input
                  type="number"
                  value={currentAmount}
                  onChange={(e) => setCurrentAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Your current savings towards this goal</p>
            </div>

            {/* Time Range */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                When do you want to achieve this?
              </label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              >
                {timeRangeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Choose your target timeframe</p>
            </div>

            {/* Progress Preview */}
            {targetAmount &&
              currentAmount &&
              !isNaN(Number.parseFloat(targetAmount as string)) &&
              !isNaN(Number.parseFloat(currentAmount as string)) && (
                <div className="bg-blue-50 rounded-xl p-4 mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-semibold text-gray-800">Progress</p>
                    <p className="text-sm font-bold text-blue-600">
                      {Math.round(
                        (Number.parseFloat(currentAmount as string) / Number.parseFloat(targetAmount as string)) * 100,
                      )}
                      %
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all"
                      style={{
                        width: `${Math.min((Number.parseFloat(currentAmount as string) / Number.parseFloat(targetAmount as string)) * 100, 100)}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-3 text-sm text-red-700">{error}</div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-white transition hover:opacity-90 mt-6 disabled:opacity-50"
              style={{ backgroundColor: "#0052CC" }}
            >
              {loading ? "Saving..." : "Save Goal"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
