"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, PlusCircle, AlertCircle, CheckCircle2 } from "lucide-react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createPost } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

// Regex to detect Persian/Arabic characters
const PERSIAN_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/

export default function NewPostPage() {
  const router = useRouter()
  const { t, dir } = useLanguage()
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
      <div className="max-w-2xl mx-auto animate-fadeIn">
        <Card className="bg-card border-border rounded-2xl shadow-xl overflow-hidden">
          <div className="h-1 bg-gradient-primary" />
          <CardHeader className="pb-2">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 rounded-xl bg-primary/10 glow-sm">
                <PlusCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">{t("newPostTitle")}</CardTitle>
                <CardDescription className="mt-1">{t("newPostDesc")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="userId" className="text-sm font-medium">
                  {t("id")}
                </Label>
                <Input
                  id="userId"
                  type="number"
                  min="1"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="1"
                  className="h-12 bg-muted/50 border-border rounded-xl focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium">
                  {t("title")}
                </Label>
                <div className="relative">
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder={t("titlePlaceholder")}
                    className={cn(
                      "h-12 bg-muted/50 border-border rounded-xl transition-all ltr-only",
                      dir === "rtl" && "text-left",
                      titleError
                        ? "border-destructive focus:border-destructive focus:ring-destructive/20"
                        : "focus:border-primary",
                    )}
                    dir="ltr"
                  />
                  {title && !titleError && (
                    <CheckCircle2
                      className={cn(
                        "absolute top-1/2 -translate-y-1/2 h-5 w-5 text-success",
                        dir === "rtl" ? "left-3" : "right-3",
                      )}
                    />
                  )}
                </div>
                {titleError && (
                  <p className="text-sm text-destructive flex items-center gap-2 mt-2">
                    <AlertCircle className="h-4 w-4" />
                    {titleError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="body" className="text-sm font-medium">
                  {t("body")}
                </Label>
                <Textarea
                  id="body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={t("bodyPlaceholder")}
                  rows={6}
                  className="bg-muted/50 border-border rounded-xl resize-none focus:border-primary"
                />
              </div>

              <div className={cn("flex gap-3 pt-4", dir === "rtl" ? "justify-start" : "justify-end")}>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={loading}
                  className="rounded-xl h-11 px-6"
                >
                  {t("cancel")}
                </Button>
                <Button
                  type="submit"
                  disabled={!isValid || loading}
                  className="rounded-xl h-11 px-6 bg-gradient-primary hover:opacity-90 glow-sm"
                >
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
