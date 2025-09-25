"use client"

import { useState } from "react"
import { DashboardLayout } from "@/shared/components/dashboard-layout"
import { OrdersTable } from "@/modules/orders/components/orders-table"
import { OrdersFilters } from "@/modules/orders/components/orders-filters"
import { OrdersSummary } from "@/modules/orders/components/orders-summary"
import { OrderDetailsModal } from "@/modules/orders/components/order-details-modal"
import { EditOrderModal } from "@/modules/orders/components/edit-order-modal"
import { useOrders } from "@/modules/orders/hooks/use-orders"
import type { Order } from "@/shared/types"

export default function OrdersPage() {
  const { orders, allOrders, searchTerm, setSearchTerm, statusFilter, setStatusFilter, updateOrderStatus } = useOrders()

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order)
    setIsDetailsModalOpen(true)
  }

  const handleEditOrder = (order: Order) => {
    setSelectedOrder(order)
    setIsEditModalOpen(true)
  }

  const handleSaveOrderStatus = (orderId: string, status: Order["status"]) => {
    updateOrderStatus(orderId, status)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Pedidos</h1>
          <p className="text-muted-foreground text-pretty">Revisa y gestiona todos los pedidos de tu tienda.</p>
        </div>

        <OrdersSummary orders={allOrders} />

        <OrdersFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        <OrdersTable orders={orders} onViewOrder={handleViewOrder} onEditOrder={handleEditOrder} />

        <OrderDetailsModal open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen} order={selectedOrder} />

        <EditOrderModal
          open={isEditModalOpen}
          onOpenChange={setIsEditModalOpen}
          order={selectedOrder}
          onSave={handleSaveOrderStatus}
        />
      </div>
    </DashboardLayout>
  )
}
