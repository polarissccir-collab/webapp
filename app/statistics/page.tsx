"use client"

import { useRef } from "react"
import { FileDown } from "lucide-react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { WeeklyVisitsChart } from "@/components/statistics/weekly-visits-chart"
import { CountryVisitsChart } from "@/components/statistics/country-visits-chart"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export default function StatisticsPage() {
  const { t } = useLanguage()
  const chartsRef = useRef<HTMLDivElement>(null)

  const handleExportPdf = async () => {
    if (!chartsRef.current) return

    try {
      const canvas = await html2canvas(chartsRef.current, {
        backgroundColor: "#0a0a0a",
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
    } catch (error) {
      console.error("Error exporting PDF:", error)
    }
  }

  return (
    <AppShell title={t("statisticsTitle")}>
      <div className="space-y-6">
        {/* Export Button */}
        <div className="flex justify-end">
          <Button onClick={handleExportPdf} variant="outline" className="gap-2 bg-transparent">
            <FileDown className="h-4 w-4" />
            {t("exportPdf")}
          </Button>
        </div>

        {/* Charts */}
        <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Visits Line Chart */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">{t("weeklyVisits")}</CardTitle>
            </CardHeader>
            <CardContent>
              <WeeklyVisitsChart />
            </CardContent>
          </Card>

          {/* Country Visits Pie Chart */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">{t("visitsByCountry")}</CardTitle>
            </CardHeader>
            <CardContent>
              <CountryVisitsChart />
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
