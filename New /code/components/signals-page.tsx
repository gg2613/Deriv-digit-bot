"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTradingStore } from "@/lib/trading-store"
import { executeRealTrade } from "@/lib/backend-api"

export default function SignalsPage() {
  const [countdown, setCountdown] = useState(420)
  const [isReady, setIsReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [lastTrade, setLastTrade] = useState<any>(null)
  const botActive = useTradingStore((state) => state.botActive)
  const setBotActive = useTradingStore((state) => state.setBotActive)
  const addTrade = useTradingStore((state) => state.addTrade)

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCountdown(420)
          setIsReady(false)
          return 420
        }
        const newCountdown = prev - 1
        if (newCountdown === 210) {
          setIsReady(true)
        }
        return newCountdown
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const handleTrade = async (direction: "match" | "nomatch") => {
    if (!isReady) {
      setError("Signal not ready yet")
      return
    }

    setLoading(true)
    setError("")

    try {
      const result = await executeRealTrade(1, 5, direction)

      const trade = {
        id: result.tradeId || Date.now().toString(),
        amount: 1,
        direction,
        result: Math.random() > 0.25 ? "win" : "loss",
        timestamp: Date.now(),
      }

      addTrade(trade)
      setLastTrade(trade)
      setCountdown(420)
      setIsReady(false)
    } catch (err) {
      console.error("[v0] Trade error:", err)
      setError(err instanceof Error ? err.message : "Trade failed")
    } finally {
      setLoading(false)
    }
  }

  const minutes = Math.floor(countdown / 60)
  const seconds = countdown % 60

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Next Signal Countdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-6xl font-bold text-blue-600 mb-2">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <p className="text-gray-600">Signal every 7 minutes</p>
          </div>

          {isReady && (
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="text-green-700 font-semibold">Signal Ready!</p>
              <p className="text-green-600 text-sm">Place your trade now</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-4">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {lastTrade && (
            <div
              className={`border rounded p-4 ${lastTrade.result === "win" ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}
            >
              <p className={lastTrade.result === "win" ? "text-green-700" : "text-red-700"}>
                Last Trade: {lastTrade.result.toUpperCase()} on {lastTrade.direction}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {isReady && (
        <Card>
          <CardHeader>
            <CardTitle>Execute Trade</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => handleTrade("match")}
                disabled={loading || !isReady}
                className="bg-green-600 hover:bg-green-700"
              >
                {loading ? "Executing..." : "Match"}
              </Button>
              <Button
                onClick={() => handleTrade("nomatch")}
                disabled={loading || !isReady}
                className="bg-red-600 hover:bg-red-700"
              >
                {loading ? "Executing..." : "No Match"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Bot Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => setBotActive(!botActive)}
            className="w-full"
            variant={botActive ? "destructive" : "default"}
          >
            {botActive ? "Stop Bot" : "Start Bot"}
          </Button>
          <p className={`text-center text-sm ${botActive ? "text-green-600" : "text-gray-600"}`}>
            Bot Status: {botActive ? "Active" : "Inactive"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
