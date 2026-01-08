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
import { Loader2 } from "lucide-react"

interface DeletePostModalProps {
  post: Post | null
  onClose: () => void
  onConfirm: (id: number) => Promise<void>
}

export function DeletePostModal({ post, onClose, onConfirm }: DeletePostModalProps) {
  const { t } = useLanguage()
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
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("deletePost")}</AlertDialogTitle>
          <AlertDialogDescription>{t("deleteConfirm")}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {t("cancel")}
          </Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
