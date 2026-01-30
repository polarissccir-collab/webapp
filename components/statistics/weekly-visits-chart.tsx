"use client"

import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend, Area, AreaChart } from "recharts"
import { useLanguage } from "@/contexts/language-context"

export function WeeklyVisitsChart() {
  const { t, language } = useLanguage()

  const data = [
    { day: language === "fa" ? t("saturday") : "Sat", visits: 1200, unique: 800 },
    { day: language === "fa" ? t("sunday") : "Sun", visits: 1900, unique: 1200 },
    { day: language === "fa" ? t("monday") : "Mon", visits: 2400, unique: 1800 },
    { day: language === "fa" ? t("tuesday") : "Tue", visits: 2100, unique: 1500 },
    { day: language === "fa" ? t("wednesday") : "Wed", visits: 2800, unique: 2000 },
    { day: language === "fa" ? t("thursday") : "Thu", visits: 3200, unique: 2400 },
    { day: language === "fa" ? t("friday") : "Fri", visits: 2600, unique: 1900 },
  ]

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
          <defs>
            <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorUnique" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              color: "var(--foreground)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
            labelStyle={{ color: "var(--foreground)", fontWeight: "bold", marginBottom: "8px" }}
          />
          <Legend
            wrapperStyle={{ paddingTop: "20px" }}
            formatter={(value) => <span style={{ color: "var(--foreground)" }}>{value}</span>}
          />
          <Area
            type="monotone"
            dataKey="visits"
            name={language === "fa" ? "بازدید کل" : "Total Visits"}
            stroke="var(--chart-1)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorVisits)"
            dot={{ fill: "var(--chart-1)", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="unique"
            name={language === "fa" ? "بازدید یکتا" : "Unique Visits"}
            stroke="var(--chart-2)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorUnique)"
            dot={{ fill: "var(--chart-2)", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
