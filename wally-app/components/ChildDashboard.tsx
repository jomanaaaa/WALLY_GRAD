"use client"

import { useEffect, useState } from "react"
import SetGoalPage from "./set-goal-page"
import { fetchGoalsForChild, deleteGoal } from "@/lib/api"

interface Goal {
  name: string
  targetAmount: number
  currentAmount: number
  timeRange: string
  goalId?: number
}

type PageView = "dashboard" | "set-goal"

export default function ChildDashboard({ childId = 1, onLogout }: { childId?: number; onLogout: () => void }) {
  const [currentPage, setCurrentPage] = useState<PageView>("dashboard")
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null)

  useEffect(() => {
    const loadGoals = async () => {
      setLoading(true)
      console.log("[v0] Loading goals for child:", childId)
      const fetchedGoals = await fetchGoalsForChild(childId)
      console.log("[v0] Goals loaded:", fetchedGoals)

      const convertedGoals = fetchedGoals.map((goal: any) => ({
        name: goal.name,
        targetAmount: goal.targetAmount,
        currentAmount: goal.currentAmount,
        timeRange: goal.timeRange,
        goalId: goal.goalId,
      }))
      setGoals(convertedGoals)
      setLoading(false)
    }
    loadGoals()
  }, [childId])

  const handleGoalSet = (newGoal: Goal) => {
    if (editingGoal?.goalId) {
      setGoals(goals.map((g) => (g.goalId === editingGoal.goalId ? newGoal : g)))
      setEditingGoal(null)
    } else {
      setGoals([...goals, newGoal])
    }
  }

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal)
    setCurrentPage("set-goal")
  }

  const handleDeleteGoal = async (goalId?: number) => {
    if (!goalId) return
    const success = await deleteGoal(goalId)
    if (success) {
      setGoals(goals.filter((g) => g.goalId !== goalId))
    }
  }

  if (currentPage === "set-goal") {
    return (
      <SetGoalPage
        currentGoal={editingGoal}
        childId={childId}
        onGoalSet={handleGoalSet}
        onBack={() => {
          setCurrentPage("dashboard")
          setEditingGoal(null)
        }}
      />
    )
  }

  const getWeeklySavingsNeeded = (goal: Goal) => {
    const timeRangeMap: { [key: string]: number } = {
      "1-month": 4,
      "3-months": 12,
      "6-months": 26,
      "1-year": 52,
    }
    const weeks = timeRangeMap[goal.timeRange] || 4
    const amountNeeded = goal.targetAmount - goal.currentAmount
    return amountNeeded / weeks
  }

  const getTimeRangeLabel = (timeRange: string) => {
    const timeRangeMap: { [key: string]: string } = {
      "1-month": "1 month",
      "3-months": "3 months",
      "6-months": "6 months",
      "1-year": "1 year",
    }
    return timeRangeMap[timeRange] || "1 month"
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: "#0052CC" }}>
        <h1 className="text-2xl font-bold">Hi,Zyad! 👋</h1>
        <p className="text-sm opacity-90">Your money dashboard</p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl p-6 text-white">
          <p className="text-sm opacity-90">Your Balance</p>
          <h2 className="text-4xl font-bold">$245.50</h2>
          <div className="flex justify-between mt-4 text-xs">
            <span>Daily Limit: $20</span>
            <span>Spent: $5</span>
          </div>
        </div>

        {/* Saving Goals Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800 text-lg">Saving Goals</h3>
            <span className="text-sm text-gray-600">
              {goals.length} goal{goals.length !== 1 ? "s" : ""}
            </span>
          </div>

          {loading ? (
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <p className="text-gray-600">Loading goals...</p>
            </div>
          ) : goals.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <p className="text-gray-600 mb-3">No saving goals yet</p>
              <button
                onClick={() => {
                  setEditingGoal(null)
                  setCurrentPage("set-goal")
                }}
                className="text-sm font-semibold text-white px-4 py-2 rounded-lg transition hover:opacity-90"
                style={{ backgroundColor: "#0052CC" }}
              >
                Add Your First Goal
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {goals.map((goal) => {
                const progressPercentage = Math.round((goal.currentAmount / goal.targetAmount) * 100)
                const amountNeeded = goal.targetAmount - goal.currentAmount

                return (
                  <div key={goal.goalId} className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{goal.name}</h4>
                        <p className="text-xs text-gray-500">Target: {getTimeRangeLabel(goal.timeRange)}</p>
                      </div>
                      <span className="text-sm font-semibold" style={{ color: "#00A86B" }}>
                        {progressPercentage}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div
                        className="bg-gradient-to-r from-orange-400 to-pink-500 h-3 rounded-full"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>

                    <p className="text-xs text-gray-500 mb-2">
                      ${goal.currentAmount.toFixed(2)} of ${goal.targetAmount.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-600 font-semibold mb-3">Need: ${amountNeeded.toFixed(2)} more</p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditGoal(goal)}
                        className="flex-1 text-xs font-semibold py-2 rounded-lg transition"
                        style={{ backgroundColor: "#E8F0FF", color: "#0052CC" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteGoal(goal.goalId)}
                        className="flex-1 text-xs font-semibold py-2 rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold" style={{ color: "#0052CC" }}>
              8
            </p>
            <p className="text-xs text-gray-600">Days Left</p>
          </div>
          <div className="bg-teal-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold" style={{ color: "#00A86B" }}>
              $15
            </p>
            <p className="text-xs text-gray-600">Can Spend</p>
          </div>
        </div>

        {/* Recent Purchases */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">Recent Purchases</h3>
          <div className="space-y-2">
            {[
              { emoji: "🍕", name: "Pizza Hut", amount: "-$12.50" },
              { emoji: "🎬", name: "Movie Tickets", amount: "-$15.00" },
              { emoji: "🎮", name: "Game Pass", amount: "-$9.99" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.emoji}</span>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                </div>
                <p className="font-bold text-gray-800">{item.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Special Offers */}
        <div
          className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-4 border-2"
          style={{ borderColor: "#FF6B35" }}
        >
          <h3 className="font-bold text-gray-800 mb-2">✨ Special Offers</h3>
          <p className="text-sm text-gray-700">Get 10% cashback on your next purchase!</p>
        </div>

        {/* Money Tips */}
        <div className="bg-green-50 rounded-2xl p-4">
          <h3 className="font-bold text-gray-800 mb-2">💡 Money Tip</h3>
          <p className="text-sm text-gray-700">
            {goals.length > 0
              ? `You have ${goals.length} goal${goals.length !== 1 ? "s" : ""}. Keep saving to reach them all!`
              : "Set a saving goal to start your money journey!"}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => {
              setEditingGoal(null)
              setCurrentPage("set-goal")
            }}
            className="w-full py-3 rounded-xl font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "#FF6B35" }}
          >
            + Add New Goal
          </button>
          <button className="w-full py-3 rounded-xl font-semibold text-white" style={{ backgroundColor: "#A8D8EA" }}>
            Learn About Money
          </button>
          <button onClick={onLogout} className="w-full py-3 rounded-xl font-semibold text-gray-700 bg-gray-200">
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
