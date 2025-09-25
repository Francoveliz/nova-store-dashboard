"use client"

import { CardContent } from "@/components/ui/card"

import { CardDescription } from "@/components/ui/card"

import { CardTitle } from "@/components/ui/card"

import { CardHeader } from "@/components/ui/card"

import { Card } from "@/components/ui/card"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/shared/types"

interface SalesTableProps {
  products: Product[]
}

export function SalesTable({ products }: SalesTableProps) {
  const sortedProducts = [...products].sort((a, b) => b.sales - a.sales)

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: "Agotado", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300" }
    if (stock < 20)
      return { text: "Stock Bajo", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300" }
    return { text: "En Stock", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detalle de Ventas por Producto</CardTitle>
        <CardDescription>Información completa de ventas y stock</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Ventas</TableHead>
                <TableHead>Ingresos</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedProducts.map((product) => {
                const revenue = product.sales * product.price
                const stockStatus = getStockStatus(product.stock)
                return (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell>${product.price.toLocaleString()}</TableCell>
                    <TableCell className="font-medium">{product.sales}</TableCell>
                    <TableCell className="font-medium">${revenue.toLocaleString()}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      <Badge className={stockStatus.color}>{stockStatus.text}</Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
