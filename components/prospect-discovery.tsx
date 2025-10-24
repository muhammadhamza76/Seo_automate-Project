"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Loader2 } from "lucide-react"

export default function ProspectDiscovery({ campaign, onProspectsDiscovered }) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(0)

  const handleStartDiscovery = async () => {
    setIsLoading(true)
    setError(null)
    setProgress(0)

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + Math.random() * 30, 90))
      }, 500)

      const response = await fetch("/api/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          niche: campaign.niche,
          targetAuthority: campaign.targetAuthority,
          targetRelevance: campaign.targetRelevance,
        }),
      })

      clearInterval(progressInterval)
      setProgress(100)

      if (!response.ok) throw new Error("Discovery failed")

      const prospects = await response.json()
      onProspectsDiscovered(prospects)
    } catch (err) {
      setError(err.message)
      setProgress(0)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Prospect Discovery</h2>

      <div className="space-y-4">
        <p className="text-muted-foreground">
          Discovering high-quality prospects in <span className="font-semibold text-foreground">{campaign.niche}</span>
        </p>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {isLoading && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm text-muted-foreground">Discovering prospects...</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <Button onClick={handleStartDiscovery} disabled={isLoading} className="w-full" size="lg">
          {isLoading ? "Discovering..." : "Start Discovery"}
        </Button>
      </div>
    </Card>
  )
}
