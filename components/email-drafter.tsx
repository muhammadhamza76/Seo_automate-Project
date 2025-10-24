"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, RefreshCw } from "lucide-react"

export default function EmailDrafter({ prospects, campaign, onEmailGenerated }) {
  const [selectedProspect, setSelectedProspect] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedEmail, setGeneratedEmail] = useState(null)
  const [tone, setTone] = useState("professional")

  const handleGenerateEmail = async () => {
    if (!selectedProspect) return

    setIsGenerating(true)
    setGeneratedEmail(null)

    try {
      const prospect = prospects.find((p) => p.id === Number.parseInt(selectedProspect))

      const response = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prospect,
          campaign,
          tone,
        }),
      })

      if (!response.ok) throw new Error("Failed to generate email")

      const email = await response.json()
      setGeneratedEmail(email)
    } catch (error) {
      console.error("Email generation error:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveEmail = () => {
    if (!generatedEmail) return

    const prospect = prospects.find((p) => p.id === Number.parseInt(selectedProspect))
    onEmailGenerated({
      prospect: prospect.domain,
      subject: generatedEmail.subject,
      body: generatedEmail.body,
    })

    setGeneratedEmail(null)
    setSelectedProspect(null)
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Generate Personalized Emails</h3>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Select Prospect</label>
            <Select value={selectedProspect || ""} onValueChange={setSelectedProspect}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a prospect..." />
              </SelectTrigger>
              <SelectContent>
                {prospects.map((prospect) => (
                  <SelectItem key={prospect.id} value={prospect.id.toString()}>
                    {prospect.domain} (Score: {prospect.score})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Email Tone</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="formal">Formal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleGenerateEmail} disabled={!selectedProspect || isGenerating} className="w-full">
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Email"
            )}
          </Button>
        </div>
      </Card>

      {generatedEmail && (
        <Card className="p-6 border-primary/50 bg-primary/5">
          <h4 className="font-semibold mb-4">Generated Email Preview</h4>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Subject</label>
              <Textarea
                value={generatedEmail.subject}
                onChange={(e) => setGeneratedEmail({ ...generatedEmail, subject: e.target.value })}
                rows={2}
                className="font-mono text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Body</label>
              <Textarea
                value={generatedEmail.body}
                onChange={(e) => setGeneratedEmail({ ...generatedEmail, body: e.target.value })}
                rows={8}
                className="font-mono text-sm"
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleGenerateEmail}
                disabled={isGenerating}
                className="flex-1 bg-transparent"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
              <Button onClick={handleSaveEmail} className="flex-1">
                Save Email
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
