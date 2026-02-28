"use client";

import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
    MoreHorizontal,
    Paperclip,
    MessageSquare,
    AlertTriangle,
    Calendar as CalendarIcon,
    Truck,
    CheckCircle2,
    Package,
    Store
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Order, MOCK_SUPPLIERS, Supplier } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { SupplierList } from "@/components/orders/supplier-list";
import { CreateOrderDialog } from "./create-order-dialog"; // Assume CreateSupplierDialog will be similar

interface OrderListProps {
    data: Order[];
    suppliers: Supplier[];
    onOpenDrawer: (order: Order) => void;
    onAddOrder: () => void;
    onEditOrder: (order: Order) => void;
    onDeleteOrder: (id: string) => void;
    onAddSupplier: () => void;
    onEditSupplier: (supplier: Supplier) => void;
    onDeleteSupplier: (id: string) => void;
}

export function OrderList({
    data,
    suppliers,
    onOpenDrawer,
    onAddOrder,
    onEditOrder,
    onDeleteOrder,
    onAddSupplier,
    onEditSupplier,
    onDeleteSupplier
}: OrderListProps) {
    const [filter, setFilter] = useState<"transmitted" | "received" | "dispute" | "suppliers">("transmitted");

    const filteredData = data.filter(o => {
        if (filter === "transmitted") return o.status === "transmitted";
        if (filter === "received") return o.status === "received" || o.status === "resolved";
        if (filter === "dispute") return o.status === "dispute";
        return false;
    });

    const getSupplierName = (id: string) => {
        return MOCK_SUPPLIERS.find(s => s.id === id)?.name || "Fournisseur Inconnu";
    };

    const getPriorityColor = (p: string) => {
        switch (p) {
            case "urgent": return "text-red-600 bg-red-50 border-red-200";
            case "high": return "text-orange-600 bg-orange-50 border-orange-200";
            case "medium": return "text-blue-600 bg-blue-50 border-blue-200";
            default: return "text-slate-600 bg-slate-50 border-slate-200";
        }
    };

    return (
        <div className="space-y-4">
            <Tabs defaultValue="transmitted" className="w-full" onValueChange={(v) => setFilter(v as any)}>
                <div className="flex items-center justify-between">
                    <TabsList>
                        <TabsTrigger value="transmitted" className="flex items-center gap-2">
                            <Truck className="h-4 w-4" />
                            Transmises
                            <Badge variant="secondary" className="ml-1 h-5 px-1.5 min-w-5">{data.filter(o => o.status === 'transmitted').length}</Badge>
                        </TabsTrigger>
                        <TabsTrigger value="received" className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Réceptionnées
                            <Badge variant="secondary" className="ml-1 h-5 px-1.5 min-w-5">{data.filter(o => o.status === 'received' || o.status === 'resolved').length}</Badge>
                        </TabsTrigger>
                        <TabsTrigger value="dispute" className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-orange-500" />
                            Litiges
                            <Badge variant="secondary" className="ml-1 h-5 px-1.5 min-w-5">{data.filter(o => o.status === 'dispute').length}</Badge>
                        </TabsTrigger>
                        <TabsTrigger value="suppliers" className="flex items-center gap-2">
                            <Store className="h-4 w-4" />
                            Fournisseurs
                            <Badge variant="secondary" className="ml-1 h-5 px-1.5 min-w-5">{suppliers.length}</Badge>
                        </TabsTrigger>
                    </TabsList>

                    {filter === 'suppliers' ? (
                        <Button onClick={onAddSupplier}>
                            <Store className="mr-2 h-4 w-4" />
                            Nouveau Fournisseur
                        </Button>
                    ) : (
                        <Button onClick={onAddOrder}>
                            <Package className="mr-2 h-4 w-4" />
                            Nouvelle Commande
                        </Button>
                    )}
                </div>

                <div className="mt-4">
                    {filter === 'suppliers' ? (
                        <SupplierList
                            data={suppliers}
                            onAdd={onAddSupplier}
                            onEdit={onEditSupplier}
                            onDelete={onDeleteSupplier}
                        />
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Fournisseur</TableHead>
                                        <TableHead>Date Trans.</TableHead>
                                        <TableHead>Date Prévue</TableHead>
                                        <TableHead>Statut</TableHead>
                                        <TableHead>Priorité</TableHead>
                                        <TableHead className="text-right">Montant</TableHead>
                                        <TableHead className="w-[50px]"></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredData.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={7} className="h-24 text-center">
                                                Aucune commande dans cette section.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredData.map((item) => (
                                            <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50" onClick={() => onOpenDrawer(item)}>
                                                <TableCell className="font-medium">
                                                    {getSupplierName(item.supplierId)}
                                                    {item.reference && (
                                                        <span className="block text-xs text-muted-foreground font-normal">
                                                            Ref: {item.reference}
                                                        </span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    {format(new Date(item.transmissionDate), "d MMM yyyy", { locale: fr })}
                                                </TableCell>
                                                <TableCell>
                                                    {item.expectedDeliveryDate ? (
                                                        <div className="flex items-center text-sm text-slate-600">
                                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                                            {format(new Date(item.expectedDeliveryDate), "d MMM", { locale: fr })}
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted-foreground text-xs italic">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={
                                                        item.status === 'dispute' ? 'destructive' :
                                                            item.status === 'received' ? 'secondary' : 'outline'
                                                    } className="capitalize">
                                                        {item.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {item.priority && (
                                                        <Badge variant="outline" className={cn("border font-normal capitalize", getPriorityColor(item.priority))}>
                                                            {item.priority}
                                                        </Badge>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-right font-medium">
                                                    {item.totalAmount ? `${item.totalAmount.toFixed(2)} €` : "-"}
                                                </TableCell>
                                                <TableCell>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <span className="sr-only">Open menu</span>
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem onClick={() => onOpenDrawer(item)}>Ouvrir le détail</DropdownMenuItem>
                                                            <DropdownMenuItem onClick={() => onEditOrder(item)}>Modifier</DropdownMenuItem>
                                                            <DropdownMenuItem className="text-red-600" onClick={() => onDeleteOrder(item.id)}>Supprimer</DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </div>
            </Tabs>
        </div>
    );
}
