"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Medal, Award, Trophy } from "lucide-react"
import type { Product } from "@/shared/types"

interface ProductRankingProps {
  products: Product[]
}

export function ProductRanking({ products }: ProductRankingProps) {
  const sortedProducts = [...products].sort((a, b) => b.sales - a.sales)

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 1:
        return <Award className="h-5 w-5 text-gray-400" />
      case 2:
        return <Medal className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{index + 1}</span>
    }
  }

  const getRevenueFromSales = (product: Product) => {
    return product.sales * product.price
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ranking de Productos</CardTitle>
        <CardDescription>Los productos más vendidos ordenados por número de ventas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedProducts.map((product, index) => (
            <div key={product.id} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8">{getRankIcon(index)}</div>
                <div>
                  <h4 className="font-medium">{product.name}</h4>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{product.sales} ventas</Badge>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
                <p className="text-sm text-muted-foreground">
                  ${getRevenueFromSales(product).toLocaleString()} ingresos
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
