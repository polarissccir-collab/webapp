"use client"

import type React from "react"
import { useState } from "react"
import { AppSidebar } from "./app-sidebar"
import { AppHeader } from "./app-header"
import { ParticlesBackground } from "@/components/ui/particles-background"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

interface AppShellProps {
  children: React.ReactNode
  title: string
  showBack?: boolean
}

export function AppShell({ children, title, showBack = false }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { dir } = useLanguage()

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticlesBackground />

      <div className="fixed inset-0 bg-gradient-mesh pointer-events-none" />

      <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <AppHeader title={title} showBack={showBack} sidebarCollapsed={sidebarCollapsed} />

      <main
        className={cn(
          "pt-16 min-h-screen transition-all duration-500 ease-out relative z-10",
          dir === "rtl" ? (sidebarCollapsed ? "mr-[72px]" : "mr-72") : sidebarCollapsed ? "ml-[72px]" : "ml-72",
        )}
      >
        <div className="p-6 lg:p-8 animate-fadeIn">{children}</div>
      </main>
    </div>
  )
}
