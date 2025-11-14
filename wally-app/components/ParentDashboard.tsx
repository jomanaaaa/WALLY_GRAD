"use client"

import { useEffect, useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import AddChildPage from "./add-child-page"
import SetSpendingLimitPage from "./set-spending-limit-page"
import { fetchChildrenForParent, getHobbies } from "@/lib/api"

interface Child {
  child_id: number       // matches backend
  firstname: string
  age: number
  gender: string
  username: string
  password_hash: string
  balance: string        // backend sends string
  spending_limit: string // backend sends string
  hobbies: number[]
  parent?: any           // optional if you want parent info
}

interface Hobby {
  id: number
  hobbyname: string
}

type PageView = "dashboard" | "add-child" | "set-spending-limit"

const sampleData = [
  { name: "Food", value: 45 },
  { name: "Entertainment", value: 30 },
  { name: "Transport", value: 25 },
]

export default function ParentDashboard({ onLogout, parentId }: { onLogout: () => void; parentId: number }) {
  const [children, setChildren] = useState<Child[]>([])
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState<PageView>("dashboard")
  const [loading, setLoading] = useState(true)
  const [hobbies, setHobbies] = useState<Hobby[]>([])

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        console.log("[Dashboard] Fetching children for parentId:", parentId)
        const fetchedChildren = await fetchChildrenForParent(parentId)
        setChildren(fetchedChildren)

        if (fetchedChildren.length > 0 && fetchedChildren[0].child_id != null) {
          setSelectedChildId(fetchedChildren[0].child_id)
        }

        // Fetch hobbies
        const fetchedHobbies = await getHobbies()
        setHobbies(fetchedHobbies)

      } catch (err) {
        console.error("[Dashboard] Error loading data:", err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [parentId])

  const selectedChild = children.find((c) => c.child_id === selectedChildId)
  const currentLimit = selectedChild?.spending_limit

  const handleAddChild = (child: Child) => {
    setChildren((prev) => [...prev, child])
    setSelectedChildId(child.child_id)
    setCurrentPage("dashboard")
  }

  const handleSetSpendingLimit = async (limit: { amount: number; frequency: "daily" | "weekly" }) => {
    if (!selectedChildId) return

    try {
      const { updateChildSpendingLimit } = await import("@/lib/api")
      const result = await updateChildSpendingLimit(selectedChildId, limit.amount)
      if (result) {
        setChildren((prev) =>
          prev.map((child) =>
            child.child_id === selectedChildId
              ? { ...child, spending_limit: limit.amount.toString() }
              : child
          )
        )
      }
    } catch (err) {
      console.error("[Dashboard] Limit update error:", err)
    }
  }

  // ------------------- PAGE ROUTING -------------------
  if (currentPage === "add-child") {
    return (
      <AddChildPage
        onChildAdded={handleAddChild}
        onBack={() => setCurrentPage("dashboard")}
        parentId={parentId}
      />
    )
  }

  if (currentPage === "set-spending-limit") {
    if (!selectedChild) {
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
        childName={selectedChild!.firstname}
        childId={selectedChild!.child_id}
        onLimitSet={handleSetSpendingLimit}
        onBack={() => setCurrentPage("dashboard")}
      />
    )
  }

  // ------------------- DASHBOARD -------------------
  return (
    <div className="bg-white">
      <div className="p-6 text-white" style={{ backgroundColor: "#E91E63" }}>
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p className="text-sm opacity-90">Monitor your child's finances</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Children Tabs */}
        {children.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {children.map((child) => (
              <button
                key={child.child_id}
                onClick={() => setSelectedChildId(child.child_id)}
                className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition ${
                  selectedChildId === child.child_id
                    ? "text-white"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
                style={selectedChildId === child.child_id ? { backgroundColor: "#E91E63" } : {}}
              >
                {child.firstname}
              </button>
            ))}
          </div>
        )}

        {selectedChild ? (
          <>
            {/* Balance Card */}
            <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-6 text-white">
              <p className="text-sm opacity-90">{selectedChild.firstname}'s Balance</p>
              <h2 className="text-4xl font-bold">${Number(selectedChild.balance)}</h2>
              <p className="text-xs opacity-75 mt-2">Updated today</p>
            </div>

            {/* Spending Limit */}
            {currentLimit !== undefined && (
              <div className="bg-purple-50 rounded-2xl p-4 border-l-4" style={{ borderColor: "#E91E63" }}>
                <h3 className="font-bold text-gray-800 mb-2">Current Spending Limit</h3>
                <p className="text-2xl font-bold text-gray-800">${Number(currentLimit)}</p>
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
                  <p className="text-xs text-gray-600">Balance</p>
                  <p className="font-semibold text-gray-800">${Number(selectedChild.balance)}</p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs text-gray-600">Hobbies</p>
                  <p className="font-semibold text-gray-800">
                    {selectedChild.hobbies.length > 0
                      ? selectedChild.hobbies
                          .map((hobbyId) => hobbies.find((h) => h.id === hobbyId)?.hobbyname || hobbyId.toString())
                          .join(", ")
                      : "No hobbies selected"}
                  </p>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <h3 className="font-bold text-gray-800 mb-4">Spending Breakdown</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={sampleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#E91E63" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">{loading ? "Loading children..." : "No children added yet"}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => setCurrentPage("add-child")}
            className="w-full py-3 rounded-xl font-semibold text-white hover:opacity-90"
            style={{ backgroundColor: "#E91E63" }}
          >
            + Add Another Child
          </button>

          <button
            onClick={() => setCurrentPage("set-spending-limit")}
            disabled={!selectedChild}
            className="w-full py-3 rounded-xl font-semibold text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#00A86B" }}
          >
            Set Spending Limit
          </button>

          <button
            className="w-full py-3 rounded-xl font-semibold text-white"
            style={{ backgroundColor: "#A8D8EA" }}
          >
            View Full Report
          </button>

          <button
            onClick={onLogout}
            className="w-full py-3 rounded-xl font-semibold text-gray-700 bg-gray-200"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
