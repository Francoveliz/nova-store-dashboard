"use client"

import { useState } from "react"
import { DashboardLayout } from "@/shared/components/dashboard-layout"
import { CustomersTable } from "@/modules/customers/components/customers-table"
import { CustomersFilters } from "@/modules/customers/components/customers-filters"
import { CustomersPagination } from "@/modules/customers/components/customers-pagination"
import { CustomerFormModal } from "@/modules/customers/components/customer-form-modal"
import { DeleteCustomerModal } from "@/modules/customers/components/delete-customer-modal"
import { useCustomers } from "@/modules/customers/hooks/use-customers"
import type { User } from "@/shared/types"

export default function CustomersPage() {
  const {
    customers,
    totalCustomers,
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
  } = useCustomers()

  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null)

  const handleAddCustomer = () => {
    setSelectedCustomer(null)
    setIsFormModalOpen(true)
  }

  const handleEditCustomer = (customer: User) => {
    setSelectedCustomer(customer)
    setIsFormModalOpen(true)
  }

  const handleDeleteCustomer = (customer: User) => {
    setSelectedCustomer(customer)
    setIsDeleteModalOpen(true)
  }

  const handleSaveCustomer = (customerData: Partial<User>) => {
    if (selectedCustomer) {
      updateCustomer({ ...customerData, id: selectedCustomer.id })
    } else {
      addCustomer(customerData)
    }
  }

  const handleConfirmDelete = () => {
    if (selectedCustomer) {
      deleteCustomer(selectedCustomer.id)
      setIsDeleteModalOpen(false)
      setSelectedCustomer(null)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Clientes</h1>
          <p className="text-muted-foreground text-pretty">Administra tu base de clientes y sus datos.</p>
        </div>

        <CustomersFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          planFilter={planFilter}
          onPlanFilterChange={setPlanFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onAddCustomer={handleAddCustomer}
        />

        <CustomersTable customers={customers} onEdit={handleEditCustomer} onDelete={handleDeleteCustomer} />

        {totalPages > 1 && (
          <CustomersPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={totalCustomers}
            itemsPerPage={itemsPerPage}
          />
        )}

        <CustomerFormModal
          open={isFormModalOpen}
          onOpenChange={setIsFormModalOpen}
          customer={selectedCustomer}
          onSave={handleSaveCustomer}
        />

        <DeleteCustomerModal
          open={isDeleteModalOpen}
          onOpenChange={setIsDeleteModalOpen}
          customer={selectedCustomer}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </DashboardLayout>
  )
}
