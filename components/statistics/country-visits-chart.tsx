"use client"

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { useLanguage } from "@/contexts/language-context"

export function CountryVisitsChart() {
  const { t, language } = useLanguage()

  const data = [
    { name: language === "fa" ? t("iran") : "Iran", value: 4500, flag: "🇮🇷" },
    { name: language === "fa" ? t("usa") : "USA", value: 2800, flag: "🇺🇸" },
    { name: language === "fa" ? t("germany") : "Germany", value: 1500, flag: "🇩🇪" },
    { name: language === "fa" ? t("turkey") : "Turkey", value: 1200, flag: "🇹🇷" },
    { name: language === "fa" ? t("uae") : "UAE", value: 900, flag: "🇦🇪" },
  ]

  const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]

  const total = data.reduce((sum, item) => sum + item.value, 0)

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    if (percent < 0.08) return null

    return (
      <text
        x={x}
        y={y}
        fill="var(--foreground)"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            {COLORS.map((color, index) => (
              <linearGradient key={index} id={`gradient-${index}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={1} />
                <stop offset="100%" stopColor={color} stopOpacity={0.7} />
              </linearGradient>
            ))}
          </defs>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={CustomLabel}
            outerRadius={110}
            innerRadius={60}
            fill="var(--chart-1)"
            dataKey="value"
            paddingAngle={3}
            cornerRadius={6}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} stroke="var(--background)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              color: "var(--foreground)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
            formatter={(value: number, name: string, entry: any) => [
              `${value.toLocaleString()} (${((value / total) * 100).toFixed(1)}%)`,
              `${entry.payload.flag} ${name}`,
            ]}
          />
          <Legend
            formatter={(value, entry: any) => (
              <span style={{ color: "var(--foreground)" }}>
                {entry.payload?.flag} {value}
              </span>
            )}
            wrapperStyle={{ paddingTop: "20px" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
