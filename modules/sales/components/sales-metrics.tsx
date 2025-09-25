"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, ShoppingBag, Target } from "lucide-react"
import type { Product, Order } from "@/shared/types"

interface SalesMetricsProps {
  products: Product[]
  orders: Order[]
}

export function SalesMetrics({ products, orders }: SalesMetricsProps) {
  const totalRevenue = orders.filter((o) => o.status === "paid").reduce((sum, o) => sum + o.amount, 0)
  const totalSales = products.reduce((sum, p) => sum + p.sales, 0)
  const averageOrderValue = totalRevenue / orders.filter((o) => o.status === "paid").length || 0
  const conversionRate = (orders.filter((o) => o.status === "paid").length / orders.length) * 100 || 0

  const metrics = [
    {
      title: "Ingresos Totales",
      value: `$${totalRevenue.toLocaleString()}`,
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
    },
    {
      title: "Ventas Totales",
      value: totalSales.toString(),
      change: "+8.2%",
      trend: "up" as const,
      icon: ShoppingBag,
    },
    {
      title: "Valor Promedio",
      value: `$${averageOrderValue.toFixed(0)}`,
      change: "+3.1%",
      trend: "up" as const,
      icon: TrendingUp,
    },
    {
      title: "Tasa de Conversión",
      value: `${conversionRate.toFixed(1)}%`,
      change: "+0.5%",
      trend: "up" as const,
      icon: Target,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center text-xs text-green-500">
                <TrendingUp className="mr-1 h-3 w-3" />
                <span>{metric.change}</span>
                <span className="ml-1 text-muted-foreground">vs mes anterior</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
