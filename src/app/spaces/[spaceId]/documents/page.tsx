"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { DocumentsTable } from "@/components/documents/documents-table";
import { DocumentPreviewDialog } from "@/components/documents/document-preview-dialog";
import { MOCK_DOCUMENTS, DocumentFile } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function DocumentsPage() {
    const params = useParams();
    const spaceId = params.spaceId as string;

    // Filter documents by spaceId
    const [documents, setDocuments] = useState<DocumentFile[]>(
        MOCK_DOCUMENTS.filter((doc) => doc.spaceId === spaceId)
    );

    const [previewFile, setPreviewFile] = useState<DocumentFile | null>(null);
    const [previewOpen, setPreviewOpen] = useState(false);

    const handleRename = (id: string, newName: string) => {
        setDocuments((prev) =>
            prev.map((doc) =>
                doc.id === id ? { ...doc, displayName: newName } : doc
            )
        );
        toast.success("Fichier renommé avec succès.");
    };

    const handleDelete = (id: string) => {
        if (confirm("Êtes-vous sûr de vouloir supprimer ce fichier ?")) {
            setDocuments((prev) => prev.filter((doc) => doc.id !== id));
            toast.success("Fichier supprimé.");
        }
    };

    const handlePreview = (file: DocumentFile) => {
        // Update lastOpenedAt logic (Mock)
        const now = new Date().toISOString();
        setDocuments((prev) =>
            prev.map((doc) =>
                doc.id === file.id ? { ...doc, lastOpenedAt: now } : doc
            )
        );

        // Open Dialog
        setPreviewFile(file);
        setPreviewOpen(true);
    };

    const handleAddFile = () => {
        // Mock Upload Logic
        const newFile: DocumentFile = {
            id: `d${Date.now()}`,
            spaceId: spaceId,
            originalFilename: "Nouveau_Fichier.pdf",
            displayName: "Nouveau Document Scanné",
            type: "pdf",
            mimeType: "application/pdf",
            size: 1024 * 500,
            url: "#",
            createdBy: "u1",
            createdAt: new Date().toISOString(),
        };

        setDocuments((prev) => [newFile, ...prev]);
        toast.success("Fichier ajouté (Simulation).");
    };

    return (
        <div className="h-full flex flex-col p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
                    <p className="text-muted-foreground">
                        Gérez les documents et fichiers de votre espace.
                    </p>
                </div>
                <Button onClick={handleAddFile}>
                    <Plus className="mr-2 h-4 w-4" /> Ajouter un fichier
                </Button>
            </div>

            <div className="flex-1 overflow-hidden">
                <DocumentsTable
                    data={documents}
                    onRename={handleRename}
                    onDelete={handleDelete}
                    onPreview={handlePreview}
                />
            </div>

            <DocumentPreviewDialog
                open={previewOpen}
                onOpenChange={setPreviewOpen}
                file={previewFile}
            />
        </div>
    );
}
