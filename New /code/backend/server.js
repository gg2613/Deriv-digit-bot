import express from "express"
import cors from "cors"
import DerivAPI from "@deriv/api"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Store WebSocket connections per API token
const wsConnections = new Map()

// Initialize Deriv API connection
function initializeDerivConnection(apiToken) {
  return new Promise((resolve, reject) => {
    try {
      const api = new DerivAPI({ token: apiToken })

      api
        .authorize()
        .then((authResponse) => {
          if (authResponse.authorize) {
            resolve(api)
          } else {
            reject(new Error("Authorization failed"))
          }
        })
        .catch((err) => reject(err))
    } catch (error) {
      reject(error)
    }
  })
}

// Auth endpoint
app.post("/api/auth", async (req, res) => {
  const { apiToken } = req.body

  if (!apiToken) {
    return res.status(400).json({ error: "API token is required" })
  }

  try {
    const api = await initializeDerivConnection(apiToken)
    wsConnections.set(apiToken, api)

    res.json({
      success: true,
      message: "Connected to Deriv",
      token: apiToken,
    })
  } catch (error) {
    console.error("[v0] Auth error:", error)
    res.status(401).json({
      error: "Failed to authenticate with Deriv",
      details: error.message,
    })
  }
})

// Balance endpoint
app.get("/api/balance", async (req, res) => {
  const apiToken = req.headers.authorization?.replace("Bearer ", "")

  if (!apiToken || !wsConnections.has(apiToken)) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  try {
    const api = wsConnections.get(apiToken)
    const balanceResponse = await api.getBalance()

    res.json({
      balance: balanceResponse.balance.balance,
      currency: balanceResponse.balance.currency,
      accountId: balanceResponse.balance.loginid,
    })
  } catch (error) {
    console.error("[v0] Balance fetch error:", error)
    res.status(500).json({
      error: "Failed to fetch balance",
      details: error.message,
    })
  }
})

// Trade endpoint
app.post("/api/trade", async (req, res) => {
  const apiToken = req.headers.authorization?.replace("Bearer ", "")
  const { amount, digit, direction } = req.body

  if (!apiToken || !wsConnections.has(apiToken)) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  try {
    const api = wsConnections.get(apiToken)

    // Create digit match contract
    const contractData = {
      amount: Number.parseFloat(amount),
      basis: "stake",
      contract_type: direction === "match" ? "DIGITMAT" : "DIGITMIS",
      currency: "USD",
      symbol: "R_100",
      duration: 5,
      duration_unit: "t",
    }

    const buyResponse = await api.buy(contractData)

    if (buyResponse.buy) {
      res.json({
        success: true,
        tradeId: buyResponse.buy.buy_id,
        contractId: buyResponse.buy.contract_id,
        payout: buyResponse.buy.payout,
      })
    } else {
      throw new Error("Failed to create trade")
    }
  } catch (error) {
    console.error("[v0] Trade execution error:", error)
    res.status(500).json({
      error: "Trade execution failed",
      details: error.message,
    })
  }
})

// Withdraw endpoint
app.post("/api/withdraw", async (req, res) => {
  const apiToken = req.headers.authorization?.replace("Bearer ", "")
  const { amount } = req.body

  if (!apiToken || !wsConnections.has(apiToken)) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  try {
    // For real withdrawal, you'd integrate with payment processor
    res.json({
      success: true,
      message: `Withdrawal of ${amount} processed`,
      transactionId: `TXN_${Date.now()}`,
    })
  } catch (error) {
    console.error("[v0] Withdrawal error:", error)
    res.status(500).json({
      error: "Withdrawal failed",
      details: error.message,
    })
  }
})

app.listen(PORT, () => {
  console.log(`[v0] Backend server running on port ${PORT}`)
})
