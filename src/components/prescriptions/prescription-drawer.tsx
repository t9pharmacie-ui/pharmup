"use client";

import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CalendarIcon, Paperclip, Send, X } from "lucide-react";
import { Prescription } from "@/lib/mock-data";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PrescriptionDrawerProps {
    prescription: Prescription | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddComment: (prescriptionId: string, content: string) => void;
}

export function PrescriptionDrawer({ prescription, open, onOpenChange, onAddComment }: PrescriptionDrawerProps) {
    const [commentInput, setCommentInput] = useState("");

    const handleSend = () => {
        if (!prescription || !commentInput.trim()) return;
        onAddComment(prescription.id, commentInput);
        setCommentInput("");
    };

    if (!prescription) return null;

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-[400px] sm:w-[540px] flex flex-col h-full bg-slate-50/50 p-0 gap-0 border-l">
                <SheetHeader className="p-6 pb-4 border-b bg-white/50 backdrop-blur-sm relative z-10">
                    <div className="flex items-center justify-between mb-2 pr-8">
                        <Badge variant={
                            prescription.status === 'flagged' ? 'destructive' :
                                prescription.status === 'dispute' ? 'outline' : 'secondary'
                        } className={cn("capitalize", prescription.status === 'dispute' && "text-orange-600 border-orange-200 bg-orange-50")}>
                            {prescription.status}
                        </Badge>
                        {prescription.executionDate && (
                            <Badge variant="outline" className="flex items-center gap-1 text-blue-600 border-blue-200 bg-blue-50">
                                <CalendarIcon className="h-3 w-3" />
                                {format(new Date(prescription.executionDate), "d MMM yyyy", { locale: fr })}
                            </Badge>
                        )}
                    </div>
                    <SheetTitle className="text-xl">{prescription.patientName || "Ordonnance sans nom"}</SheetTitle>
                    <SheetDescription>
                        Créé le {format(new Date(prescription.createdAt), "d MMMM à HH:mm", { locale: fr })} via {prescription.source}
                    </SheetDescription>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {/* Metadata Section */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Détails</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm bg-white p-4 rounded-lg border shadow-sm">
                            <div>
                                <span className="text-muted-foreground block mb-1">Priorité</span>
                                <span className="font-medium capitalize">{prescription.priority}</span>
                            </div>
                            <div>
                                <span className="text-muted-foreground block mb-1">Assigné à</span>
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                        <AvatarFallback className="text-[10px]">SP</AvatarFallback>
                                    </Avatar>
                                    <span>Sarah Prevost</span>
                                </div>
                            </div>
                            {prescription.disputeReason && (
                                <div className="col-span-2 text-red-600 bg-red-50 p-2 rounded">
                                    <span className="block font-medium">Motif Litige</span>
                                    {prescription.disputeReason}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Attachments Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Pièces Jointes</h4>
                            <Button variant="ghost" size="sm" className="h-6 text-xs text-blue-600">
                                + Ajouter
                            </Button>
                        </div>

                        <div className="bg-white rounded-lg border shadow-sm divide-y">
                            {prescription.attachments.length > 0 ? (
                                prescription.attachments.map(att => (
                                    <div key={att.id} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                                                <Paperclip className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-700">{att.name}</p>
                                                <p className="text-xs text-muted-foreground">PDF • 1.2 MB</p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-500">
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-sm text-muted-foreground">
                                    Aucune pièce jointe.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Commentaires</h4>
                        <div className="space-y-4">
                            {prescription.comments.map(comment => (
                                <div key={comment.id} className="flex gap-3">
                                    <Avatar className="h-8 w-8 mt-1">
                                        <AvatarFallback className="text-xs">U</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 bg-white p-3 rounded-lg border shadow-sm">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-xs font-semibold text-slate-700">Utilisateur</span>
                                            <span className="text-[10px] text-muted-foreground">
                                                {format(new Date(comment.createdAt), "dd/MM HH:mm", { locale: fr })}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-600">{comment.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer / Input */}
                {/* Footer / Input */}
                <div className="mt-auto border-t bg-white p-4 relative z-10">
                    <div className="flex items-center gap-2">
                        <div className="flex-1 relative">
                            <input
                                className="w-full bg-slate-100 border-none rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                                placeholder="Écrire un commentaire..."
                                value={commentInput}
                                onChange={e => setCommentInput(e.target.value)}
                            />
                        </div>
                        <Button
                            size="icon"
                            className="rounded-full h-10 w-10 shrink-0 bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                            onClick={handleSend}
                            disabled={!commentInput.trim()}
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

            </SheetContent>
        </Sheet>
    );
}
