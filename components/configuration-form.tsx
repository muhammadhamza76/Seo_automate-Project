"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function ConfigurationForm({ onCampaignCreate }) {
  const [formData, setFormData] = useState({
    niche: "",
    website: "",
    linkableAsset: "",
    targetAuthority: 30,
    targetRelevance: 0.7,
    outreachMessage: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "targetAuthority" || name === "targetRelevance" ? Number.parseFloat(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.niche && formData.website) {
      onCampaignCreate(formData)
    }
  }

  return (
    <Card className="p-8 max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Create New Campaign</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="niche">Target Niche</Label>
          <Input
            id="niche"
            name="niche"
            placeholder="e.g., Digital Marketing, SaaS Tools"
            value={formData.niche}
            onChange={handleChange}
            required
          />
          <p className="text-xs text-muted-foreground">The industry or topic you want to target</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">Your Website</Label>
          <Input
            id="website"
            name="website"
            placeholder="https://yoursite.com"
            value={formData.website}
            onChange={handleChange}
            required
          />
          <p className="text-xs text-muted-foreground">Your domain for backlink placement</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="linkableAsset">Linkable Asset</Label>
          <Textarea
            id="linkableAsset"
            name="linkableAsset"
            placeholder="Describe your content, tool, or resource that others would want to link to..."
            value={formData.linkableAsset}
            onChange={handleChange}
            rows={4}
          />
          <p className="text-xs text-muted-foreground">What are you offering for backlinks?</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="targetAuthority">Min. Domain Authority</Label>
            <Input
              id="targetAuthority"
              name="targetAuthority"
              type="number"
              min="0"
              max="100"
              value={formData.targetAuthority}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="targetRelevance">Min. Relevance Score</Label>
            <Input
              id="targetRelevance"
              name="targetRelevance"
              type="number"
              min="0"
              max="1"
              step="0.1"
              value={formData.targetRelevance}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="outreachMessage">Outreach Template</Label>
          <Textarea
            id="outreachMessage"
            name="outreachMessage"
            placeholder="Enter your outreach message template with {name}, {site}, {asset} placeholders..."
            value={formData.outreachMessage}
            onChange={handleChange}
            rows={4}
          />
          <p className="text-xs text-muted-foreground">
            Use {"{name}"}, {"{site}"}, {"{asset}"} for personalization
          </p>
        </div>

        <Button type="submit" className="w-full" size="lg">
          Create Campaign
        </Button>
      </form>
    </Card>
  )
}
