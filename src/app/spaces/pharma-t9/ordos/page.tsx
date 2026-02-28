"use client";

import { useState } from "react";
import { Pill, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrescriptionList } from "@/components/prescriptions/prescription-list";
import { PrescriptionDrawer } from "@/components/prescriptions/prescription-drawer";
import { CreatePrescriptionDialog } from "@/components/prescriptions/create-prescription-dialog";
import { MOCK_PRESCRIPTIONS, Prescription } from "@/lib/mock-data";
import { toast } from "sonner";

export default function OrdosPage() {
    const [prescriptions, setPrescriptions] = useState<Prescription[]>(MOCK_PRESCRIPTIONS);
    const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
    const [editingPrescription, setEditingPrescription] = useState<Prescription | undefined>(undefined);

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const handleOpenDrawer = (prescription: Prescription) => {
        setSelectedPrescription(prescription);
        setIsDrawerOpen(true);
    };

    const handleCreate = (data: any) => {
        const newPrescription: Prescription = {
            id: Date.now().toString(),
            spaceId: "pharma-t9",
            patientName: data.patientName,
            status: "pending",
            priority: data.priority,
            source: data.source,
            executionDate: data.executionDate ? data.executionDate.toISOString() : undefined,
            attachments: [],
            comments: [],
            assigneeIds: data.assignedTo ? [data.assignedTo] : [],
            createdAt: new Date().toISOString()
        };
        setPrescriptions(prev => [newPrescription, ...prev]);
        toast.success("Ordonnance créée avec succès");
    };

    const handleEdit = (prescription: Prescription) => {
        setEditingPrescription(prescription);
        setIsCreateOpen(true);
    };

    const handleUpdate = (data: any) => {
        if (!editingPrescription) {
            handleCreate(data);
            return;
        }

        setPrescriptions(prev => prev.map(p =>
            p.id === editingPrescription.id
                ? {
                    ...p,
                    ...data,
                    executionDate: data.executionDate?.toISOString(),
                    assigneeIds: data.assignedTo ? [data.assignedTo] : []
                }
                : p
        ));
        toast.success("Ordonnance modifiée");
        setEditingPrescription(undefined);
    };

    const handleDelete = (id: string) => {
        setPrescriptions(prev => prev.filter(p => p.id !== id));
        toast.success("Ordonnance supprimée");
    };

    const handleAddComment = (prescriptionId: string, content: string) => {
        const newComment = {
            id: Date.now().toString(),
            authorId: "current-user",
            content: content,
            createdAt: new Date().toISOString()
        };

        setPrescriptions(prev => prev.map(p => {
            if (p.id === prescriptionId) {
                const updated = { ...p, comments: [...p.comments, newComment] };
                // Update selected prescription if it's the one open to reflect changes immediately in UI
                if (selectedPrescription?.id === prescriptionId) {
                    setSelectedPrescription(updated);
                }
                return updated;
            }
            return p;
        }));
    };

    return (
        <div className="h-full flex flex-col space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                        <Pill className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Classeur Ordonnances</h1>
                        <p className="text-sm text-muted-foreground">Gestion des flux et litiges</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                        <Filter className="mr-2 h-4 w-4" />
                        Filtres
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
                <PrescriptionList
                    data={prescriptions}
                    onOpenDrawer={handleOpenDrawer}
                    onAdd={() => { setEditingPrescription(undefined); setIsCreateOpen(true); }}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>

            {/* Detail Drawer */}
            <PrescriptionDrawer
                prescription={selectedPrescription}
                open={isDrawerOpen}
                onOpenChange={setIsDrawerOpen}
                onAddComment={handleAddComment}
            />

            {/* Create/Edit Dialog */}
            <CreatePrescriptionDialog
                open={isCreateOpen}
                onOpenChange={(open) => {
                    setIsCreateOpen(open);
                    if (!open) setEditingPrescription(undefined);
                }}
                initialData={editingPrescription}
                onSubmit={handleUpdate}
            />
        </div>
    );
}
