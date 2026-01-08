"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts"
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
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              color: "var(--foreground)",
            }}
            labelStyle={{ color: "var(--foreground)" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="visits"
            name={language === "fa" ? "بازدید کل" : "Total Visits"}
            stroke="var(--chart-1)"
            strokeWidth={2}
            dot={{ fill: "var(--chart-1)", r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="unique"
            name={language === "fa" ? "بازدید یکتا" : "Unique Visits"}
            stroke="var(--chart-2)"
            strokeWidth={2}
            dot={{ fill: "var(--chart-2)", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
