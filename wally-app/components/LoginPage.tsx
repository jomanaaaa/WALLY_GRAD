"use client"

import { useState } from "react"
import { loginChild, loginParent } from "@/lib/api"

interface LoginPageProps {
  onLogin: (userType: "parent" | "child", userId: number) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [userType, setUserType] = useState<"parent" | "child" | null>(null)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleUserTypeSelect = (type: "parent" | "child") => {
    setUserType(type)
    setError("")
  }

  const handleLogin = async () => {
    if (!userType) return

    setLoading(true)
    setError("")

    if (userType === "parent") {
      // Parent login via API
      try {
        const parentData = await loginParent(username, password)
        if (parentData) {
          onLogin("parent", parentData.parent_id)
        } else {
          setError("Invalid email or password")
        }
      } catch (err) {
        console.error("Login error:", err)
        setError("Login failed. Please try again.")
      }
    } else {
      // Child login via API
      try {
        const childData = await loginChild(username, password)
        if (childData) {
          onLogin("child", childData.child_id)
        } else {
          setError("Invalid username or password")
        }
      } catch (err) {
        console.error("Login error:", err)
        setError("Login failed. Please try again.")
      }
    }

    setLoading(false)
  }

  const handleBack = () => {
    setUserType(null)
    setUsername("")
    setPassword("")
    setError("")
  }

  if (!userType) {
    // User type selection screen
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
          <h1 className="text-4xl font-bold text-center mb-2" style={{ color: "#E91E63" }}>
            Wally
          </h1>
          <p className="text-center text-gray-600 mb-8">Smart Financial Management</p>

          <div className="space-y-4">
            <button
              onClick={() => handleUserTypeSelect("parent")}
              className="w-full py-4 rounded-xl font-semibold text-white transition-transform hover:scale-105"
              style={{ backgroundColor: "#E91E63" }}
            >
              Parent Login
            </button>
            <button
              onClick={() => handleUserTypeSelect("child")}
              className="w-full py-4 rounded-xl font-semibold text-white transition-transform hover:scale-105"
              style={{ backgroundColor: "#0052CC" }}
            >
              Child Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Login form
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <button
          onClick={handleBack}
          className="mb-4 text-gray-600 hover:text-gray-800 transition"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-center mb-2" style={{ color: "#E91E63" }}>
          {userType === "parent" ? "Parent" : "Child"} Login
        </h1>
        <p className="text-center text-gray-600 mb-8">Enter your credentials</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {userType === "parent" ? "Email" : "Username"}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder={userType === "parent" ? "Enter email" : "Enter username"}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder="Enter password"
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading || !username || !password}
            className="w-full py-4 rounded-xl font-semibold text-white transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: userType === "parent" ? "#E91E63" : "#0052CC" }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </div>
    </div>
  )
}
