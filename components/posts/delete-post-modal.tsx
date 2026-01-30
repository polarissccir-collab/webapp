"use client"

import { useState } from "react"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import type { Post } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"
import { Loader2, AlertTriangle } from "lucide-react"

interface DeletePostModalProps {
  post: Post | null
  onClose: () => void
  onConfirm: (id: number) => Promise<void>
}

export function DeletePostModal({ post, onClose, onConfirm }: DeletePostModalProps) {
  const { t, dir } = useLanguage()
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    if (!post) return
    setLoading(true)
    try {
      await onConfirm(post.id)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog open={!!post} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="rounded-2xl" dir={dir}>
        <AlertDialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-xl bg-destructive/10">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <AlertDialogTitle className="text-xl font-bold">{t("deletePost")}</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="text-base leading-relaxed">
            {t("deleteConfirm")}
            <br />
            <span className="text-destructive font-medium mt-2 block">{t("deleteWarning")}</span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2 pt-4">
          <Button variant="outline" onClick={onClose} disabled={loading} className="rounded-xl bg-transparent">
            {t("cancel")}
          </Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={loading} className="rounded-xl">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
