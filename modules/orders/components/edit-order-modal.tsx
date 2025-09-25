"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Order } from "@/shared/types"

interface EditOrderModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  order: Order | null
  onSave: (orderId: string, status: Order["status"]) => void
}

export function EditOrderModal({ open, onOpenChange, order, onSave }: EditOrderModalProps) {
  const [status, setStatus] = useState<Order["status"]>("pending")

  useEffect(() => {
    if (order) {
      setStatus(order.status)
    }
  }, [order])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (order) {
      onSave(order.id, status)
      onOpenChange(false)
    }
  }

  if (!order) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Estado del Pedido</DialogTitle>
          <DialogDescription>Modifica el estado del pedido {order.id}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Información del Pedido</h4>
              <div className="text-sm text-muted-foreground">
                <p>Cliente: {order.customerName}</p>
                <p>Producto: {order.productName}</p>
                <p>Monto: ${order.amount.toLocaleString()}</p>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Nuevo Estado</Label>
              <Select value={status} onValueChange={(value: Order["status"]) => setStatus(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pendiente</SelectItem>
                  <SelectItem value="paid">Pagado</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar Cambios</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
