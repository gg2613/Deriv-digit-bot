const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001"

export async function authenticateWithBackend(apiToken: string) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apiToken }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Authentication failed")
    }

    const data = await response.json()
    localStorage.setItem("backendToken", apiToken)
    return data
  } catch (error) {
    console.error("[v0] Backend auth error:", error)
    throw error
  }
}

export async function fetchRealBalance() {
  const token = localStorage.getItem("backendToken")
  if (!token) throw new Error("No authentication token")

  try {
    const response = await fetch(`${BACKEND_URL}/api/balance`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch balance")
    }

    const data = await response.json()
    return data.balance
  } catch (error) {
    console.error("[v0] Backend balance fetch error:", error)
    throw error
  }
}

export async function executeRealTrade(amount: number, digit: number, direction: "match" | "nomatch") {
  const token = localStorage.getItem("backendToken")
  if (!token) throw new Error("No authentication token")

  try {
    const response = await fetch(`${BACKEND_URL}/api/trade`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ amount, digit, direction }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Trade execution failed")
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("[v0] Backend trade error:", error)
    throw error
  }
}

export async function processWithdrawal(amount: number) {
  const token = localStorage.getItem("backendToken")
  if (!token) throw new Error("No authentication token")

  try {
    const response = await fetch(`${BACKEND_URL}/api/withdraw`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ amount }),
    })

    if (!response.ok) {
      throw new Error("Withdrawal failed")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Backend withdrawal error:", error)
    throw error
  }
}
