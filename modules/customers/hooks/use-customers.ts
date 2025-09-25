"use client"

import { useState, useEffect, useMemo } from "react"
import mockData from "@/data/mock-data.json"
import type { User } from "@/shared/types"

export function useCustomers() {
  const [customers, setCustomers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [planFilter, setPlanFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    // Simulate API call
    setCustomers(mockData.users as User[])
  }, [])

  // Filter customers
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPlan = planFilter === "all" || customer.plan === planFilter
      const matchesStatus = statusFilter === "all" || customer.status === statusFilter

      return matchesSearch && matchesPlan && matchesStatus
    })
  }, [customers, searchTerm, planFilter, statusFilter])

  // Paginate customers
  const paginatedCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredCustomers.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredCustomers, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage)

  const addCustomer = (newCustomer: Partial<User>) => {
    const customer: User = {
      id: newCustomer.id || Date.now().toString(),
      name: newCustomer.name || "",
      email: newCustomer.email || "",
      plan: newCustomer.plan || "Free",
      status: newCustomer.status || "active",
      createdAt: newCustomer.createdAt || new Date().toISOString().split("T")[0],
    }
    setCustomers((prev) => [...prev, customer])
  }

  const updateCustomer = (updatedCustomer: Partial<User>) => {
    setCustomers((prev) =>
      prev.map((customer) => (customer.id === updatedCustomer.id ? { ...customer, ...updatedCustomer } : customer)),
    )
  }

  const deleteCustomer = (customerId: string) => {
    setCustomers((prev) => prev.filter((customer) => customer.id !== customerId))
  }

  return {
    customers: paginatedCustomers,
    totalCustomers: filteredCustomers.length,
    searchTerm,
    setSearchTerm,
    planFilter,
    setPlanFilter,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  }
}
