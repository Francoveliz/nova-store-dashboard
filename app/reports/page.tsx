"use client"

import { useState } from "react"
import { DashboardLayout } from "@/shared/components/dashboard-layout"
import { DateRangePicker } from "@/modules/reports/components/date-range-picker"
import { ReportSummary } from "@/modules/reports/components/report-summary"
import { DynamicChart } from "@/modules/reports/components/dynamic-chart"
import { ExportButtons } from "@/modules/reports/components/export-buttons"
import { useReportsData } from "@/modules/reports/hooks/use-reports-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, LineChart } from "lucide-react"

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    to: new Date(),
    preset: "last-month",
  })
  const [chartType, setChartType] = useState<"line" | "bar">("line")

  const data = useReportsData(dateRange)

  const getChartTitle = () => {
    switch (dateRange.preset) {
      case "last-week":
        return "Ingresos por Día (Última Semana)"
      case "last-month":
        return "Ingresos por Día (Último Mes)"
      case "last-quarter":
        return "Ingresos por Semana (Último Trimestre)"
      case "last-year":
        return "Ingresos por Mes (Último Año)"
      default:
        return "Ingresos por Período Personalizado"
    }
  }

  const getChartDescription = () => {
    return `Análisis de ingresos para el período seleccionado`
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Reportes</h1>
          <p className="text-muted-foreground text-pretty">Genera y descarga reportes detallados de tu negocio.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Configuración del Reporte</CardTitle>
            <CardDescription>Selecciona el período y tipo de visualización para tu reporte</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <DateRangePicker onRangeChange={setDateRange} />
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={chartType === "line" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setChartType("line")}
                >
                  <LineChart className="mr-2 h-4 w-4" />
                  Líneas
                </Button>
                <Button
                  variant={chartType === "bar" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setChartType("bar")}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Barras
                </Button>
                <ExportButtons dateRange={dateRange} data={data} />
              </div>
            </div>
          </CardContent>
        </Card>

        <ReportSummary data={data.summary} />

        <DynamicChart
          data={data.chartData}
          title={getChartTitle()}
          description={getChartDescription()}
          type={chartType}
        />

        <Card>
          <CardHeader>
            <CardTitle>Información del Reporte</CardTitle>
            <CardDescription>Detalles sobre el período y los datos analizados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Período Analizado</h4>
                <p className="font-medium">
                  {dateRange.from.toLocaleDateString("es-ES")} - {dateRange.to.toLocaleDateString("es-ES")}
                </p>
                <p className="text-sm text-muted-foreground">
                  {dateRange.preset === "custom"
                    ? "Período personalizado"
                    : dateRange.preset === "last-week"
                      ? "Última semana"
                      : dateRange.preset === "last-month"
                        ? "Último mes"
                        : dateRange.preset === "last-quarter"
                          ? "Último trimestre"
                          : "Último año"}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Puntos de Datos</h4>
                <p className="font-medium">{data.chartData.length} registros</p>
                <p className="text-sm text-muted-foreground">
                  Datos procesados y analizados para el período seleccionado
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
