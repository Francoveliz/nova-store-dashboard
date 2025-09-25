"use client"

import { useState, useEffect } from "react"
import mockData from "@/data/mock-data.json"
import type { Product, Order } from "@/shared/types"

export function useSalesData() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    // Simulate API call
    setProducts(mockData.products as Product[])
    setOrders(mockData.orders as Order[])
  }, [])

  // Generate monthly revenue data
  const monthlyRevenue = [
    { month: "Ene", revenue: 45000 },
    { month: "Feb", revenue: 52000 },
    { month: "Mar", revenue: 48000 },
    { month: "Abr", revenue: 61000 },
    { month: "May", revenue: 55000 },
    { month: "Jun", revenue: 67000 },
    { month: "Jul", revenue: 72000 },
    { month: "Ago", revenue: 69000 },
    { month: "Sep", revenue: 78000 },
    { month: "Oct", revenue: 85000 },
    { month: "Nov", revenue: 92000 },
    { month: "Dic", revenue: 125400 },
  ]

  return {
    products,
    orders,
    monthlyRevenue,
  }
}
