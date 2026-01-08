"use client"

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { useLanguage } from "@/contexts/language-context"

export function CountryVisitsChart() {
  const { t, language } = useLanguage()

  const data = [
    { name: language === "fa" ? t("iran") : "Iran", value: 4500 },
    { name: language === "fa" ? t("usa") : "USA", value: 2800 },
    { name: language === "fa" ? t("germany") : "Germany", value: 1500 },
    { name: language === "fa" ? t("france") : "France", value: 1200 },
    { name: language === "fa" ? t("uk") : "UK", value: 900 },
  ]

  const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            innerRadius={50}
            fill="var(--chart-1)"
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              color: "var(--foreground)",
            }}
            formatter={(value: number) => [value.toLocaleString(), language === "fa" ? "بازدید" : "Visits"]}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
