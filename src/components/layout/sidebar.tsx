"use client";

import { useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_USER, WORKSPACE_NAVIGATION } from "@/lib/mock-data";
import { Settings, LogOut, Building2, Plus, Folder, MoreHorizontal, Pencil, Trash, LucideIcon } from "lucide-react";
import { CreateSubSpaceDialog } from "./create-subspace-dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarSubItemMenu, SidebarUserMenu } from "./sidebar-menus";

export function Sidebar() {
    const pathname = usePathname();
    const [navigation, setNavigation] = useState(WORKSPACE_NAVIGATION);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<{ name: string; icon: LucideIcon; originalName: string } | null>(null);

    const handleCreateOrUpdateSubSpace = (name: string, icon: LucideIcon) => {
        setNavigation((prev) =>
            prev.map((group) => {
                if (group.title === "Espaces") {
                    return {
                        ...group,
                        items: group.items.map((item) => {
                            if (item.title === "Pharmacie T9") {
                                let newSubItems = [...(item.subItems || [])];

                                if (editingItem) {
                                    // Update existing
                                    newSubItems = newSubItems.map((sub) =>
                                        sub.title === editingItem.originalName
                                            ? {
                                                ...sub,
                                                title: name,
                                                icon: icon,
                                                href: `/spaces/pharma-t9/${name.toLowerCase().replace(/\s+/g, "-")}`,
                                            }
                                            : sub
                                    );
                                } else {
                                    // Create new
                                    newSubItems.push({
                                        title: name,
                                        icon: icon,
                                        href: `/spaces/pharma-t9/${name.toLowerCase().replace(/\s+/g, "-")}`,
                                    });
                                }

                                return {
                                    ...item,
                                    subItems: newSubItems,
                                };
                            }
                            return item;
                        }),
                    };
                }
                return group;
            })
        );
        setEditingItem(null);
    };

    const handleDeleteSubSpace = (subItemTitle: string) => {
        setNavigation((prev) =>
            prev.map((group) => {
                if (group.title === "Espaces") {
                    return {
                        ...group,
                        items: group.items.map((item) => {
                            if (item.title === "Pharmacie T9") {
                                return {
                                    ...item,
                                    subItems: item.subItems?.filter(
                                        (sub) => sub.title !== subItemTitle
                                    ),
                                };
                            }
                            return item;
                        }),
                    };
                }
                return group;
            })
        );
    };

    const openCreateDialog = () => {
        setEditingItem(null);
        setIsDialogOpen(true);
    };

    const openEditDialog = (subItem: any) => {
        setEditingItem({
            name: subItem.title,
            icon: subItem.icon,
            originalName: subItem.title,
        });
        setIsDialogOpen(true);
    };

    return (
        <div className="flex h-screen w-64 flex-col border-r bg-background">
            {/* Header Sidebar / Logo */}
            <div className="flex h-14 items-center border-b px-4">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    <div className="h-6 w-6 rounded-md bg-primary/10 flex items-center justify-center">
                        <span className="text-primary text-xs">Ph</span>
                    </div>
                    <span className="">PharmaWorkspace</span>
                </Link>
            </div>

            {/* Navigation Links */}
            <ScrollArea className="flex-1 px-3 py-4">
                <div className="space-y-6">
                    {navigation.map((group, i) => (
                        <div key={i} className="px-1">
                            <h3 className="mb-2 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                {group.title}
                            </h3>
                            <div className="space-y-1">
                                {group.items.map((item, j) => (
                                    <div key={j}>
                                        {/* Item Principal */}
                                        <div className="flex items-center group gap-1">
                                            <Button
                                                asChild
                                                variant={pathname === item.href ? "secondary" : "ghost"}
                                                className={cn(
                                                    "flex-1 justify-start",
                                                    pathname === item.href && "bg-secondary text-primary"
                                                )}
                                            >
                                                <Link href={item.href}>
                                                    <item.icon className="mr-2 h-4 w-4" />
                                                    {item.title}
                                                    {item.badge && (
                                                        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-medium text-primary">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                </Link>
                                            </Button>
                                            {item.title === "Pharmacie T9" && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                                                    onClick={openCreateDialog}
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>

                                        {/* Sous-items (Indentés) */}
                                        {item.subItems && (
                                            <div className="ml-4 mt-1 space-y-1 border-l pl-2">
                                                {item.subItems.map((sub, k) => (
                                                    <div key={k} className="flex items-center group/sub gap-1">
                                                        <Button
                                                            asChild
                                                            variant="ghost"
                                                            size="sm"
                                                            className={cn(
                                                                "flex-1 justify-start h-8 text-xs font-normal",
                                                                pathname === sub.href && "text-primary bg-secondary/50"
                                                            )}
                                                        >
                                                            <Link href={sub.href}>
                                                                {sub.icon && <sub.icon className="mr-2 h-3 w-3 opacity-70" />}
                                                                {sub.title}
                                                            </Link>
                                                        </Button>
                                                        {item.title === "Pharmacie T9" && (
                                                            <SidebarSubItemMenu
                                                                subItem={sub}
                                                                onEdit={() => openEditDialog(sub)}
                                                                onDelete={() => handleDeleteSubSpace(sub.title)}
                                                            />
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>

            {/* User Footer */}
            <div className="border-t p-4">
                <SidebarUserMenu user={MOCK_USER} />
            </div>


            <CreateSubSpaceDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onCreate={handleCreateOrUpdateSubSpace}
                initialData={editingItem}
            />
        </div >
    );
}
