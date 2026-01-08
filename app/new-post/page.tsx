"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createPost } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"

// Regex to detect Persian/Arabic characters
const PERSIAN_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/

export default function NewPostPage() {
  const router = useRouter()
  const { t } = useLanguage()
  const [title, setTitle] = useState("")
  const [userId, setUserId] = useState("")
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)
  const [titleError, setTitleError] = useState("")

  const handleTitleChange = (value: string) => {
    if (PERSIAN_REGEX.test(value)) {
      setTitleError(t("persianNotAllowed"))
    } else {
      setTitleError("")
    }
    // Only set the value if it doesn't contain Persian
    if (!PERSIAN_REGEX.test(value)) {
      setTitle(value)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !body.trim() || !userId.trim()) return
    if (titleError) return

    setLoading(true)
    try {
      await createPost({
        title: title.trim(),
        body: body.trim(),
        userId: Number.parseInt(userId, 10),
      })
      toast.success(t("postCreated"))
      router.push("/posts")
    } catch {
      toast.error(t("errorOccurred"))
    } finally {
      setLoading(false)
    }
  }

  const isValid = title.trim() && body.trim() && userId.trim() && !titleError

  return (
    <AppShell title={t("newPostTitle")} showBack>
      <div className="max-w-2xl mx-auto">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-2xl">{t("newPostTitle")}</CardTitle>
            <CardDescription>Fill in the details below to create a new post</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="userId">{t("id")}</Label>
                <Input
                  id="userId"
                  type="number"
                  min="1"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="1"
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">{t("title")}</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder={t("titlePlaceholder")}
                  className={`bg-background ${titleError ? "border-destructive focus-visible:ring-destructive" : ""}`}
                />
                {titleError && <p className="text-sm text-destructive">{titleError}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="body">{t("body")}</Label>
                <Textarea
                  id="body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={t("bodyPlaceholder")}
                  rows={6}
                  className="bg-background resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
                  {t("cancel")}
                </Button>
                <Button type="submit" disabled={!isValid || loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t("submit")}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
