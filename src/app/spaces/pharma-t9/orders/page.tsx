"use client";

import { useState } from "react";
import { OrderList } from "@/components/orders/order-list";
import { OrderDrawer } from "@/components/orders/order-drawer";
import { CreateOrderDialog } from "@/components/orders/create-order-dialog";
import { CreateSupplierDialog } from "@/components/orders/create-supplier-dialog";
import { Order, Supplier } from "@/lib/mock-data";
import { useData } from "@/providers/data-provider";

export default function OrdersPage() {
    // Data State (From Provider)
    const { orders, suppliers, addOrder, updateOrder, deleteOrder, addSupplier, updateSupplier, deleteSupplier } = useData();

    // UI State
    const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false);
    const [isCreateOrderDialogOpen, setIsCreateOrderDialogOpen] = useState(false);
    const [isCreateSupplierDialogOpen, setIsCreateSupplierDialogOpen] = useState(false);

    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [editingOrder, setEditingOrder] = useState<Order | undefined>(undefined);
    const [editingSupplier, setEditingSupplier] = useState<Supplier | undefined>(undefined);

    // Handlers for Orders
    const handleOpenOrderDrawer = (order: Order) => {
        setSelectedOrder(order);
        setIsOrderDrawerOpen(true);
    };

    const handleCreateOrder = (data: any) => {
        const newOrder: Order = {
            id: `o${Date.now()}`,
            spaceId: "pharma-t9",
            supplierId: data.supplierId,
            status: "transmitted",
            priority: data.priority,
            transmissionDate: data.transmissionDate.toISOString(),
            expectedDeliveryDate: data.expectedDeliveryDate?.toISOString(),
            totalAmount: data.totalAmount,
            reference: data.reference,
            attachments: [],
            comments: [],
            createdAt: new Date().toISOString(),
        };
        addOrder(newOrder);
    };

    const handleEditOrder = (order: Order) => {
        setEditingOrder(order);
        setIsCreateOrderDialogOpen(true);
    };

    const handleUpdateOrder = (data: any) => {
        if (!editingOrder) {
            handleCreateOrder(data);
            return;
        }

        const updated: Order = {
            ...editingOrder,
            supplierId: data.supplierId,
            priority: data.priority,
            transmissionDate: data.transmissionDate.toISOString(),
            expectedDeliveryDate: data.expectedDeliveryDate?.toISOString(),
            totalAmount: data.totalAmount,
            reference: data.reference,
        };

        updateOrder(updated);
        if (selectedOrder?.id === updated.id) setSelectedOrder(updated);
        setEditingOrder(undefined);
    };

    const handleDeleteOrder = (id: string) => {
        if (confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) {
            deleteOrder(id);
            if (selectedOrder?.id === id) setIsOrderDrawerOpen(false);
        }
    };

    const handleUpdateOrderStatus = (id: string, status: Order["status"]) => {
        const orderToUpdate = orders.find(o => o.id === id);
        if (!orderToUpdate) return;

        const updated: Order = {
            ...orderToUpdate,
            status,
            receivedDate: status === 'received' ? new Date().toISOString() : orderToUpdate.receivedDate
        };

        updateOrder(updated);
        if (selectedOrder?.id === id) setSelectedOrder(updated);
    };

    const handleAssignOrder = (id: string, userId: string, date: Date) => {
        const orderToUpdate = orders.find(o => o.id === id);
        if (!orderToUpdate) return;

        const updated: Order = {
            ...orderToUpdate,
            assignedToUserId: userId,
            dueDate: date.toISOString(),
        };
        updateOrder(updated);
        if (selectedOrder?.id === id) setSelectedOrder(updated);
    };

    const handleAddOrderComment = (id: string, content: string) => {
        const orderToUpdate = orders.find(o => o.id === id);
        if (!orderToUpdate) return;

        const newComment = {
            id: Date.now().toString(),
            authorId: "current-user",
            content,
            createdAt: new Date().toISOString(),
        };

        const updated: Order = { ...orderToUpdate, comments: [...orderToUpdate.comments, newComment] };
        updateOrder(updated);
        if (selectedOrder?.id === id) setSelectedOrder(updated);
    };

    // Handlers for Suppliers
    const handleAddSupplier = () => {
        setEditingSupplier(undefined);
        setIsCreateSupplierDialogOpen(true);
    };

    const handleEditSupplier = (supplier: Supplier) => {
        setEditingSupplier(supplier);
        setIsCreateSupplierDialogOpen(true);
    };

    const handleSaveSupplier = (data: any) => {
        if (editingSupplier) {
            const updated: Supplier = {
                ...editingSupplier,
                name: data.name,
                type: data.type,
                contactInfo: {
                    contactPerson: data.contactPerson,
                    email: data.email,
                    phone: data.phone,
                },
                conditions: {
                    minOrder: data.minOrder,
                    deliveryDays: data.deliveryDays,
                }
            };
            updateSupplier(updated);
        } else {
            const newSupplier: Supplier = {
                id: `s${Date.now()}`,
                spaceId: "pharma-t9",
                name: data.name,
                type: data.type,
                status: 'active',
                contactInfo: {
                    contactPerson: data.contactPerson,
                    email: data.email,
                    phone: data.phone,
                },
                conditions: {
                    minOrder: data.minOrder,
                    deliveryDays: data.deliveryDays,
                }
            };
            addSupplier(newSupplier);
        }
        setIsCreateSupplierDialogOpen(false);
        setEditingSupplier(undefined);
    };

    const handleDeleteSupplier = (id: string) => {
        if (confirm("Supprimer ce fournisseur ?")) {
            deleteSupplier(id);
        }
    };

    return (
        <div className="h-full flex flex-col p-8 max-w-7xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">Classeur Commandes</h1>
                <p className="text-muted-foreground">Gestion des approvisionnements et litiges fournisseurs.</p>
            </div>

            <div className="bg-white p-1 rounded-lg border shadow-sm w-full">
                <OrderList
                    data={orders}
                    suppliers={suppliers}
                    onOpenDrawer={handleOpenOrderDrawer}

                    onAddOrder={() => { setEditingOrder(undefined); setIsCreateOrderDialogOpen(true); }}
                    onEditOrder={handleEditOrder}
                    onDeleteOrder={handleDeleteOrder}

                    onAddSupplier={handleAddSupplier}
                    onEditSupplier={handleEditSupplier}
                    onDeleteSupplier={handleDeleteSupplier}
                />
            </div>

            <OrderDrawer
                order={selectedOrder}
                open={isOrderDrawerOpen}
                onOpenChange={setIsOrderDrawerOpen}
                onAddComment={handleAddOrderComment}
                onUpdateStatus={handleUpdateOrderStatus}
                onAssign={handleAssignOrder}
            />

            <CreateOrderDialog
                open={isCreateOrderDialogOpen}
                onOpenChange={setIsCreateOrderDialogOpen}
                initialData={editingOrder}
                onSubmit={handleUpdateOrder}
            />

            <CreateSupplierDialog
                open={isCreateSupplierDialogOpen}
                onOpenChange={setIsCreateSupplierDialogOpen}
                initialData={editingSupplier}
                onSubmit={handleSaveSupplier}
            />
        </div>
    );
}
