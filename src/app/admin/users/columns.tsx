"use client";

import { ColumnDef } from "@tanstack/react-table";
import { User } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Mail, Trash2, Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const columns: ColumnDef<User>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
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
        accessorKey: "name",
        header: "Utilisateur",
        cell: ({ row }) => {
            const user = row.original;
            return (
                <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="font-medium text-sm">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                </div>
            );
        },
    },
    {
        accessorKey: "role",
        header: "Rôle",
        cell: ({ row }) => {
            const role = row.getValue("role") as string;
            const icons = {
                admin: <ShieldAlert className="h-3 w-3 mr-1" />,
                member: <ShieldCheck className="h-3 w-3 mr-1" />,
                guest: <Shield className="h-3 w-3 mr-1" />
            }
            const labels = {
                admin: "Admin",
                member: "Membre",
                guest: "Invité"
            };

            return (
                <div className="flex items-center">
                    {icons[role as keyof typeof icons]}
                    <span className="capitalize text-sm">{labels[role as keyof typeof labels] || role}</span>
                </div>
            );
        },
    },
    {
        accessorKey: "status",
        header: "Statut",
        cell: ({ row }) => {
            const status = row.getValue("status") as string;
            return (
                <Badge variant={status === "active" ? "default" : status === "invited" ? "secondary" : "destructive"}>
                    {status === "active" ? "Actif" : status === "invited" ? "Invité" : "Suspendu"}
                </Badge>
            );
        },
    },
    {
        accessorKey: "jobTitle",
        header: "Fonction",
        cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.getValue("jobTitle") || "-"}</span>,
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const user = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Ouvrir menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => navigator.clipboard.writeText(user.email)}>
                            Copier Email
                        </DropdownMenuItem>
                        {user.status === "invited" && (
                            <DropdownMenuItem onClick={() => {
                                // Demo logic: reconstruct a valid-looking link
                                // In real app, we would have the token in the row data
                                const token = "demo-token-" + Math.random().toString(36).substr(2, 5);
                                const link = `${window.location.origin}/invite/${token}`;
                                navigator.clipboard.writeText(link);
                                import("sonner").then(({ toast }) => toast.success("Lien copié !"));
                            }}>
                                <Mail className="mr-2 h-4 w-4" /> Copier Lien (Demo)
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Voir le profil</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
