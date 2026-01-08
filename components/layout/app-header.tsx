"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

interface AppHeaderProps {
  title: string
  showBack?: boolean
  sidebarCollapsed: boolean
}

export function AppHeader({ title, showBack = false, sidebarCollapsed }: AppHeaderProps) {
  const router = useRouter()
  const { t, dir } = useLanguage()

  return (
    <header
      className="fixed top-0 right-0 h-16 bg-card border-b border-border z-30 flex items-center px-6 transition-all duration-300"
      style={{
        left: sidebarCollapsed ? "64px" : "256px",
      }}
    >
      <div className="flex items-center gap-4" dir={dir}>
        {showBack && (
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-9 w-9">
            <ArrowLeft className={`h-5 w-5 ${dir === "rtl" ? "rotate-180" : ""}`} />
            <span className="sr-only">{t("back")}</span>
          </Button>
        )}
        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
      </div>
    </header>
  )
}
