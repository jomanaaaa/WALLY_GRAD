"use client"

import { useEffect, useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import AddChildPage from "./add-child-page"
import SetSpendingLimitPage from "./set-spending-limit-page"
import { fetchChildrenForParent } from "@/lib/api"

interface Child {
  childId: number
  name: string
  age: number
  activities: string
  pocketMoney: number
  gender: string
  username: string
  password: string
  spending_limit?: number
}

interface SpendingLimit {
  id?: number
  amount: number
  frequency: "daily" | "weekly"
  created_at?: string
}

const data = [
  { name: "Food", value: 45 },
  { name: "Entertainment", value: 30 },
  { name: "Transport", value: 25 },
]

type PageView = "dashboard" | "add-child" | "set-spending-limit"

export default function ParentDashboard({ onLogout, parentId }: { onLogout: () => void; parentId: number }) {
  const [children, setChildren] = useState<Child[]>([])
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState<PageView>("dashboard")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const fetchedChildren = await fetchChildrenForParent(parentId)
        console.log("[v0] Fetched children:", fetchedChildren)

        const normalizedChildren = fetchedChildren.map((child) => ({
          ...child,
          childId: child.childId || (child as any).id || 0,
        }))

        setChildren(normalizedChildren)

        if (normalizedChildren.length > 0) {
          const firstChildId = normalizedChildren[0].childId
          setSelectedChildId(firstChildId)
        }
      } catch (error) {
        console.error("[v0] Error loading data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [parentId])

  const selectedChild = children.find((child) => child.childId === selectedChildId)
  const currentLimit = selectedChild?.spending_limit

  const handleAddChild = (newChild: Child) => {
    if (!newChild || !newChild.childId) {
      console.error("[v0] Invalid child data:", newChild)
      return
    }

    const updatedChildren = [...children, newChild]
    setChildren(updatedChildren)
    setSelectedChildId(newChild.childId)
    setCurrentPage("dashboard")
  }

  const handleSetSpendingLimit = async (limit: { amount: number; frequency: "daily" | "weekly" }) => {
    if (!selectedChildId) return

    try {
      const { updateChildSpendingLimit } = await import("@/lib/api")
      const result = await updateChildSpendingLimit(selectedChildId, limit.amount)

      if (result) {
        setChildren((prev) =>
          prev.map((child) => (child.childId === selectedChildId ? { ...child, spending_limit: limit.amount } : child)),
        )
      }
    } catch (error) {
      console.error("[v0] Error setting spending limit:", error)
    }
  }

  if (currentPage === "add-child") {
    return <AddChildPage onChildAdded={handleAddChild} onBack={() => setCurrentPage("dashboard")} parentId={parentId} />
  }

  if (currentPage === "set-spending-limit") {
    if (!selectedChildId || !selectedChild) {
      return (
        <div className="p-6 text-center">
          <p className="text-gray-600">Please select a child first</p>
          <button
            onClick={() => setCurrentPage("dashboard")}
            className="mt-4 px-4 py-2 bg-pink-500 text-white rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      )
    }
    return (
      <SetSpendingLimitPage
        childName={selectedChild.name}
        childId={selectedChildId}
        onLimitSet={handleSetSpendingLimit}
        onBack={() => setCurrentPage("dashboard")}
      />
    )
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="p-6 text-white" style={{ backgroundColor: "#E91E63" }}>
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p className="text-sm opacity-90">Monitor your child's finances</p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {children.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {children.map((child) => (
              <button
                key={child.childId}
                onClick={() => setSelectedChildId(child.childId)}
                className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition ${
                  selectedChildId === child.childId ? "text-white" : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
                style={selectedChildId === child.childId ? { backgroundColor: "#E91E63" } : {}}
              >
                {child.name}
              </button>
            ))}
          </div>
        )}

        {selectedChild ? (
          <>
            {/* Balance Overview */}
            <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-6 text-white">
              <p className="text-sm opacity-90">{selectedChild.name}'s Balance</p>
              <h2 className="text-4xl font-bold">$245.50</h2>
              <p className="text-xs opacity-75 mt-2">Updated today</p>
            </div>

            {/* Current Spending Limit */}
            {currentLimit && (
              <div className="bg-purple-50 rounded-2xl p-4 border-l-4" style={{ borderColor: "#E91E63" }}>
                <h3 className="font-bold text-gray-800 mb-2">Current Spending Limit</h3>
                <p className="text-2xl font-bold text-gray-800">${currentLimit.toFixed(2)}</p>
                <p className="text-xs text-gray-600 mt-1">Set for this child</p>
              </div>
            )}

            {/* Child Info */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <h3 className="font-bold text-gray-800 mb-3">Child Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">Age</p>
                  <p className="font-semibold text-gray-800">{selectedChild.age} years old</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Monthly Pocket Money</p>
                  <p className="font-semibold text-gray-800">${selectedChild.pocketMoney.toFixed(2)}</p>
                </div>
                {selectedChild.activities && (
                  <div className="col-span-2">
                    <p className="text-xs text-gray-600">Activities</p>
                    <p className="font-semibold text-gray-800">{selectedChild.activities}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Spending Breakdown */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <h3 className="font-bold text-gray-800 mb-4">Spending Breakdown</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#E91E63" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Transactions */}
            <div>
              <h3 className="font-bold text-gray-800 mb-3">Recent Transactions</h3>
              <div className="space-y-2">
                {[
                  { name: "Pizza Hut", amount: "-$12.50", status: "Approved", color: "#00A86B" },
                  { name: "Movie Tickets", amount: "-$15.00", status: "Approved", color: "#00A86B" },
                  { name: "Gaming Store", amount: "-$45.00", status: "Blocked", color: "#FF6B35" },
                ].map((tx, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800">{tx.name}</p>
                      <p className="text-xs text-gray-500">{tx.status}</p>
                    </div>
                    <p className="font-bold" style={{ color: tx.color }}>
                      {tx.amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-blue-50 rounded-2xl p-4 border-l-4" style={{ borderColor: "#0052CC" }}>
              <h3 className="font-bold text-gray-800 mb-2">AI Insights</h3>
              <p className="text-sm text-gray-700">
                {selectedChild.name}'s spending on entertainment is 20% higher than last week. Consider setting a limit.
              </p>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">{loading ? "Loading children..." : "No children added yet"}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => setCurrentPage("add-child")}
            className="w-full py-3 rounded-xl font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "#E91E63" }}
          >
            + Add Another Child
          </button>
          <button
            onClick={() => setCurrentPage("set-spending-limit")}
            disabled={!selectedChild}
            className="w-full py-3 rounded-xl font-semibold text-white transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#00A86B" }}
          >
            Set Spending Limit
          </button>
          <button className="w-full py-3 rounded-xl font-semibold text-white" style={{ backgroundColor: "#A8D8EA" }}>
            View Full Report
          </button>
          <button onClick={onLogout} className="w-full py-3 rounded-xl font-semibold text-gray-700 bg-gray-200">
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
