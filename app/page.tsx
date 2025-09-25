import { DashboardLayout } from "@/shared/components/dashboard-layout"
import { MetricCard } from "@/modules/overview/components/metric-card"
import { SalesChart } from "@/modules/overview/components/sales-chart"
import { ProductsChart } from "@/modules/overview/components/products-chart"
import { CustomersChart } from "@/modules/overview/components/customers-chart"
import { RecentOrders } from "@/modules/overview/components/recent-orders"
import { DollarSign, Users, ShoppingCart, TrendingUp } from "lucide-react"
import mockData from "@/data/mock-data.json"

export default function DashboardPage() {
  // Process data for components
  const topProducts = mockData.products
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5)
    .map((product) => ({
      name: product.name.length > 15 ? product.name.substring(0, 15) + "..." : product.name,
      sales: product.sales,
    }))

  const customerDistribution = [
    {
      name: "Free",
      value: mockData.users.filter((u) => u.plan === "Free").length,
      color: "var(--chart-3)",
    },
    {
      name: "Pro",
      value: mockData.users.filter((u) => u.plan === "Pro").length,
      color: "var(--chart-4)",
    },
    {
      name: "Premium",
      value: mockData.users.filter((u) => u.plan === "Premium").length,
      color: "var(--chart-5)",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Dashboard Overview</h1>
          <p className="text-muted-foreground text-pretty">
            Bienvenido al panel de control de Nova Store. Aquí puedes ver un resumen de tu negocio.
          </p>
        </div>

        {/* Metrics Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Ventas del Mes"
            value={`$${mockData.metrics.monthlyRevenue.toLocaleString()}`}
            change="+12.5%"
            trend="up"
            icon={<DollarSign className="h-4 w-4" />}
          />
          <MetricCard
            title="Nuevos Clientes"
            value={mockData.metrics.newCustomers.toString()}
            change="+8.2%"
            trend="up"
            icon={<Users className="h-4 w-4" />}
          />
          <MetricCard
            title="Pedidos Pendientes"
            value={mockData.metrics.pendingOrders.toString()}
            change="-2.1%"
            trend="down"
            icon={<ShoppingCart className="h-4 w-4" />}
          />
          <MetricCard
            title="Tasa de Conversión"
            value={`${mockData.metrics.conversionRate}%`}
            change="+0.3%"
            trend="up"
            icon={<TrendingUp className="h-4 w-4" />}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          <SalesChart data={mockData.salesData} />
          <ProductsChart data={topProducts} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <CustomersChart data={customerDistribution} />
          <RecentOrders orders={mockData.orders} />
        </div>
      </div>
    </DashboardLayout>
  )
}
