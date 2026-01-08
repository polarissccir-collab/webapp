"use client"

import { useRef } from "react"
import { FileDown, TrendingUp, Globe2 } from "lucide-react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { WeeklyVisitsChart } from "@/components/statistics/weekly-visits-chart"
import { CountryVisitsChart } from "@/components/statistics/country-visits-chart"
import { toast } from "sonner"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export default function StatisticsPage() {
  const { t, dir } = useLanguage()
  const chartsRef = useRef<HTMLDivElement>(null)

  const handleExportPdf = async () => {
    if (!chartsRef.current) return

    try {
      const canvas = await html2canvas(chartsRef.current, {
        backgroundColor: "#0d0d0d",
        scale: 2,
      })

      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [canvas.width, canvas.height],
      })

      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height)
      pdf.save("visit-statistics.pdf")
      toast.success(t("exportSuccess"))
    } catch (error) {
      console.error("Error exporting PDF:", error)
      toast.error(t("errorOccurred"))
    }
  }

  return (
    <AppShell title={t("statisticsTitle")}>
      <div className="space-y-6 animate-fadeIn">
        {/* Export Button */}
        <div className={`flex ${dir === "rtl" ? "justify-start" : "justify-end"}`}>
          <Button
            onClick={handleExportPdf}
            variant="outline"
            className="gap-2 bg-transparent rounded-xl h-11 hover:bg-accent interactive"
          >
            <FileDown className="h-4 w-4" />
            {t("exportPdf")}
          </Button>
        </div>

        {/* Charts */}
        <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Visits Line Chart */}
          <Card className="bg-card border-border rounded-2xl shadow-xl overflow-hidden card-hover">
            <div className="h-1 bg-gradient-to-r from-chart-1 to-chart-2" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold flex items-center gap-3">
                <div className="p-2 rounded-xl bg-chart-1/10">
                  <TrendingUp className="h-5 w-5 text-chart-1" />
                </div>
                {t("weeklyVisits")}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <WeeklyVisitsChart />
            </CardContent>
          </Card>

          {/* Country Visits Pie Chart */}
          <Card className="bg-card border-border rounded-2xl shadow-xl overflow-hidden card-hover">
            <div className="h-1 bg-gradient-to-r from-chart-3 to-chart-4" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold flex items-center gap-3">
                <div className="p-2 rounded-xl bg-chart-3/10">
                  <Globe2 className="h-5 w-5 text-chart-3" />
                </div>
                {t("visitsByCountry")}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <CountryVisitsChart />
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
