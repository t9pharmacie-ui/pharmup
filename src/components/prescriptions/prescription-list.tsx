"use client";

import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { MoreHorizontal, Paperclip, MessageSquare, AlertTriangle, Calendar as CalendarIcon, FileText } from "lucide-react";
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
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Prescription, PrescriptionStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface PrescriptionListProps {
    data: Prescription[];
    onOpenDrawer: (prescription: Prescription) => void;
    onAdd: () => void;
    onEdit: (prescription: Prescription) => void;
    onDelete: (id: string) => void;
}

export function PrescriptionList({ data, onOpenDrawer, onAdd, onEdit, onDelete }: PrescriptionListProps) {
    const [filter, setFilter] = useState<"pending" | "dispute" | "flagged">("pending");

    const filteredData = data.filter(p => {
        if (filter === "pending") return p.status === "pending";
        if (filter === "dispute") return p.status === "dispute";
        if (filter === "flagged") return p.status === "flagged";
        return false;
    });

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
            <Tabs defaultValue="pending" className="w-full" onValueChange={(v) => setFilter(v as any)}>
                <div className="flex items-center justify-between">
                    <TabsList>
                        <TabsTrigger value="pending" className="flex items-center gap-2">
                            En Attente
                            <Badge variant="secondary" className="ml-1 h-5 px-1.5 min-w-5">{data.filter(p => p.status === 'pending').length}</Badge>
                        </TabsTrigger>
                        <TabsTrigger value="dispute" className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-orange-500" />
                            Litiges
                            <Badge variant="secondary" className="ml-1 h-5 px-1.5 min-w-5">{data.filter(p => p.status === 'dispute').length}</Badge>
                        </TabsTrigger>
                        <TabsTrigger value="flagged" className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-red-500" />
                            Signalées
                        </TabsTrigger>
                    </TabsList>
                    <Button onClick={onAdd}>
                        <FileText className="mr-2 h-4 w-4" />
                        Nouvelle Ordonnance
                    </Button>
                </div>

                <div className="rounded-md border mt-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Patient</TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead>Priorité</TableHead>
                                <TableHead>Date d'exécution</TableHead>
                                <TableHead className="text-right">Assigné à</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredData.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        Aucune ordonnance dans cette section.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredData.map((item) => (
                                    <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50" onClick={() => onOpenDrawer(item)}>
                                        <TableCell className="font-medium">
                                            {item.patientName || "Anonyme"}
                                            {item.disputeReason && (
                                                <Badge variant="destructive" className="ml-2 text-[10px] h-5">
                                                    {item.disputeReason}
                                                </Badge>
                                            )}
                                        </TableCell>
                                        <TableCell className="capitalize text-muted-foreground">{item.source}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={cn("border font-normal capitalize", getPriorityColor(item.priority))}>
                                                {item.priority}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {item.executionDate ? (
                                                <div className="flex items-center text-sm text-blue-600">
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {format(new Date(item.executionDate), "d MMM yyyy", { locale: fr })}
                                                </div>
                                            ) : (
                                                <span className="text-muted-foreground text-xs italic">Non planifié</span>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end items-center gap-3">
                                                {item.attachments.length > 0 && (
                                                    <div className="flex items-center text-muted-foreground text-xs">
                                                        <Paperclip className="h-3 w-3 mr-1" />
                                                        {item.attachments.length}
                                                    </div>
                                                )}
                                                {item.comments.length > 0 && (
                                                    <TooltipProvider>
                                                        <Tooltip delayDuration={300}>
                                                            <TooltipTrigger asChild>
                                                                <div className="flex items-center text-muted-foreground text-xs hover:text-blue-600 transition-colors">
                                                                    <MessageSquare className="h-3 w-3 mr-1" />
                                                                    {item.comments.length}
                                                                </div>
                                                            </TooltipTrigger>
                                                            <TooltipContent className="max-w-[300px] bg-slate-800 text-white border-slate-700">
                                                                <div className="text-xs font-semibold mb-1 text-slate-300">Dernier commentaire</div>
                                                                <p className="text-sm">"{item.comments[item.comments.length - 1].content}"</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </TooltipProvider>
                                                )}
                                            </div>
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
            </Tabs>
        </div>
    );
}
