"use client";

import { useState } from "react";
import { Rental, MOCK_RENTALS } from "@/lib/mock-data";
import { RentalList } from "@/components/rentals/rental-list";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { RentalDrawer } from "@/components/rentals/rental-drawer";
import { CreateRentalDialog } from "@/components/rentals/create-rental-dialog";

export default function RentalsPage() {
    const [rentals, setRentals] = useState<Rental[]>(MOCK_RENTALS);
    const [selectedRental, setSelectedRental] = useState<Rental | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [editingRental, setEditingRental] = useState<Rental | undefined>(undefined);

    const handleOpenDrawer = (rental: Rental) => {
        setSelectedRental(rental);
        setIsDrawerOpen(true);
    };

    const handleEdit = (rental: Rental) => {
        setEditingRental(rental);
        setIsCreateDialogOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm("Supprimer cette location ?")) {
            setRentals(prev => prev.filter(r => r.id !== id));
            if (selectedRental?.id === id) setIsDrawerOpen(false);
        }
    };

    const handleCreateOrUpdate = (data: any) => {
        if (editingRental) {
            setRentals(prev => prev.map(r => r.id === editingRental.id ? {
                ...r,
                ...data,
                startDate: data.startDate.toISOString(), // Convert back to string
            } : r));
        } else {
            const newRental: Rental = {
                id: `r${Date.now()}`,
                spaceId: "pharma-t9",
                status: "active",
                attachments: [],
                comments: [],
                occurrences: [],
                createdAt: new Date().toISOString(),
                ...data,
                startDate: data.startDate.toISOString(),
            };
            setRentals(prev => [newRental, ...prev]);
        }
        setEditingRental(undefined);
        setIsCreateDialogOpen(false);
    };

    return (
        <div className="h-full flex flex-col p-8 max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Locations Matériel</h1>
                    <p className="text-muted-foreground">Suivi des locations, contrats et facturation récurrente.</p>
                </div>
                <Button onClick={() => { setEditingRental(undefined); setIsCreateDialogOpen(true); }}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nouvelle Location
                </Button>
            </div>

            <div className="bg-white p-1 rounded-lg border shadow-sm w-full">
                <RentalList
                    data={rentals}
                    onOpenDrawer={handleOpenDrawer}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>

            <RentalDrawer
                open={isDrawerOpen}
                onOpenChange={setIsDrawerOpen}
                rental={selectedRental}
            />

            <CreateRentalDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                initialData={editingRental}
                onSubmit={handleCreateOrUpdate}
            />
        </div>
    );
}
