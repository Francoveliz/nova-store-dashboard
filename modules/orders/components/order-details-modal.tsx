"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Order } from "@/shared/types"

interface OrderDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  order: Order | null
}

export function OrderDetailsModal({ open, onOpenChange, order }: OrderDetailsModalProps) {
  if (!order) return null

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "paid":
        return "Pagado"
      case "pending":
        return "Pendiente"
      case "cancelled":
        return "Cancelado"
      default:
        return status
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Detalles del Pedido</DialogTitle>
          <DialogDescription>Información completa del pedido {order.id}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">ID del Pedido</h4>
              <p className="font-mono text-sm">{order.id}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Estado</h4>
              <Badge className={getStatusColor(order.status)}>{getStatusText(order.status)}</Badge>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Información del Cliente</h4>
            <div className="space-y-1">
              <p className="font-medium">{order.customerName}</p>
              <p className="text-sm text-muted-foreground">ID: {order.customerId}</p>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Información del Producto</h4>
            <div className="space-y-1">
              <p className="font-medium">{order.productName}</p>
              <p className="text-sm text-muted-foreground">ID: {order.productId}</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Monto Total</h4>
              <p className="text-2xl font-bold">${order.amount.toLocaleString()}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Fecha del Pedido</h4>
              <p className="font-medium">{new Date(order.date).toLocaleDateString("es-ES")}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
