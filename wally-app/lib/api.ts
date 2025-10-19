const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export const testBackendConnection = async (): Promise<boolean> => {
  try {
    console.log("[v0] Testing backend connection to:", API_BASE_URL)
    const response = await fetch(`${API_BASE_URL}/children/`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
    console.log("[v0] Backend connection test - Status:", response.status)
    return response.ok
  } catch (error) {
    console.error("[v0] Backend connection failed:", error)
    return false
  }
}

export interface Goal {
  goal_id?: number
  id?: number
  child: number
  goal_name: string
  target_amount: number
  saved_amount: number
  start_date: string
  end_date: string
  status: "active" | "completed"
}

export interface ApiGoal {
  name: string
  targetAmount: number
  currentAmount: number
  timeRange: string
}

export interface Child {
  child_id?: number
  id?: number
  parent: number
  name: string
  age: number
  gender?: string
  username?: string
  password_hash?: string
  balance?: number
  spending_limit?: number
  interests?: string
  created_at?: string
  parent_id:1
}

export interface ApiChild {
  name: string
  age: number
  activities: string
  pocketMoney: number
  gender: string
  username: string
  password: string
}

// Calculate end_date from timeRange
const calculateEndDate = (timeRange: string): string => {
  const today = new Date()
  const timeRangeMap: { [key: string]: number } = {
    "1-month": 30,
    "3-months": 90,
    "6-months": 180,
    "1-year": 365,
  }
  const days = timeRangeMap[timeRange] || 30
  const endDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000)
  return endDate.toISOString().split("T")[0]
}

// Calculate timeRange from start_date and end_date
const calculateTimeRange = (startDate: string, endDate: string): string => {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays <= 30) return "1-month"
  if (diffDays <= 90) return "3-months"
  if (diffDays <= 180) return "6-months"
  return "1-year"
}

// Convert Django Goal to frontend Goal format
const convertDjangoToFrontend = (
  djangoGoal: Goal & { goal_id?: number; id?: number },
): ApiGoal & { goalId?: number } => {
  const goalId = djangoGoal.goal_id || djangoGoal.id
  console.log("[v0] Converting Django goal:", { djangoGoal, goalId })

  return {
    name: djangoGoal.goal_name,
    targetAmount: Number(djangoGoal.target_amount),
    currentAmount: Number(djangoGoal.saved_amount),
    timeRange: calculateTimeRange(djangoGoal.start_date, djangoGoal.end_date),
    goalId: goalId,
  }
}

// Convert frontend Goal to Django Goal format
const convertFrontendToDjango = (frontendGoal: ApiGoal, childId: number): Goal => {
  const today = new Date().toISOString().split("T")[0]
  return {
    child: childId,
    goal_name: frontendGoal.name,
    target_amount: frontendGoal.targetAmount,
    saved_amount: frontendGoal.currentAmount,
    start_date: today,
    end_date: calculateEndDate(frontendGoal.timeRange),
    status: "active",
  }
}

// Fetch all goals for a child
export const fetchGoalsForChild = async (childId: number): Promise<(ApiGoal & { goalId?: number })[]> => {
  try {
    console.log("[v0] Fetching goals for child:", childId, "from:", `${API_BASE_URL}/saving-goals/?child_id=${childId}`)
    const response = await fetch(`${API_BASE_URL}/saving-goals/?child_id=${childId}`)

    if (!response.ok) {
      console.error("[v0] Failed to fetch goals. Status:", response.status)
      throw new Error(`Failed to fetch goals: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] API Response:", data)

    const goals = Array.isArray(data) ? data : data.results || []
    return goals.map(convertDjangoToFrontend)
  } catch (error) {
    console.error("[v0] Error fetching goals:", error)
    return []
  }
}

// Create a new goal
export const createGoal = async (goal: ApiGoal, childId: number): Promise<(ApiGoal & { goalId?: number }) | null> => {
  try {
    const djangoGoal = convertFrontendToDjango(goal, childId)
    console.log("[v0] Creating goal:", djangoGoal)

    const response = await fetch(`${API_BASE_URL}/saving-goals/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(djangoGoal),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("[v0] Failed to create goal. Status:", response.status, "Error:", errorData)
      throw new Error(`Failed to create goal: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] Goal created successfully:", data)
    return convertDjangoToFrontend(data)
  } catch (error) {
    console.error("[v0] Error creating goal:", error)
    return null
  }
}

// Update a goal
export const updateGoal = async (
  goalId: number,
  goal: ApiGoal,
  childId: number,
): Promise<(ApiGoal & { goalId?: number }) | null> => {
  try {
    const djangoGoal = convertFrontendToDjango(goal, childId)
    console.log("[v0] Updating goal:", goalId, djangoGoal)

    const response = await fetch(`${API_BASE_URL}/saving-goals/${goalId}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(djangoGoal),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("[v0] Failed to update goal. Status:", response.status, "Error:", errorData)
      throw new Error(`Failed to update goal: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] Goal updated successfully:", data)
    return convertDjangoToFrontend(data)
  } catch (error) {
    console.error("[v0] Error updating goal:", error)
    return null
  }
}

// Delete a goal
export const deleteGoal = async (goalId: number): Promise<boolean> => {
  try {
    console.log("[v0] Deleting goal:", goalId)
    const response = await fetch(`${API_BASE_URL}/saving-goals/${goalId}/`, {
      method: "DELETE",
    })

    if (!response.ok) {
      console.error("[v0] Failed to delete goal. Status:", response.status)
      return false
    }

    console.log("[v0] Goal deleted successfully")
    return true
  } catch (error) {
    console.error("[v0] Error deleting goal:", error)
    return false
  }
}

// Fetch all children for a parent
export const fetchChildrenForParent = async (parentId: number): Promise<(ApiChild & { childId?: number })[]> => {
  try {
    if (!parentId || parentId <= 0 || isNaN(parentId)) {
      console.error("[v0] Invalid parentId:", parentId)
      return []
    }

    const url = `${API_BASE_URL}/children/?parent_id=${parentId}`
    console.log("[v0] Fetching children for parent:", parentId, "URL:", url)
    console.log("[v0] API_BASE_URL from env:", process.env.NEXT_PUBLIC_API_URL)

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    console.log("[v0] Response received - Status:", response.status, "StatusText:", response.statusText)

    if (!response.ok) {
      console.error("[v0] Failed to fetch children. Status:", response.status, "StatusText:", response.statusText)
      const errorText = await response.text()
      console.error("[v0] Error response body:", errorText)
      return []
    }

    const data = await response.json()
    console.log("[v0] Children fetched successfully:", data)

    const children = Array.isArray(data) ? data : data.results || []
    return children.map((child: Child) => ({
      childId: child.child_id || child.id,
      name: child.name,
      age: child.age,
      activities: child.interests || "",
      pocketMoney: parseFloat(String(child.balance || 0)) || 0,
      gender: child.gender || "",
      username: child.username || "",
      password: "",
    }))
  } catch (error) {
    console.error("[v0] Network error fetching children:", error)
    console.error("[v0] Error type:", error instanceof TypeError ? "Network/CORS error" : "Other error")
    console.error("[v0] API_BASE_URL:", API_BASE_URL)
    console.error("[v0] NEXT_PUBLIC_API_URL env var:", process.env.NEXT_PUBLIC_API_URL)
    return []
  }
}

// Create a new child
export const createChild = async (
  child: ApiChild,
  parent_id: number,
): Promise<(ApiChild & { childId: number }) | null> => {
  try {
    const djangoChild: Child = {
      parent_id: 1,
      name: child.name,
      age: child.age,
      interests: child.activities,
      balance: child.pocketMoney,
      gender: child.gender,
      username: child.username,
      password_hash: child.password,
      parent: 0
    }

    const url = `${API_BASE_URL}/children/`
    console.log("[v0] Creating child at URL:", url, "with data:", djangoChild)

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(djangoChild),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("[v0] Failed to create child. Status:", response.status, "Error:", errorData)
      throw new Error(`Failed to create child: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] Child created successfully:", data)

    const childId = data.child_id || data.id
    if (!childId) {
      console.error("[v0] No child_id or id in response:", data)
      throw new Error("No child ID returned from server")
    }

    return {
      childId: childId,
      name: data.name,
      age: data.age,
      activities: data.interests || "",
      pocketMoney: parseFloat(String(data.balance || 0)) || 0,
      gender: data.gender || "",
      username: data.username || "",
      password: "",
    }
  } catch (error) {
    console.error("[v0] Error creating child:", error)
    console.error("[v0] API_BASE_URL:", API_BASE_URL)
    return null
  }
}

export const updateChildSpendingLimit = async (
  childId: number,
  spendingLimit: number,
): Promise<(ApiChild & { childId: number }) | null> => {
  try {
    if (!childId || childId <= 0 || isNaN(childId)) {
      console.error("[v0] Invalid childId:", childId)
      return null
    }

    const url = `${API_BASE_URL}/children/${childId}/`
    console.log("[v0] Updating child spending limit:", { childId, spendingLimit })

    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ spending_limit: spendingLimit }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("[v0] Failed to update spending limit. Status:", response.status, "Error:", errorData)
      throw new Error(`Failed to update spending limit: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] Spending limit updated successfully:", data)

    return {
      childId: data.child_id || data.id,
      name: data.name,
      age: data.age,
      activities: data.interests || "",
      pocketMoney: parseFloat(String(data.balance || 0)) || 0,
      gender: data.gender || "",
      username: data.username || "",
      password: "",
    }
  } catch (error) {
    console.error("[v0] Error updating spending limit:", error)
    return null
  }
}
