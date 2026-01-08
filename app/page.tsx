"use client"

import { AppShell } from "@/components/layout/app-shell"
import { ImageSlider } from "@/components/home/image-slider"
import { useLanguage } from "@/contexts/language-context"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <AppShell title={t("home")}>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-foreground mb-2">{t("homeTitle")}</h2>
          <p className="text-muted-foreground">{t("homeSubtitle")}</p>
        </div>
        <div className="flex-1 relative">
          <ImageSlider />
        </div>
      </div>
    </AppShell>
  )
}
