"use client"

import { useEffect, useState } from "react"
import SetGoalPage from "./set-goal-page"
import { fetchGoalsForChild, deleteGoal, fetchChildById, fetchTransactionsForChild, Child } from "@/lib/api"

interface Goal {
  name: string
  targetAmount: number
  currentAmount: number
  timeRange: string
  goalId?: number
}

interface Transaction {
  transaction_id: number
  amount: number
  description: string
  date: string
  category: string
  store: string
}

type PageView = "dashboard" | "set-goal"

export default function ChildDashboard({ childId = 4, onLogout }: { childId?: number; onLogout: () => void }) {
  const [currentPage, setCurrentPage] = useState<PageView>("dashboard")
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null)
  const [child, setChild] = useState<Child | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [childLoading, setChildLoading] = useState(true)
  const [transactionsLoading, setTransactionsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setChildLoading(true)
      setTransactionsLoading(true)

      console.log("[v0] Loading data for child:", childId)

      // Load goals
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

      // Load child data
      const fetchedChild = await fetchChildById(childId)
      console.log("[v0] Child loaded:", fetchedChild)
      setChild(fetchedChild)
      setChildLoading(false)

      // Load transactions
      const fetchedTransactions = await fetchTransactionsForChild(childId)
      console.log("[v0] Transactions loaded:", fetchedTransactions)
      setTransactions(fetchedTransactions)
      setTransactionsLoading(false)
    }
    loadData()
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
        <h1 className="text-2xl font-bold">
          Hi,{childLoading ? "..." : child?.firstname || "Child"}! 👋
        </h1>
        <p className="text-sm opacity-90">Your money dashboard</p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl p-6 text-white">
          <p className="text-sm opacity-90">Your Balance</p>
          <h2 className="text-4xl font-bold">
            ${childLoading ? "..." : parseFloat(child?.balance || "0")}
          </h2>
          <div className="flex justify-between mt-4 text-xs">
            <span>Daily Limit: ${childLoading ? "..." : parseFloat(child?.spending_limit || "0")}</span>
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
                      ${goal.currentAmount} of ${goal.targetAmount}
                    </p>
                    <p className="text-xs text-gray-600 font-semibold mb-3">Need: ${amountNeeded} more</p>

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

        
        {/* Recent Purchases */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">Recent Purchases</h3>
          {transactionsLoading ? (
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <p className="text-gray-600">Loading transactions...</p>
            </div>
          ) : transactions.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <p className="text-gray-600">No recent purchases</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((transaction) => (
                <div key={transaction.transaction_id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💳</span>
                    <div>
                      <p className="font-semibold text-gray-800">{transaction.store}</p>
                      <p className="text-xs text-gray-500">{transaction.description}</p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-800">-${Math.abs(transaction.amount)}</p>
                </div>
              ))}
            </div>
          )}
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
