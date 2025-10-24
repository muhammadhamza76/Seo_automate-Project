"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Copy, Check, Trash2, Eye, Mail } from "lucide-react"

export default function EmailManagement({ emails, onEmailDelete }) {
  const [expandedId, setExpandedId] = useState(null)
  const [copied, setCopied] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [editedEmails, setEditedEmails] = useState({})
  const [searchTerm, setSearchTerm] = useState("")

  const filteredEmails = emails.filter((e) => e.prospect.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleEdit = (email) => {
    setEditingId(email.id)
    setEditedEmails({
      ...editedEmails,
      [email.id]: { ...email },
    })
  }

  const handleSaveEdit = (id) => {
    setEditingId(null)
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      draft: { bg: "bg-gray-500/20", text: "text-gray-700 dark:text-gray-400" },
      sent: { bg: "bg-blue-500/20", text: "text-blue-700 dark:text-blue-400" },
      opened: { bg: "bg-purple-500/20", text: "text-purple-700 dark:text-purple-400" },
      responded: { bg: "bg-green-500/20", text: "text-green-700 dark:text-green-400" },
      rejected: { bg: "bg-red-500/20", text: "text-red-700 dark:text-red-400" },
    }
    const config = statusConfig[status] || statusConfig.draft
    return <Badge className={`${config.bg} ${config.text}`}>{status}</Badge>
  }

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Email Management ({filteredEmails.length})</h3>
        <Input
          placeholder="Search by prospect domain..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredEmails.length === 0 ? (
        <div className="text-center py-12">
          <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-muted-foreground">No emails yet. Generate some from the Emails tab.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEmails.map((email, idx) => (
            <div key={email.id || idx} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === (email.id || idx) ? null : email.id || idx)}
                className="w-full p-4 hover:bg-muted/50 transition flex items-center justify-between"
              >
                <div className="flex items-center gap-3 flex-1 text-left">
                  <Eye className="w-4 h-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{email.prospect}</p>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{email.subject}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">{getStatusBadge(email.status || "draft")}</div>
              </button>

              {expandedId === (email.id || idx) && (
                <div className="border-t border-border p-4 bg-muted/30 space-y-4">
                  {editingId === (email.id || idx) ? (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Subject</label>
                        <Input
                          value={editedEmails[email.id || idx]?.subject || email.subject}
                          onChange={(e) =>
                            setEditedEmails({
                              ...editedEmails,
                              [email.id || idx]: {
                                ...editedEmails[email.id || idx],
                                subject: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Body</label>
                        <Textarea
                          value={editedEmails[email.id || idx]?.body || email.body}
                          onChange={(e) =>
                            setEditedEmails({
                              ...editedEmails,
                              [email.id || idx]: {
                                ...editedEmails[email.id || idx],
                                body: e.target.value,
                              },
                            })
                          }
                          rows={6}
                          className="font-mono text-sm"
                        />
                      </div>
                      <Button onClick={() => handleSaveEdit(email.id || idx)} className="w-full">
                        Save Changes
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Subject</p>
                        <p className="text-sm text-foreground bg-background p-3 rounded border border-border">
                          {email.subject}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Body</p>
                        <p className="text-sm text-foreground bg-background p-3 rounded border border-border whitespace-pre-wrap">
                          {email.body}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleCopy(email.body, email.id || idx)}
                          className="flex-1 bg-transparent"
                        >
                          {copied === (email.id || idx) ? (
                            <>
                              <Check className="w-4 h-4 mr-2" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 mr-2" />
                              Copy Body
                            </>
                          )}
                        </Button>
                        <Button variant="outline" onClick={() => handleEdit(email)} className="flex-1 bg-transparent">
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => onEmailDelete?.(email.id || idx)}
                          className="flex-1"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
