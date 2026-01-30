"use client"

import useSWR from "swr"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { getPostComments, type Post } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"
import { Loader2, MessageSquare } from "lucide-react"

interface CommentsModalProps {
  post: Post | null
  onClose: () => void
}

export function CommentsModal({ post, onClose }: CommentsModalProps) {
  const { t, dir } = useLanguage()
  const { data: comments, isLoading } = useSWR(post ? `comments-${post.id}` : null, () =>
    post ? getPostComments(post.id) : null,
  )

  return (
    <Dialog open={!!post} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[85vh] rounded-2xl" dir={dir}>
        <DialogHeader className="pb-4 border-b border-border">
          <DialogTitle className="text-xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <MessageSquare className="h-5 w-5 text-primary" />
            </div>
            <span className="line-clamp-1">{post?.title}</span>
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-muted-foreground">{t("loading")}</p>
          </div>
        ) : comments && comments.length > 0 ? (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4 stagger-children">
              {comments.map((comment, index) => (
                <div
                  key={comment.id}
                  className="p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className={`flex items-start gap-4 ${dir === "rtl" ? "flex-row-reverse" : ""}`}>
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarFallback
                        className="bg-gradient-primary text-primary-foreground text-sm font-bold"
                        style={{
                          background: `linear-gradient(135deg, var(--chart-${(index % 5) + 1}), var(--chart-${((index + 1) % 5) + 1}))`,
                        }}
                      >
                        {comment.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-foreground">{comment.name}</span>
                        <span className="text-xs text-muted-foreground">{comment.email}</span>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{comment.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="py-16 text-center">
            <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">{t("noComments")}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
