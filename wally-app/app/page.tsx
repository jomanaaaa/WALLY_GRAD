"use client"

import { useState } from "react"
import ParentDashboard from "@/components/ParentDashboard"
import ChildDashboard from "@/components/ChildDashboard"

type UserType = "parent" | "child" | null

export default function Home() {
  const [userType, setUserType] = useState<UserType>(null)

  const handleLogout = () => {
    setUserType(null)
  }

  if (userType === "parent") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ aspectRatio: "9/16" }}>
          <div className="h-full overflow-y-auto">
            <ParentDashboard onLogout={handleLogout} parentId={1} />
          </div>
        </div>
      </div>
    )
  }

  if (userType === "child") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ aspectRatio: "9/16" }}>
          <div className="h-full overflow-y-auto">
            <ChildDashboard onLogout={handleLogout} childId={1} />
          </div>
        </div>
      </div>
    )
  }

  // Choice screen
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <h1 className="text-4xl font-bold text-center mb-2" style={{ color: "#E91E63" }}>
          Wally
        </h1>
        <p className="text-center text-gray-600 mb-8">Smart Financial Management</p>

        <div className="space-y-4">
          <button
            onClick={() => setUserType("parent")}
            className="w-full py-4 rounded-xl font-semibold text-white transition-transform hover:scale-105"
            style={{ backgroundColor: "#E91E63" }}
          >
            Parent Dashboard
          </button>
          <button
            onClick={() => setUserType("child")}
            className="w-full py-4 rounded-xl font-semibold text-white transition-transform hover:scale-105"
            style={{ backgroundColor: "#0052CC" }}
          >
            Child Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
