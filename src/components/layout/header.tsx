"use client";

import { Search, Plus, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export function Header() {
    return (
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
            {/* Breadcrumb Placeholder - À dynamiser plus tard */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Pharmacie T9</span>
                <span className="opacity-50">/</span>
                <span>Ordonnances</span>
            </div>

            <div className="ml-auto flex items-center gap-4">
                {/* Search Bar */}
                <div className="relative w-full md:w-[300px] lg:w-[400px]">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Rechercher (Cmd+K)..."
                        className="h-9 w-full rounded-md bg-secondary/50 pl-9"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" className="h-9 w-9">
                        <Bell className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Separator orientation="vertical" className="h-6" />
                    <Button size="sm" className="gap-2">
                        <Plus className="h-4 w-4" />
                        <span className="hidden sm:inline">Créer</span>
                    </Button>
                </div>
            </div>
        </header>
    );
}
