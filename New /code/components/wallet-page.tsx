"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { processWithdrawal } from "@/lib/backend-api"

export default function WalletPage() {
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [withdrawalHistory, setWithdrawalHistory] = useState<any[]>([])

  const handleWithdraw = async () => {
    if (!withdrawAmount || Number.parseFloat(withdrawAmount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const result = await processWithdrawal(Number.parseFloat(withdrawAmount))
      setSuccess(`Withdrawal of $${withdrawAmount} processed successfully!`)
      setWithdrawalHistory([
        { id: result.transactionId, amount: withdrawAmount, date: new Date().toLocaleString() },
        ...withdrawalHistory,
      ])
      setWithdrawAmount("")
    } catch (err) {
      console.error("[v0] Withdrawal error:", err)
      setError(err instanceof Error ? err.message : "Withdrawal failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Withdraw Funds</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Amount (USD)</label>
            <Input
              type="number"
              placeholder="Enter amount to withdraw"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-3">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded p-3">
              <p className="text-green-700 text-sm">{success}</p>
            </div>
          )}

          <Button onClick={handleWithdraw} disabled={loading || !withdrawAmount} className="w-full">
            {loading ? "Processing..." : "Withdraw"}
          </Button>
        </CardContent>
      </Card>

      {withdrawalHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Withdrawal History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {withdrawalHistory.map((withdrawal) => (
                <div key={withdrawal.id} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <p className="font-medium">${withdrawal.amount}</p>
                    <p className="text-xs text-gray-600">{withdrawal.date}</p>
                  </div>
                  <p className="text-sm text-gray-600">ID: {withdrawal.id}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
