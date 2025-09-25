"use client"

import { useState, useEffect } from "react"
import mockData from "@/data/mock-data.json"

export function useReportsData(dateRange: { from: Date; to: Date; preset: string }) {
  const [data, setData] = useState({
    summary: {
      totalRevenue: 0,
      totalOrders: 0,
      totalCustomers: 0,
      totalProducts: 0,
      revenueChange: 0,
      ordersChange: 0,
      customersChange: 0,
      productsChange: 0,
    },
    chartData: [] as Array<{ name: string; value: number }>,
  })

  useEffect(() => {
    // Simulate API call with date range filtering
    const generateDataForRange = () => {
      const { preset } = dateRange
      let chartData: Array<{ name: string; value: number }> = []
      let summary = {
        totalRevenue: 0,
        totalOrders: 0,
        totalCustomers: 0,
        totalProducts: 0,
        revenueChange: 0,
        ordersChange: 0,
        customersChange: 0,
        productsChange: 0,
      }

      switch (preset) {
        case "last-week":
          chartData = Array.from({ length: 7 }, (_, i) => ({
            name: `Día ${i + 1}`,
            value: Math.floor(Math.random() * 5000) + 2000,
          }))
          summary = {
            totalRevenue: 28500,
            totalOrders: 45,
            totalCustomers: 32,
            totalProducts: 156,
            revenueChange: 8.2,
            ordersChange: 12.5,
            customersChange: 5.1,
            productsChange: 15.3,
          }
          break
        case "last-month":
          chartData = Array.from({ length: 30 }, (_, i) => ({
            name: `${i + 1}`,
            value: Math.floor(Math.random() * 8000) + 3000,
          }))
          summary = {
            totalRevenue: 125400,
            totalOrders: 234,
            totalCustomers: 156,
            totalProducts: 892,
            revenueChange: 12.5,
            ordersChange: 8.7,
            customersChange: 15.2,
            productsChange: 22.1,
          }
          break
        case "last-quarter":
          chartData = Array.from({ length: 12 }, (_, i) => ({
            name: `Sem ${i + 1}`,
            value: Math.floor(Math.random() * 25000) + 15000,
          }))
          summary = {
            totalRevenue: 385200,
            totalOrders: 756,
            totalCustomers: 423,
            totalProducts: 2341,
            revenueChange: 18.3,
            ordersChange: 14.6,
            customersChange: 25.8,
            productsChange: 31.2,
          }
          break
        case "last-year":
          chartData = Array.from({ length: 12 }, (_, i) => ({
            name: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i],
            value: Math.floor(Math.random() * 50000) + 30000,
          }))
          summary = {
            totalRevenue: 1250000,
            totalOrders: 2845,
            totalCustomers: 1234,
            totalProducts: 8956,
            revenueChange: 24.7,
            ordersChange: 19.3,
            customersChange: 32.1,
            productsChange: 28.9,
          }
          break
        default:
          chartData = mockData.salesData.map((item) => ({
            name: item.day,
            value: item.sales,
          }))
          summary = {
            totalRevenue: mockData.metrics.monthlyRevenue,
            totalOrders: mockData.orders.length,
            totalCustomers: mockData.users.length,
            totalProducts: mockData.products.reduce((sum, p) => sum + p.sales, 0),
            revenueChange: 12.5,
            ordersChange: 8.7,
            customersChange: 15.2,
            productsChange: 22.1,
          }
      }

      setData({ summary, chartData })
    }

    generateDataForRange()
  }, [dateRange])

  return data
}
