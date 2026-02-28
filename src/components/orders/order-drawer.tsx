"use client";

import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CalendarIcon, Paperclip, Send, X, Truck, CheckCircle2, UserPlus, FileUp } from "lucide-react";
import { Order, MOCK_SUPPLIERS, MOCK_USERS } from "@/lib/mock-data";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

interface OrderDrawerProps {
    order: Order | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddComment: (orderId: string, content: string) => void;
    onUpdateStatus: (orderId: string, status: Order["status"]) => void;
    onAssign: (orderId: string, userId: string, date: Date) => void;
}

export function OrderDrawer({ order, open, onOpenChange, onAddComment, onUpdateStatus, onAssign }: OrderDrawerProps) {
    const [commentInput, setCommentInput] = useState("");
    const [assigneeId, setAssigneeId] = useState<string | undefined>(order?.assignedToUserId);
    const [dueDate, setDueDate] = useState<Date | undefined>(order?.dueDate ? new Date(order.dueDate) : undefined);

    const handleSend = () => {
        if (!order || !commentInput.trim()) return;
        onAddComment(order.id, commentInput);
        setCommentInput("");
    };

    const handleAssign = () => {
        if (!order || !assigneeId || !dueDate) return;
        onAssign(order.id, assigneeId, dueDate);
    };

    if (!order) return null;

    const supplier = MOCK_SUPPLIERS.find(s => s.id === order.supplierId);
    const assignedUser = MOCK_USERS.find(u => u.id === order.assignedToUserId);

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-[400px] sm:w-[540px] flex flex-col h-full bg-slate-50/50 p-0 gap-0 border-l">
                <SheetHeader className="p-6 pb-4 border-b bg-white/50 backdrop-blur-sm relative z-10">
                    <div className="flex items-center justify-between mb-2 pr-8">
                        <Badge variant={
                            order.status === 'dispute' ? 'destructive' :
                                order.status === 'received' ? 'secondary' : 'outline'
                        } className="capitalize">
                            {order.status}
                        </Badge>
                        {order.expectedDeliveryDate && (
                            <Badge variant="outline" className="flex items-center gap-1 text-blue-600 border-blue-200 bg-blue-50">
                                <CalendarIcon className="h-3 w-3" />
                                Prévu: {format(new Date(order.expectedDeliveryDate), "d MMM", { locale: fr })}
                            </Badge>
                        )}
                    </div>
                    <SheetTitle className="text-xl">Commande {supplier?.name || "Inconnu"}</SheetTitle>
                    <SheetDescription>
                        {order.reference ? `Réf: ${order.reference} • ` : ""}
                        Transmise le {format(new Date(order.transmissionDate), "d MMMM yyyy", { locale: fr })}
                    </SheetDescription>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {/* Actions / Status Transition */}
                    {order.status === 'transmitted' && (
                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Truck className="h-4 w-4" />
                                </div>
                                <div className="text-sm">
                                    <p className="font-medium text-slate-700">Commande en cours</p>
                                    <p className="text-muted-foreground">Marquer comme reçue ?</p>
                                </div>
                            </div>
                            <Button size="sm" onClick={() => onUpdateStatus(order.id, "received")}>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Réceptionner
                            </Button>
                        </div>
                    )}

                    {/* Metadata Section */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Information & Suivi</h4>
                        <div className="bg-white p-4 rounded-lg border shadow-sm space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-muted-foreground block mb-1">Priorité</span>
                                    <span className="font-medium capitalize">{order.priority}</span>
                                </div>
                                <div>
                                    <span className="text-muted-foreground block mb-1">Montant Total</span>
                                    <span className="font-medium">{order.totalAmount ? `${order.totalAmount.toFixed(2)} €` : "-"}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-700">Responsable Suivi</span>
                                    {assignedUser && (
                                        <Badge variant="secondary" className="font-normal">
                                            {format(new Date(order.dueDate!), "d MMM", { locale: fr })}
                                        </Badge>
                                    )}
                                </div>

                                {assignedUser ? (
                                    <div className="flex items-center gap-3 bg-slate-50 p-2 rounded border border-slate-100">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="text-xs">{assignedUser.initials}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">{assignedUser.name}</p>
                                            <p className="text-xs text-muted-foreground">Assigné pour suivi</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex gap-2">
                                        <Select value={assigneeId} onValueChange={setAssigneeId}>
                                            <SelectTrigger className="h-9">
                                                <SelectValue placeholder="Choisir un membre" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {MOCK_USERS.map(u => (
                                                    <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button variant="outline" size="icon" className="h-9 w-9 shrink-0">
                                                    <CalendarIcon className="h-4 w-4" />
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="end">
                                                <Calendar
                                                    mode="single"
                                                    selected={dueDate}
                                                    onSelect={setDueDate}
                                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        <Button size="sm" variant="secondary" onClick={handleAssign} disabled={!assigneeId || !dueDate}>
                                            OK
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Attachments Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Justificatifs</h4>
                            <Button variant="ghost" size="sm" className="h-6 text-xs text-blue-600">
                                <FileUp className="mr-1 h-3 w-3" />
                                Ajouter
                            </Button>
                        </div>
                        <div className="bg-white rounded-lg border shadow-sm divide-y">
                            {order.attachments.length > 0 ? (
                                order.attachments.map(att => (
                                    <div key={att.id} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                                                <Paperclip className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-700">{att.name}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-6 text-center text-sm text-muted-foreground">
                                    Aucun document joint.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="space-y-4 pb-20">
                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Activité & Notes</h4>
                        {order.comments.length > 0 ? (
                            <div className="space-y-4">
                                {order.comments.map(comment => (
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
                        ) : (
                            <p className="text-sm text-muted-foreground italic">Aucune note pour le moment.</p>
                        )}
                    </div>
                </div>

                {/* Footer / Input */}
                <div className="mt-auto border-t bg-white p-4 relative z-10">
                    <div className="flex items-center gap-2">
                        <div className="flex-1 relative">
                            <input
                                className="w-full bg-slate-100 border-none rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                                placeholder="Ajouter une note..."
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
