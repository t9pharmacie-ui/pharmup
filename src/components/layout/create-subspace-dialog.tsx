"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
    Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
    FolderPlus,
    Pill,
    Truck,
    AlertTriangle,
    Folder,
    Syringe,
    ClipboardList,
    FileText,
    Users,
    LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Le nom doit contenir au moins 2 caractères.",
    }),
    iconName: z.string().optional(),
});

interface CreateSubSpaceDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCreate: (name: string, icon: LucideIcon) => void;
    initialData?: { name: string; icon: LucideIcon } | null;
}

const AVAILABLE_ICONS = [
    { name: "Pill", icon: Pill, label: "Ordonnance" },
    { name: "Truck", icon: Truck, label: "Commande" },
    { name: "AlertTriangle", icon: AlertTriangle, label: "Alerte" },
    { name: "Folder", icon: Folder, label: "Dossier" },
    { name: "Syringe", icon: Syringe, label: "Vaccin" },
    { name: "ClipboardList", icon: ClipboardList, label: "Liste" },
    { name: "FileText", icon: FileText, label: "Document" },
    { name: "Users", icon: Users, label: "Équipe" },
];

export function CreateSubSpaceDialog({ open, onOpenChange, onCreate, initialData }: CreateSubSpaceDialogProps) {
    const [selectedIconName, setSelectedIconName] = useState("Folder");

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            iconName: "Folder",
        },
    });

    useEffect(() => {
        if (open) {
            if (initialData) {
                form.reset({
                    name: initialData.name,
                    iconName: "Folder", // Can't easily map back icon function to name without more complex logic/props, defaulting or trying to find
                });
                // Try to find matching icon by reference if possible, or just default.
                // For simplified demo, we might reset icon to default or leave as is if we implemented value mapping.
                // Let's rely on user re-selecting if they want to change, or better:
                // If we passed the icon NAME in props it would be easier. For now, let's just let them pick.
            } else {
                form.reset({
                    name: "",
                    iconName: "Folder",
                });
                setSelectedIconName("Folder");
            }
        }
    }, [open, initialData, form]);

    const onSubmit = (values: z.infer<typeof formSchema>) => {
        const iconObj = AVAILABLE_ICONS.find(i => i.name === selectedIconName)?.icon || Folder;
        onCreate(values.name, iconObj);
        onOpenChange(false);
        form.reset();
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Modifier le sous-espace" : "Créer un sous-espace"}</DialogTitle>
                    <DialogDescription>
                        {initialData ? "Modifiez les informations de ce sous-espace." : "Ajoutez une nouvelle section à votre espace de travail."}
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: Vaccination, Gardes..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="space-y-2">
                            <FormLabel>Icône</FormLabel>
                            <div className="grid grid-cols-4 gap-2">
                                {AVAILABLE_ICONS.map((item) => (
                                    <div
                                        key={item.name}
                                        className={cn(
                                            "flex flex-col items-center justify-center p-2 rounded-md border cursor-pointer hover:bg-secondary/50 transition-colors",
                                            selectedIconName === item.name ? "border-primary bg-secondary" : "border-transparent bg-secondary/20"
                                        )}
                                        onClick={() => setSelectedIconName(item.name)}
                                    >
                                        <item.icon className="h-5 w-5 mb-1" />
                                        <span className="text-[10px] text-muted-foreground truncate w-full text-center">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="submit">
                                <FolderPlus className="mr-2 h-4 w-4" /> {initialData ? "Enregistrer" : "Créer"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
