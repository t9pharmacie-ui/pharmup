"use client";

import { ColumnDef } from "@tanstack/react-table";
import { TaskItem, User } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Paperclip, MoreHorizontal, Pencil, Trash } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

import { MOCK_USERS } from "@/lib/mock-data";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

// Helper pour trouver les infos user
const getUser = (id: string) => MOCK_USERS.find(u => u.id === id);

export const columns: ColumnDef<TaskItem>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Tout sélectionner"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Sélectionner ligne"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "title",
        header: "Tâche",
        cell: ({ row }) => {
            const task = row.original;
            return (
                <div className="flex flex-col max-w-[500px]">
                    <span className="font-medium truncate">{task.title}</span>
                    <div className="flex items-center gap-2 mt-1">
                        {task.tags.map(tag => (
                            <span key={tag} className="text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded-sm">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            );
        },
    },
    {
        accessorKey: "status",
        header: "Statut",
        cell: ({ row }) => {
            const status = row.getValue("status") as string;
            const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
                "todo": "outline",
                "in-progress": "default",
                "review": "secondary", // Orange usually but secondary for now
                "done": "secondary", // Green usually
                "urgent": "destructive"
            };

            const labels: Record<string, string> = {
                "todo": "À faire",
                "in-progress": "En cours",
                "review": "À vérifier",
                "done": "Terminé",
                "blocked": "Bloqué"
            };

            return <Badge variant={variants[status] || "outline"}>{labels[status] || status}</Badge>;
        },
    },
    {
        accessorKey: "priority",
        header: "Priorité",
        cell: ({ row }) => {
            const priority = row.getValue("priority") as string;
            const colors = {
                "low": "text-slate-500",
                "medium": "text-blue-500",
                "high": "text-orange-500",
                "urgent": "text-red-500 font-bold"
            };
            const labels = {
                "low": "Faible",
                "medium": "Moyenne",
                "high": "Haute",
                "urgent": "Urgente"
            };
            return <span className={`text-xs capitalize ${colors[priority as keyof typeof colors]}`}>{labels[priority as keyof typeof labels] || priority}</span>;
        }
    },
    {
        accessorKey: "assigneeIds",
        header: "Assigné(s)",
        cell: ({ row }) => {
            const ids = row.getValue("assigneeIds") as string[];
            const assignees = ids.map(id => getUser(id)).filter(Boolean) as User[];

            return (
                <div className="flex -space-x-2">
                    {assignees.map(user => (
                        <Avatar key={user.id} className="h-6 w-6 border-2 border-background">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback className="text-[9px] bg-primary/10 text-primary">
                                {user.initials}
                            </AvatarFallback>
                        </Avatar>
                    ))}
                </div>
            );
        }
    },
    {
        accessorKey: "dueDate",
        header: "Échéance",
        cell: ({ row }) => {
            const date = row.getValue("dueDate") as string;
            if (!date) return <span className="text-muted-foreground text-xs">-</span>;
            const d = new Date(date);
            return <span className="text-xs text-muted-foreground">{d.toLocaleDateString()}</span>;
        }
    },
    {
        id: "meta",
        header: "",
        cell: ({ row }) => {
            const comments = row.original.commentsCount;
            const attach = row.original.attachmentsCount;
            return (
                <div className="flex items-center gap-3 text-muted-foreground justify-end">
                    {comments > 0 && (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="flex items-center gap-1 text-xs cursor-help hover:text-foreground transition-colors">
                                        <MessageSquare className="h-3 w-3" /> {comments}
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="max-w-xs">{row.original.comments?.[0]?.content || "Voir les commentaires"}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )}
                    {attach > 0 && (
                        <div className="flex items-center gap-1 text-xs">
                            <Paperclip className="h-3 w-3" /> {attach}
                        </div>
                    )}
                </div>
            )
        }
    },
    {
        id: "actions",
        cell: ({ row, table }) => {
            const task = row.original;
            const meta = table.options.meta as any;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            meta?.onEdit(task);
                        }}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Modifier
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            meta?.onDelete(task);
                        }} className="text-red-600">
                            <Trash className="mr-2 h-4 w-4" />
                            Supprimer
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    }
];
