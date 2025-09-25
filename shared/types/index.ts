export interface User {
  id: string
  name: string
  email: string
  plan: "Free" | "Pro" | "Premium"
  status: "active" | "inactive"
  createdAt: string
  avatar?: string
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
  stock: number
  sales: number
  image?: string
}

export interface Order {
  id: string
  customerId: string
  customerName: string
  productId: string
  productName: string
  amount: number
  status: "paid" | "pending" | "cancelled"
  date: string
}

export interface MetricCard {
  title: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
  icon: string
}

export interface ChartData {
  name: string
  value: number
  [key: string]: any
}
