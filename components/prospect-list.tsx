"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronDown, ExternalLink, Mail } from "lucide-react"

export default function ProspectList({ prospects, onProspectSelect }) {
  const [expandedId, setExpandedId] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("score")

  const filteredProspects = prospects
    .filter((p) => p.domain.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "score") return b.score - a.score
      if (sortBy === "authority") return b.authority - a.authority
      return b.relevance - a.relevance
    })

  const getScoreColor = (score) => {
    if (score >= 85) return "bg-green-500/20 text-green-700 dark:text-green-400"
    if (score >= 70) return "bg-blue-500/20 text-blue-700 dark:text-blue-400"
    return "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400"
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "contacted":
        return "bg-purple-500/20 text-purple-700 dark:text-purple-400"
      case "responded":
        return "bg-green-500/20 text-green-700 dark:text-green-400"
      case "rejected":
        return "bg-red-500/20 text-red-700 dark:text-red-400"
      default:
        return "bg-gray-500/20 text-gray-700 dark:text-gray-400"
    }
  }

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Discovered Prospects ({filteredProspects.length})</h3>

        <div className="flex gap-3 mb-4">
          <Input
            placeholder="Search domains..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-md border border-border bg-background text-foreground"
          >
            <option value="score">Sort by Score</option>
            <option value="authority">Sort by Authority</option>
            <option value="relevance">Sort by Relevance</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        {filteredProspects.map((prospect) => (
          <div key={prospect.id} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedId(expandedId === prospect.id ? null : prospect.id)}
              className="w-full p-4 hover:bg-muted/50 transition flex items-center justify-between"
            >
              <div className="flex items-center gap-4 flex-1 text-left">
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${expandedId === prospect.id ? "rotate-180" : ""}`}
                />
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{prospect.domain}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Authority: {prospect.authority} | Relevance: {(prospect.relevance * 100).toFixed(0)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge className={getScoreColor(prospect.score)}>{prospect.score}</Badge>
                <Badge className={getStatusColor(prospect.status)} variant="outline">
                  {prospect.status}
                </Badge>
              </div>
            </button>

            {expandedId === prospect.id && (
              <div className="border-t border-border p-4 bg-muted/30 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Domain Authority</p>
                    <p className="text-lg font-semibold text-foreground">{prospect.authority}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Relevance Score</p>
                    <p className="text-lg font-semibold text-foreground">{(prospect.relevance * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Overall Score</p>
                    <p className="text-lg font-semibold text-foreground">{prospect.score}/100</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Contact Email</p>
                    <p className="text-sm font-mono text-foreground">{prospect.contactEmail}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => window.open(`https://${prospect.domain}`, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit Site
                  </Button>
                  <Button size="sm" className="flex-1" onClick={() => onProspectSelect?.(prospect)}>
                    <Mail className="w-4 h-4 mr-2" />
                    Draft Email
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
