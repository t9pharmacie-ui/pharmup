"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DocumentFile } from "@/lib/mock-data";
import { Download, FileText, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface DocumentPreviewDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    file: DocumentFile | null;
}

export function DocumentPreviewDialog({ open, onOpenChange, file }: DocumentPreviewDialogProps) {
    if (!file) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <div className="flex items-center justify-between pr-4">
                        <DialogTitle className="line-clamp-1">{file.displayName}</DialogTitle>
                        <div className="text-sm text-muted-foreground mr-8">
                            Ajouté le {format(new Date(file.createdAt), "dd MMM yyyy", { locale: fr })}
                        </div>
                    </div>
                </DialogHeader>

                <div className="flex-1 bg-slate-100 rounded-md overflow-hidden flex items-center justify-center relative">
                    {file.type === "image" ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                            src={file.url === "#" ? "https://placehold.co/800x600?text=Preview+Image" : file.url}
                            alt={file.displayName}
                            className="max-w-full max-h-full object-contain"
                        />
                    ) : file.type === "pdf" ? (
                        <div className="text-center p-8">
                            <FileText className="h-24 w-24 text-red-500 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-slate-900 mb-2">Aperçu PDF</h3>
                            <p className="text-slate-500 max-w-md mx-auto mb-6">
                                La prévisualisation intégrée des PDF n&apos;est pas disponible dans cet environnement de démonstration.
                            </p>
                            <Button variant="outline" asChild>
                                <a href={file.url} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="mr-2 h-4 w-4" /> Ouvrir dans un nouvel onglet
                                </a>
                            </Button>
                        </div>
                    ) : (
                        <div className="text-center p-8">
                            <FileText className="h-24 w-24 text-slate-400 mx-auto mb-4" />
                            <p className="text-slate-500">Aperçu non disponible pour ce type de fichier.</p>
                        </div>
                    )}
                </div>

                <DialogFooter className="sm:justify-between items-center border-t pt-4">
                    <div className="text-sm text-muted-foreground">
                        {file.originalFilename} • {(file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" /> Télécharger
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
