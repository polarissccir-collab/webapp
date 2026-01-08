"use client"

import { AppShell } from "@/components/layout/app-shell"
import { ImageSlider } from "@/components/home/image-slider"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { FileText, MessageSquare, Eye, Users, TrendingUp, ArrowUpRight, Zap, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const { t, dir } = useLanguage()

  const stats = [
    {
      label: t("totalPosts"),
      value: "2,847",
      change: "+12.5%",
      icon: FileText,
      gradient: "from-cyan-500 to-blue-600",
      bgGradient: "from-cyan-500/10 to-blue-600/10",
    },
    {
      label: t("totalComments"),
      value: "12.5K",
      change: "+8.2%",
      icon: MessageSquare,
      gradient: "from-violet-500 to-purple-600",
      bgGradient: "from-violet-500/10 to-purple-600/10",
    },
    {
      label: t("totalViews"),
      value: "847K",
      change: "+23.1%",
      icon: Eye,
      gradient: "from-emerald-500 to-teal-600",
      bgGradient: "from-emerald-500/10 to-teal-600/10",
    },
    {
      label: t("activeUsers"),
      value: "1,234",
      change: "+5.7%",
      icon: Users,
      gradient: "from-orange-500 to-amber-600",
      bgGradient: "from-orange-500/10 to-amber-600/10",
    },
  ]

  return (
    <AppShell title={t("home")}>
      <div className="space-y-10">
        {/* Hero Section */}
        <div className={cn("relative", dir === "rtl" && "text-right")}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20">
              <Zap className="h-5 w-5 text-cyan-500" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">{t("greeting")}</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-gradient">{t("homeTitle")}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">{t("homeSubtitle")}</p>

          {/* Decorative elements */}
          <div className="absolute -top-10 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 stagger-children">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className={cn(
                "relative overflow-hidden border-border/50 rounded-3xl card-3d group",
                "bg-gradient-to-br",
                stat.bgGradient,
              )}
            >
              {/* Gradient line on top */}
              <div className={cn("absolute top-0 left-0 right-0 h-1 bg-gradient-to-r", stat.gradient)} />

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={cn("p-3 rounded-2xl bg-gradient-to-br shadow-lg", stat.gradient)}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500 text-sm font-medium">
                    <TrendingUp className="h-4 w-4" />
                    {stat.change}
                  </div>
                </div>
                <p className="text-4xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>

              {/* Hover arrow */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </Card>
          ))}
        </div>

        {/* Activity indicator */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 w-fit">
          <Activity className="h-5 w-5 text-emerald-500 animate-pulse" />
          <span className="text-sm font-medium text-emerald-500">
            {dir === "rtl" ? "سیستم آنلاین است" : "System Online"}
          </span>
          <div className="w-2 h-2 rounded-full bg-emerald-500 pulse-glow" />
        </div>

        {/* Featured Content - Slider */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-foreground">{t("featuredContent")}</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          </div>
          <div className="h-[550px] relative">
            <ImageSlider />
          </div>
        </div>
      </div>
    </AppShell>
  )
}
