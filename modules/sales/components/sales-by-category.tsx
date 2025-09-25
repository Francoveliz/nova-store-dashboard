"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import type { Product } from "@/shared/types"

const chartConfig = {
  sales: {
    label: "Ventas",
  },
}

interface SalesByCategoryProps {
  products: Product[]
}

export function SalesByCategory({ products }: SalesByCategoryProps) {
  const categoryData = products.reduce(
    (acc, product) => {
      const category = product.category
      if (!acc[category]) {
        acc[category] = { name: category, value: 0, revenue: 0 }
      }
      acc[category].value += product.sales
      acc[category].revenue += product.sales * product.price
      return acc
    },
    {} as Record<string, { name: string; value: number; revenue: number }>,
  )

  const chartData = Object.values(categoryData).map((item, index) => ({
    ...item,
    fill: `var(--chart-${(index % 5) + 1})`,
  }))

  return (
    <Card className="min-w-full">
      <CardHeader>
        <CardTitle>Ventas por Categoría</CardTitle>
        <CardDescription>Distribución de ventas por categoría de producto</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full" >
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {chartData.map((entry) => (
            <div key={entry.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.fill }} />
              <span className="text-sm text-muted-foreground">
                {entry.name}: {entry.value} ventas
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
