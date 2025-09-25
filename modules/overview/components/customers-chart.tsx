"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"

const chartConfig = {
  Free: {
    label: "Free",
    color: "hsl(var(--chart-3))",
  },
  Pro: {
    label: "Pro",
    color: "hsl(var(--chart-4))",
  },
  Premium: {
    label: "Premium",
    color: "hsl(var(--chart-5))",
  },
}

interface CustomersChartProps {
  data: Array<{ name: string; value: number; color: string }>
}

export function CustomersChart({ data }: CustomersChartProps) {
  return (
    <Card className="min-w-full">
      <CardHeader>
        <CardTitle>Distribución de Clientes</CardTitle>
        <CardDescription>Clientes por tipo de plan</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" >
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="flex justify-center gap-4 mt-4">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-sm text-muted-foreground">
                {entry.name}: {entry.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
