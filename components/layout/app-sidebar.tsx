"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, FileText, PlusCircle, BarChart3, ChevronLeft, ChevronRight, Globe, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface AppSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname()
  const { t, language, setLanguage, dir } = useLanguage()

  const navItems = [
    { href: "/", label: t("home"), icon: Home, gradient: "from-cyan-500 to-blue-500" },
    { href: "/posts", label: t("posts"), icon: FileText, gradient: "from-violet-500 to-purple-500" },
    { href: "/new-post", label: t("newPost"), icon: PlusCircle, gradient: "from-emerald-500 to-teal-500" },
    { href: "/statistics", label: t("statistics"), icon: BarChart3, gradient: "from-orange-500 to-amber-500" },
  ]

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "fixed top-0 z-40 h-screen glass-strong border-sidebar-border transition-all duration-500 ease-out flex flex-col",
          dir === "rtl" ? "right-0 border-l" : "left-0 border-r",
          collapsed ? "w-[72px]" : "w-72",
        )}
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-[length:200%_100%] animate-[gradientShift_3s_ease_infinite]" />

        {/* Logo */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-sidebar-border/50">
          {!collapsed && (
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center glow">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full pulse-glow" />
              </div>
              <div>
                <span className="font-bold text-sidebar-foreground text-xl">{t("appName")}</span>
                <p className="text-xs text-muted-foreground">{t("version")} 2.0</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="relative mx-auto">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center glow">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full pulse-glow" />
            </div>
          )}
        </div>

        {/* Toggle Button */}
        <div className="px-3 py-3 border-b border-sidebar-border/50">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className={cn(
              "w-full h-10 text-sidebar-foreground hover:bg-sidebar-accent/50 gap-2 rounded-xl interactive",
              collapsed ? "justify-center" : "justify-start",
            )}
          >
            {dir === "rtl" ? (
              collapsed ? (
                <ChevronLeft className="h-5 w-5" />
              ) : (
                <ChevronRight className="h-5 w-5" />
              )
            ) : collapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
            {!collapsed && <span className="text-sm font-medium">{dir === "rtl" ? "بستن منو" : "Collapse"}</span>}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-2 stagger-children overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const linkContent = (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group overflow-hidden",
                  isActive
                    ? "text-white font-semibold"
                    : "text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/40",
                  collapsed && "justify-center px-3",
                )}
              >
                {/* Active background */}
                {isActive && (
                  <>
                    <div className={cn("absolute inset-0 bg-gradient-to-r opacity-100", item.gradient)} />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                    <div className={cn("absolute inset-0 glow-sm")} />
                  </>
                )}

                {/* Hover effect */}
                {!isActive && (
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300",
                      item.gradient,
                    )}
                  />
                )}

                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0 relative z-10 transition-transform duration-300",
                    isActive ? "scale-110" : "group-hover:scale-105",
                  )}
                />
                {!collapsed && <span className="text-sm relative z-10">{item.label}</span>}

                {/* Active indicator dot */}
                {isActive && !collapsed && <div className="absolute right-3 w-2 h-2 bg-white rounded-full shadow-lg" />}
              </Link>
            )

            if (collapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                  <TooltipContent side={dir === "rtl" ? "left" : "right"} className="font-medium glass">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return linkContent
          })}
        </nav>

        {/* Language Switcher */}
        <div className="p-3 border-t border-sidebar-border/50">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full gap-3 text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-xl h-12 interactive",
                  collapsed ? "justify-center px-3" : "justify-start px-4",
                )}
              >
                <div className="relative">
                  <Globe className="h-5 w-5" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-primary rounded-full" />
                </div>
                {!collapsed && (
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">{language === "en" ? "English" : "فارسی"}</span>
                    <span className="text-xs text-muted-foreground">{t("language")}</span>
                  </div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align={dir === "rtl" ? "start" : "end"}
              className="w-48 glass"
              side={dir === "rtl" ? "left" : "right"}
            >
              <DropdownMenuItem
                onClick={() => setLanguage("en")}
                className={cn("gap-3 py-3 cursor-pointer", language === "en" && "bg-primary/10")}
              >
                <span className="text-xl">🇺🇸</span>
                <div>
                  <p className="font-medium">English</p>
                  <p className="text-xs text-muted-foreground">United States</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setLanguage("fa")}
                className={cn("gap-3 py-3 cursor-pointer", language === "fa" && "bg-primary/10")}
              >
                <span className="text-xl">🇮🇷</span>
                <div>
                  <p className="font-medium">فارسی</p>
                  <p className="text-xs text-muted-foreground">ایران</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </TooltipProvider>
  )
}
