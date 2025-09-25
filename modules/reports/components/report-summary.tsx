"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Package } from "lucide-react"

interface ReportSummaryProps {
  data: {
    totalRevenue: number
    totalOrders: number
    totalCustomers: number
    totalProducts: number
    revenueChange: number
    ordersChange: number
    customersChange: number
    productsChange: number
  }
}

export function ReportSummary({ data }: ReportSummaryProps) {
  const metrics = [
    {
      title: "Ingresos Totales",
      value: `$${data.totalRevenue.toLocaleString()}`,
      change: data.revenueChange,
      icon: DollarSign,
    },
    {
      title: "Pedidos Totales",
      value: data.totalOrders.toString(),
      change: data.ordersChange,
      icon: ShoppingCart,
    },
    {
      title: "Clientes Activos",
      value: data.totalCustomers.toString(),
      change: data.customersChange,
      icon: Users,
    },
    {
      title: "Productos Vendidos",
      value: data.totalProducts.toString(),
      change: data.productsChange,
      icon: Package,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        const isPositive = metric.change >= 0
        const TrendIcon = isPositive ? TrendingUp : TrendingDown

        return (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className={`flex items-center text-xs ${isPositive ? "text-green-500" : "text-red-500"}`}>
                <TrendIcon className="mr-1 h-3 w-3" />
                <span>
                  {isPositive ? "+" : ""}
                  {metric.change.toFixed(1)}%
                </span>
                <span className="ml-1 text-muted-foreground">vs período anterior</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
