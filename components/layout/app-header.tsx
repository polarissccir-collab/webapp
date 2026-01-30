"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Bell, Search, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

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
      className={cn(
        "fixed top-0 h-20 glass-strong border-b border-border/50 z-30 flex items-center justify-between px-6 lg:px-8 transition-all duration-500 ease-out",
        dir === "rtl"
          ? `left-0 ${sidebarCollapsed ? "right-[72px]" : "right-72"}`
          : `right-0 ${sidebarCollapsed ? "left-[72px]" : "left-72"}`,
      )}
    >
      <div className="flex items-center gap-4">
        {showBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="h-10 w-10 rounded-xl hover:bg-accent/50 interactive"
          >
            {dir === "rtl" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
            <span className="sr-only">{t("back")}</span>
          </Button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-foreground text-gradient">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden lg:block group">
          <Search
            className={cn(
              "absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary",
              dir === "rtl" ? "right-4" : "left-4",
            )}
          />
          <Input
            placeholder={t("search")}
            className={cn(
              "w-72 h-11 bg-muted/30 border-border/50 rounded-xl focus:bg-muted/50 transition-all duration-300 focus:w-80 focus:border-primary/50",
              dir === "rtl" ? "pr-11" : "pl-11",
            )}
          />
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl relative hover:bg-accent/50 interactive">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
          </span>
          <span className="sr-only">Notifications</span>
        </Button>

        {/* Pro Badge */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <span className="text-sm font-semibold text-amber-500">PRO</span>
        </div>
      </div>
    </header>
  )
}
