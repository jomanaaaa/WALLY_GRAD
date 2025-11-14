const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export interface ApiGoal {
  name: string
  targetAmount: number
  currentAmount: number
  timeRange: string
}

export interface Child {
  child_id: number
  firstname: string
  age: number
  gender: string
  username: string
  password_hash: string
  balance: string
  spending_limit: string
  hobbies: number[]
}

// Login child function
export const loginChild = async (username: string, password: string): Promise<Child | null> => {
  try {
    const url = `${API_BASE_URL}/login/`
    console.log("[API] Logging in child:", username ,password)

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, user_type: "child" }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Login failed:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Child logged in successfully:", data)

    return {
      child_id: data.child_id || data.id,
      firstname: data.firstname,
      age: data.age,
      gender: data.gender || "",
      username: data.username || "",
      password_hash: data.password_hash || "",
      balance: String(data.balance || "0"),
      spending_limit: String(data.spending_limit || "0"),
      hobbies: data.hobbies || [],
    }
  } catch (error) {
    console.error("[API] Error logging in child:", error)
    return null
  }
}

// Login parent function
export const loginParent = async (email: string, password: string): Promise<{ parent_id: number } | null> => {
  try {
    const url = `${API_BASE_URL}/login/`
    console.log("[API] Logging in parent:", email)

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: email, password, user_type: "parent" }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Login failed:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Parent logged in successfully:", data)

    return { parent_id: data.user_id }
  } catch (error) {
    console.error("[API] Error logging in parent:", error)
    return null
  }
}

// Fetch all children for a specific parent
export const fetchChildrenForParent = async (parentId: number): Promise<Child[]> => {
  if (!parentId || parentId <= 0 || isNaN(parentId)) {
    console.error("[API] Invalid parentId:", parentId)
    return []
  }

  try {
    const url = `${API_BASE_URL}/children/?parent_id=${parentId}`
    console.log("[API] Fetching children for parentId:", parentId, "URL:", url)

    const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } })
    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to fetch children:", res.status, errorText)
      return []
    }

    const data = await res.json()
    console.log("[API] Children fetched successfully:", data)

    const childrenArray = Array.isArray(data) ? data : data.results || []
    return childrenArray.map((child: any) => ({
      child_id: child.child_id || child.id,
      firstname: child.firstname,
      age: child.age,
      gender: child.gender || "",
      username: child.username || "",
      password_hash: child.password_hash || "",
      balance: String(child.balance || "0"),
      spending_limit: String(child.spending_limit || "0"),
      hobbies: child.hobbies || [],
    }))
  } catch (error) {
    console.error("[API] Error fetching children:", error)
    return []
  }
}

// Update a child's spending limit
export const updateChildSpendingLimit = async (childId: number, spendingLimit: number): Promise<Child | null> => {
  if (!childId || childId <= 0 || isNaN(childId)) {
    console.error("[API] Invalid childId:", childId)
    return null
  }

  try {
    const url = `${API_BASE_URL}/children/${childId}/`
    console.log("[API] Updating child spending limit:", { childId, spendingLimit })

    const res = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ spending_limit: spendingLimit }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to update spending limit:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Spending limit updated successfully:", data)

    return {
      child_id: data.child_id,
      firstname: data.firstname,
      age: data.age,
      gender: data.gender || "",
      username: data.username || "",
      password_hash: data.password_hash || "",
      balance: String(data.balance || "0"),
      spending_limit: String(data.spending_limit || "0"),
      hobbies: data.hobbies || [],
    }
  } catch (error) {
    console.error("[API] Error updating spending limit:", error)
    return null
  }
}

// Create a new child
export const createChild = async (childData: any) => {
  try {
    const url = `${API_BASE_URL}/children/`
    console.log("[API] Creating child:", childData, "URL:", url)

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(childData),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to create child:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Child created successfully:", data)
    return data
  } catch (error) {
    console.error("[API] Error creating child:", error)
    return null
  }
}

// Optional: fetch hobbies if your frontend needs it
export const getHobbies = async (): Promise<{ id: number; hobbyname: string }[]> => {
  try {
    const url = `${API_BASE_URL}/hobbies/`
    console.log("[API] Fetching hobbies from:", url)

    const res = await fetch(url)
    if (!res.ok) throw new Error(`Failed to fetch hobbies: ${res.status}`)

    const data = await res.json()
    console.log("[API] Hobbies fetched:", data)
    return data
  } catch (err) {
    console.error("[API] Error fetching hobbies:", err)
    return []
  }
}

// Fetch goals for a specific child
export const fetchGoalsForChild = async (childId: number): Promise<any[]> => {
  try {
    const url = `${API_BASE_URL}/goals/?child_id=${childId}`
    console.log("[API] Fetching goals for child:", childId, "URL:", url)

    const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } })
    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to fetch goals:", res.status, errorText)
      return []
    }

    const data = await res.json()
    console.log("[API] Goals fetched successfully:", data)

    const goalsArray = Array.isArray(data) ? data : data.results || []
    return goalsArray.map((goal: any) => ({
      name: goal.goal_name,
      targetAmount: goal.target_amount,
      currentAmount: goal.saved_amount,
      timeRange: goal.time_range,
      goalId: goal.goal_id,
    }))
  } catch (error) {
    console.error("[API] Error fetching goals:", error)
    return []
  }
}

// Delete a goal
export const deleteGoal = async (goalId: number): Promise<boolean> => {
  try {
    const url = `${API_BASE_URL}/goals/${goalId}/`
    console.log("[API] Deleting goal:", goalId, "URL:", url)

    const res = await fetch(url, { method: "DELETE", headers: { "Content-Type": "application/json" } })
    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to delete goal:", res.status, errorText)
      return false
    }

    console.log("[API] Goal deleted successfully")
    return true
  } catch (error) {
    console.error("[API] Error deleting goal:", error)
    return false
  }
}

// Create a new goal
export const createGoal = async (goalData: ApiGoal, childId: number): Promise<any> => {
  try {
    const url = `${API_BASE_URL}/goals/`
    console.log("[API] Creating goal:", goalData, "for child:", childId, "URL:", url)

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        child: childId,
        goal_name: goalData.name,
        target_amount: goalData.targetAmount,
        saved_amount: goalData.currentAmount,
        time_range: goalData.timeRange,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to create goal:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Goal created successfully:", data)
    return data
  } catch (error) {
    console.error("[API] Error creating goal:", error)
    return null
  }
}

// Update an existing goal
export const updateGoal = async (goalId: number, goalData: ApiGoal, childId: number): Promise<any> => {
  try {
    const url = `${API_BASE_URL}/goals/${goalId}/`
    console.log("[API] Updating goal:", goalId, "with data:", goalData, "for child:", childId, "URL:", url)

    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        child: childId,
        goal_name: goalData.name,
        target_amount: goalData.targetAmount,
        saved_amount: goalData.currentAmount,
        time_range: goalData.timeRange,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to update goal:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Goal updated successfully:", data)
    return data
  } catch (error) {
    console.error("[API] Error updating goal:", error)
    return null
  }
}

// Fetch a specific child by ID
export const fetchChildById = async (childId: number): Promise<Child | null> => {
  if (!childId || childId <= 0 || isNaN(childId)) {
    console.error("[API] Invalid childId:", childId)
    return null
  }

  try {
    const url = `${API_BASE_URL}/children/${childId}/`
    console.log("[API] Fetching child by ID:", childId, "URL:", url)

    const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } })
    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to fetch child:", res.status, errorText)
      return null
    }

    const data = await res.json()
    console.log("[API] Child fetched successfully:", data)

    return {
      child_id: data.child_id || data.id,
      firstname: data.firstname,
      age: data.age,
      gender: data.gender || "",
      username: data.username || "",
      password_hash: data.password_hash || "",
      balance: String(data.balance || "0"),
      spending_limit: String(data.spending_limit || "0"),
      hobbies: data.hobbies || [],
    }
  } catch (error) {
    console.error("[API] Error fetching child:", error)
    return null
  }
}

// Fetch recent transactions for a specific child
export const fetchTransactionsForChild = async (childId: number): Promise<any[]> => {
  if (!childId || childId <= 0 || isNaN(childId)) {
    console.error("[API] Invalid childId:", childId)
    return []
  }

  try {
    const url = `${API_BASE_URL}/transactions/?child_id=${childId}&limit=5`
    console.log("[API] Fetching transactions for child:", childId, "URL:", url)

    const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } })
    if (!res.ok) {
      const errorText = await res.text()
      console.error("[API] Failed to fetch transactions:", res.status, errorText)
      return []
    }

    const data = await res.json()
    console.log("[API] Transactions fetched successfully:", data)

    const transactionsArray = Array.isArray(data) ? data : data.results || []
    return transactionsArray.map((transaction: any) => ({
      transaction_id: transaction.transaction_id || transaction.id,
      amount: transaction.amount,
      description: transaction.description || "Purchase",
      date: transaction.date,
      category: transaction.category || "General",
    }))
  } catch (error) {
    console.error("[API] Error fetching transactions:", error)
    return []
  }
}
