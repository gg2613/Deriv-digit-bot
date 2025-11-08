"use client"

import { useEffect, useState } from "react"
import { fetchRealBalance } from "@/lib/backend-api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTradingStore } from "@/lib/trading-store"

export default function Dashboard() {
  const [realBalance, setRealBalance] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const totalProfit = useTradingStore((state) => state.totalProfit)

  useEffect(() => {
    const syncBalance = async () => {
      try {
        const balance = await fetchRealBalance()
        setRealBalance(balance)
        setError("")
      } catch (err) {
        console.error("[v0] Balance sync error:", err)
        setError("Failed to sync real balance")
      }
    }

    syncBalance()
    const interval = setInterval(syncBalance, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Real Account Balance</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-red-600">{error}</p>
          ) : realBalance !== null ? (
            <div className="space-y-2">
              <p className="text-4xl font-bold text-green-600">${realBalance.toFixed(2)}</p>
              <p className="text-sm text-gray-600">Connected to Real Deriv Account</p>
            </div>
          ) : (
            <p className="text-gray-500">Loading balance...</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Session Profit</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={`text-2xl font-bold ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
            ${totalProfit.toFixed(2)}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
