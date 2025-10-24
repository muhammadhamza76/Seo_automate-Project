"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ConfigurationForm from "@/components/configuration-form"
import ProspectDiscovery from "@/components/prospect-discovery"
import ProspectList from "@/components/prospect-list"
import ProspectDetailModal from "@/components/prospect-detail-modal"
import EmailDrafter from "@/components/email-drafter"
import EmailManagement from "@/components/email-management"
import CampaignMetrics from "@/components/campaign-metrics"

export default function Home() {
  const [activeTab, setActiveTab] = useState("config")
  const [campaign, setCampaign] = useState(null)
  const [prospects, setProspects] = useState([])
  const [emails, setEmails] = useState([])
  const [selectedProspect, setSelectedProspect] = useState(null)

  const handleCampaignCreate = (config) => {
    setCampaign(config)
    setActiveTab("discover")
  }

  const handleProspectsDiscovered = (newProspects) => {
    setProspects(newProspects)
    setActiveTab("prospects")
  }

  const handleEmailGenerated = (email) => {
    setEmails([
      ...emails,
      {
        id: Date.now(),
        ...email,
        status: "draft",
        createdAt: new Date().toISOString(),
      },
    ])
    setSelectedProspect(null)
  }

  const handleEmailDelete = (emailId) => {
    setEmails(emails.filter((e) => e.id !== emailId))
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Auto Outreach Agent</h1>
              <p className="text-muted-foreground mt-1">AI-powered SEO outreach automation</p>
            </div>
            {campaign && (
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Active Campaign</p>
                <p className="font-semibold text-foreground">{campaign.niche}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="config">Configuration</TabsTrigger>
            <TabsTrigger value="discover" disabled={!campaign}>
              Discover
            </TabsTrigger>
            <TabsTrigger value="prospects" disabled={prospects.length === 0}>
              Prospects
            </TabsTrigger>
            <TabsTrigger value="draft" disabled={prospects.length === 0}>
              Draft
            </TabsTrigger>
            <TabsTrigger value="manage" disabled={emails.length === 0}>
              Manage ({emails.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="config" className="space-y-6">
            <ConfigurationForm onCampaignCreate={handleCampaignCreate} />
          </TabsContent>

          <TabsContent value="discover" className="space-y-6">
            {campaign && <ProspectDiscovery campaign={campaign} onProspectsDiscovered={handleProspectsDiscovered} />}
          </TabsContent>

          <TabsContent value="prospects" className="space-y-6">
            <CampaignMetrics prospects={prospects} />
            <ProspectList prospects={prospects} onProspectSelect={setSelectedProspect} />
          </TabsContent>

          <TabsContent value="draft" className="space-y-6">
            <EmailDrafter prospects={prospects} campaign={campaign} onEmailGenerated={handleEmailGenerated} />
          </TabsContent>

          <TabsContent value="manage" className="space-y-6">
            <EmailManagement emails={emails} onEmailDelete={handleEmailDelete} />
          </TabsContent>
        </Tabs>

        {selectedProspect && (
          <ProspectDetailModal
            prospect={selectedProspect}
            campaign={campaign}
            onClose={() => setSelectedProspect(null)}
            onEmailGenerated={handleEmailGenerated}
          />
        )}
      </div>
    </main>
  )
}
