"use client"

import { useState, useEffect } from "react"
import mockData from "@/data/mock-data.json"
import type { User, Product, Order } from "@/shared/types"

export function useOverviewData() {
  const [data, setData] = useState({
    users: [] as User[],
    products: [] as Product[],
    orders: [] as Order[],
    metrics: mockData.metrics,
    salesData: mockData.salesData,
  })

  useEffect(() => {
    // Simulate API call
    setData({
      users: mockData.users as User[],
      products: mockData.products as Product[],
      orders: mockData.orders as Order[],
      metrics: mockData.metrics,
      salesData: mockData.salesData,
    })
  }, [])

  // Process data for charts
  const topProducts = data.products
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5)
    .map((product) => ({
      name: product.name.length > 15 ? product.name.substring(0, 15) + "..." : product.name,
      sales: product.sales,
    }))

  const customerDistribution = [
    {
      name: "Free",
      value: data.users.filter((u) => u.plan === "Free").length,
      color: "hsl(var(--chart-3))",
    },
    {
      name: "Pro",
      value: data.users.filter((u) => u.plan === "Pro").length,
      color: "hsl(var(--chart-4))",
    },
    {
      name: "Premium",
      value: data.users.filter((u) => u.plan === "Premium").length,
      color: "hsl(var(--chart-5))",
    },
  ]

  return {
    ...data,
    topProducts,
    customerDistribution,
  }
}
