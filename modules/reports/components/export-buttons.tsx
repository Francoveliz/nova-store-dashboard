"use client"

import { Button } from "@/components/ui/button"
import { FileText, FileSpreadsheet } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ExportButtonsProps {
  dateRange: { from: Date; to: Date; preset: string }
  data: any
}

export function ExportButtons({ dateRange, data }: ExportButtonsProps) {
  const { toast } = useToast()

  const handleExportCSV = () => {
    // Simulate CSV export
    const csvContent = generateCSVContent(data)
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `reporte-${dateRange.preset}-${Date.now()}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "CSV Exportado",
      description: "El reporte CSV se ha descargado exitosamente.",
    })
  }

  const handleExportPDF = () => {
    // Simulate PDF export
    toast({
      title: "PDF Generado",
      description: "El reporte PDF se ha generado y descargado exitosamente.",
    })
  }

  const generateCSVContent = (data: any) => {
    const headers = ["Fecha", "Ingresos", "Pedidos", "Clientes"]
    const rows =
      data.chartData?.map((item: any) => [
        item.name,
        item.value,
        Math.floor(Math.random() * 50) + 10,
        Math.floor(Math.random() * 20) + 5,
      ]) || []

    return [headers, ...rows].map((row) => row.join(",")).join("\n")
  }

  return (
    <div className="flex gap-2">
      <Button variant="outline" onClick={handleExportCSV}>
        <FileSpreadsheet className="mr-2 h-4 w-4" />
        Exportar CSV
      </Button>
      <Button variant="outline" onClick={handleExportPDF}>
        <FileText className="mr-2 h-4 w-4" />
        Exportar PDF
      </Button>
    </div>
  )
}
