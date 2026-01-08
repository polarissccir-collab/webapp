"use client"

import { AppShell } from "@/components/layout/app-shell"
import { PostsDataGrid } from "@/components/posts/posts-data-grid"
import { useLanguage } from "@/contexts/language-context"

export default function PostsPage() {
  const { t } = useLanguage()

  return (
    <AppShell title={t("postsTitle")}>
      <PostsDataGrid />
    </AppShell>
  )
}
