"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { X, Copy, Check } from "lucide-react"

export default function ProspectDetailModal({ prospect, campaign, onClose, onEmailGenerated }) {
  const [emailBody, setEmailBody] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerateEmail = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prospect, campaign }),
      })

      if (!response.ok) throw new Error("Failed to generate email")

      const email = await response.json()
      setEmailBody(email.body)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(emailBody)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSendEmail = () => {
    onEmailGenerated({
      prospect: prospect.domain,
      subject: `Partnership Opportunity for ${campaign.niche}`,
      body: emailBody,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-background">
          <h2 className="text-xl font-bold">{prospect.domain}</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Authority</p>
              <p className="text-2xl font-bold text-foreground">{prospect.authority}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Relevance</p>
              <p className="text-2xl font-bold text-foreground">{(prospect.relevance * 100).toFixed(0)}%</p>
            </div>
          </div>

          {!emailBody ? (
            <Button onClick={handleGenerateEmail} disabled={isLoading} className="w-full" size="lg">
              {isLoading ? "Generating..." : "Generate Personalized Email"}
            </Button>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Email Body</label>
                <Textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  rows={8}
                  className="font-mono text-sm"
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCopy} className="flex-1 bg-transparent">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Email
                    </>
                  )}
                </Button>
                <Button onClick={handleSendEmail} className="flex-1">
                  Save Email
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
