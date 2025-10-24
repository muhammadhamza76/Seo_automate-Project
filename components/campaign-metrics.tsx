"use client"

import { Card } from "@/components/ui/card"

export default function CampaignMetrics({ prospects }) {
  const avgScore =
    prospects.length > 0 ? (prospects.reduce((sum, p) => sum + p.score, 0) / prospects.length).toFixed(1) : 0

  const avgAuthority =
    prospects.length > 0 ? (prospects.reduce((sum, p) => sum + p.authority, 0) / prospects.length).toFixed(1) : 0

  const highQuality = prospects.filter((p) => p.score >= 85).length

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="p-6">
        <p className="text-sm text-muted-foreground mb-2">Total Prospects</p>
        <p className="text-3xl font-bold text-foreground">{prospects.length}</p>
      </Card>

      <Card className="p-6">
        <p className="text-sm text-muted-foreground mb-2">Avg. Score</p>
        <p className="text-3xl font-bold text-foreground">{avgScore}</p>
      </Card>

      <Card className="p-6">
        <p className="text-sm text-muted-foreground mb-2">Avg. Authority</p>
        <p className="text-3xl font-bold text-foreground">{avgAuthority}</p>
      </Card>

      <Card className="p-6">
        <p className="text-sm text-muted-foreground mb-2">High Quality</p>
        <p className="text-3xl font-bold text-foreground">{highQuality}</p>
      </Card>
    </div>
  )
}
