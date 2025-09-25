"use client"

import { DashboardLayout } from "@/shared/components/dashboard-layout"
import { SalesMetrics } from "@/modules/sales/components/sales-metrics"
import { MonthlyRevenueChart } from "@/modules/sales/components/monthly-revenue-chart"
import { ProductRanking } from "@/modules/sales/components/product-ranking"
import { SalesByCategory } from "@/modules/sales/components/sales-by-category"
import { SalesTable } from "@/modules/sales/components/sales-table"
import { useSalesData } from "@/modules/sales/hooks/use-sales-data"

export default function SalesPage() {
  const { products, orders, monthlyRevenue } = useSalesData()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Ventas</h1>
          <p className="text-muted-foreground text-pretty">Gestiona y analiza las ventas de tu tienda.</p>
        </div>

        <SalesMetrics products={products} orders={orders} />

        <div className="grid gap-6 lg:grid-cols-2">
          <MonthlyRevenueChart data={monthlyRevenue} />
          <SalesByCategory products={products} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ProductRanking products={products} />
          <div className="space-y-6">
            <SalesTable products={products} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
