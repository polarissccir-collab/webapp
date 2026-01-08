"use client"

import useSWR from "swr"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { getPostComments, type Post } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"
import { Loader2 } from "lucide-react"

interface CommentsModalProps {
  post: Post | null
  onClose: () => void
}

export function CommentsModal({ post, onClose }: CommentsModalProps) {
  const { t } = useLanguage()
  const { data: comments, isLoading } = useSWR(post ? `comments-${post.id}` : null, () =>
    post ? getPostComments(post.id) : null,
  )

  return (
    <Dialog open={!!post} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {t("comments")} - {post?.title}
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : comments && comments.length > 0 ? (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="p-4 rounded-lg bg-muted/50 border border-border">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {comment.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-foreground text-sm">{comment.name}</span>
                        <span className="text-xs text-muted-foreground">{comment.email}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{comment.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="py-12 text-center text-muted-foreground">{t("noComments")}</div>
        )}
      </DialogContent>
    </Dialog>
  )
}
