"use client"

import type { ReactNode } from "react"
import { LanguageProvider } from "@/contexts/language-context"
import { Toaster } from "@/components/ui/sonner"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      {children}
      <Toaster position="top-center" richColors closeButton />
    </LanguageProvider>
  )
}
