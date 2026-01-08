"use client"

import type React from "react"

import { useState } from "react"
import { AppSidebar } from "./app-sidebar"
import { AppHeader } from "./app-header"
import { useLanguage } from "@/contexts/language-context"

interface AppShellProps {
  children: React.ReactNode
  title: string
  showBack?: boolean
}

export function AppShell({ children, title, showBack = false }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { dir } = useLanguage()

  return (
    <div dir={dir}>
      <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <AppHeader title={title} showBack={showBack} sidebarCollapsed={sidebarCollapsed} />
      <main
        className="pt-16 min-h-screen transition-all duration-300"
        style={{
          marginLeft: dir === "ltr" ? (sidebarCollapsed ? "64px" : "256px") : 0,
          marginRight: dir === "rtl" ? (sidebarCollapsed ? "64px" : "256px") : 0,
        }}
      >
        <div className="p-6">{children}</div>
      </main>
    </div>
  )
}
