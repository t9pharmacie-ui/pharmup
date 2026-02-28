"use client";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, LogOut, Building2, Pencil, Trash, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { User } from "@/types";

interface SidebarSubItemMenuProps {
    subItem: any;
    onEdit: (subItem: any) => void;
    onDelete: (title: string) => void;
}

export function SidebarSubItemMenu({ subItem, onEdit, onDelete }: SidebarSubItemMenuProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover/sub:opacity-100 transition-opacity"
                >
                    <MoreHorizontal className="h-3 w-3 text-muted-foreground" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit(subItem)}>
                    <Pencil className="mr-2 h-3 w-3" />
                    Modifier
                </DropdownMenuItem>
                <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => onDelete(subItem.title)}
                >
                    <Trash className="mr-2 h-3 w-3" />
                    Supprimer
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

interface SidebarUserMenuProps {
    user: User;
}

export function SidebarUserMenu({ user }: SidebarUserMenuProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full flex items-center gap-3 h-auto p-2 justify-start mb-1 hover:bg-secondary/50">
                    <Avatar className="h-9 w-9 border">
                        <AvatarImage src={user.avatar || ""} alt={user.name} />
                        <AvatarFallback className="bg-primary/5 text-primary text-xs">
                            {user.initials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col flex-1 overflow-hidden text-left">
                        <span className="truncate text-sm font-medium">
                            {user.pseudo || user.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                            {user.jobTitle || user.role}
                        </span>
                    </div>
                    <Settings className="h-4 w-4 text-muted-foreground ml-auto" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56" side="right" sideOffset={10}>
                <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/settings/profile" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        Profil & Paramètres
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem disabled>
                    <span className="opacity-50 flex items-center">
                        <Building2 className="mr-2 h-4 w-4" />
                        Changer d'Espace
                    </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Se déconnecter
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
