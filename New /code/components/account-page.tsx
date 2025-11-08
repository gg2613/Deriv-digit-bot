"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AccountPage() {
  const router = useRouter()
  const [soundAlerts, setSoundAlerts] = useState(true)
  const [email, setEmail] = useState("")

  const handleLogout = () => {
    localStorage.removeItem("backendToken")
    router.push("/")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Sound Alerts</label>
            <Button variant={soundAlerts ? "default" : "outline"} onClick={() => setSoundAlerts(!soundAlerts)}>
              {soundAlerts ? "Enabled" : "Disabled"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded p-4">
            <p className="text-sm text-blue-700">
              Your bot is connected to your Deriv account via API token. All trades execute on your real account.
            </p>
          </div>
          <p className="text-xs text-gray-600">
            Backend URL: {process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Logout</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700">
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
