"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import type { Order } from "@/shared/types"

const chartConfig = {
  paid: {
    label: "Pagados",
    color: "var(--chart-1)",
  },
  pending: {
    label: "Pendientes",
    color: "var(--chart-2)",
  },
  cancelled: {
    label: "Cancelados",
    color: "var(--chart-3)",
  },
}

interface OrdersSummaryProps {
  orders: Order[]
}

export function OrdersSummary({ orders }: OrdersSummaryProps) {
  const summary = orders.reduce(
    (acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    },
    {} as Record<Order["status"], number>,
  )

  const chartData = [
    { status: "Pagados", value: summary.paid || 0, fill: "var(--color-paid)" },
    { status: "Pendientes", value: summary.pending || 0, fill: "var(--color-pending)" },
    { status: "Cancelados", value: summary.cancelled || 0, fill: "var(--color-cancelled)" },
  ]

  const totalOrders = orders.length
  const totalRevenue = orders.filter((o) => o.status === "paid").reduce((sum, o) => sum + o.amount, 0)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Pedidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalOrders}</div>
          <p className="text-xs text-muted-foreground">Todos los pedidos</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pedidos Pagados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summary.paid || 0}</div>
          <p className="text-xs text-muted-foreground">Completados exitosamente</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pedidos Pendientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summary.pending || 0}</div>
          <p className="text-xs text-muted-foreground">Esperando procesamiento</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ingresos Confirmados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">De pedidos pagados</p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle>Resumen de Estados</CardTitle>
          <CardDescription>Distribución de pedidos por estado</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <XAxis dataKey="status" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
