"use client";

import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
    MoreHorizontal,
    Truck,
    Phone,
    Mail,
    Box,
    Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { Supplier } from "@/lib/mock-data";

interface SupplierListProps {
    data: Supplier[];
    onAdd: () => void;
    onEdit: (supplier: Supplier) => void;
    onDelete: (id: string) => void;
}

export function SupplierList({ data, onAdd, onEdit, onDelete }: SupplierListProps) {
    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Button onClick={onAdd} variant="outline" className="border-dashed">
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter un fournisseur
                </Button>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nom Commercial</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Contacts</TableHead>
                            <TableHead>Conditions</TableHead>
                            <TableHead>Statut</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    Aucun fournisseur enregistré.
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.map((item) => (
                                <TableRow key={item.id} className="hover:bg-muted/50">
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                                                <Truck className="h-4 w-4" />
                                            </div>
                                            {item.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="capitalize text-muted-foreground text-sm">
                                        {item.type}
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1 text-sm">
                                            {item.contactInfo.contactPerson && (
                                                <div className="font-medium text-slate-700">{item.contactInfo.contactPerson}</div>
                                            )}
                                            {item.contactInfo.email && (
                                                <div className="flex items-center text-muted-foreground">
                                                    <Mail className="h-3 w-3 mr-1" /> {item.contactInfo.email}
                                                </div>
                                            )}
                                            {item.contactInfo.phone && (
                                                <div className="flex items-center text-muted-foreground">
                                                    <Phone className="h-3 w-3 mr-1" /> {item.contactInfo.phone}
                                                </div>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm text-slate-600">
                                            {item.conditions?.minOrder ? (
                                                <Badge variant="outline" className="mr-2">Min: {item.conditions.minOrder}€</Badge>
                                            ) : null}
                                            {item.conditions?.deliveryDays && item.conditions.deliveryDays.length > 0 && (
                                                <span className="text-xs text-muted-foreground">
                                                    Livraison: {item.conditions.deliveryDays.join(", ")}
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'active' ? 'default' : 'secondary'} className={item.status === 'active' ? "bg-green-600 hover:bg-green-700" : ""}>
                                            {item.status === 'active' ? 'Actif' : 'Inactif'}
                                        </Badge>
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
                                                <DropdownMenuItem onClick={() => onEdit(item)}>Modifier</DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600" onClick={() => onDelete(item.id)}>Supprimer</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
