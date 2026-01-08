"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Post } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"
import { Loader2, Pencil } from "lucide-react"

interface EditPostModalProps {
  post: Post | null
  onClose: () => void
  onSave: (id: number, data: { title: string; body: string }) => Promise<void>
}

export function EditPostModal({ post, onClose, onSave }: EditPostModalProps) {
  const { t, dir } = useLanguage()
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (post) {
      setTitle(post.title)
      setBody(post.body)
    }
  }, [post])

  const handleSubmit = async () => {
    if (!post) return
    setLoading(true)
    try {
      await onSave(post.id, { title, body })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={!!post} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg rounded-2xl" dir={dir}>
        <DialogHeader className="pb-4 border-b border-border">
          <DialogTitle className="text-xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-chart-2/10">
              <Pencil className="h-5 w-5 text-chart-2" />
            </div>
            {t("editPost")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-id" className="text-sm font-medium">
              {t("id")}
            </Label>
            <Input id="edit-id" value={post?.id || ""} disabled className="bg-muted/50 border-border rounded-xl h-11" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-title" className="text-sm font-medium">
              {t("title")}
            </Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-background border-border rounded-xl h-11 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-body" className="text-sm font-medium">
              {t("body")}
            </Label>
            <Textarea
              id="edit-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              className="bg-background border-border rounded-xl resize-none focus:border-primary"
            />
          </div>
        </div>

        <DialogFooter className="gap-2 pt-4 border-t border-border">
          <Button variant="outline" onClick={onClose} disabled={loading} className="rounded-xl bg-transparent">
            {t("cancel")}
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || !title.trim() || !body.trim()}
            className="rounded-xl bg-gradient-primary hover:opacity-90"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
