"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Store, Mail, Phone, Clock, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Supplier } from "@/lib/mock-data";
import { useEffect } from "react";

const formSchema = z.object({
    name: z.string().min(2, { message: "Le nom du fournisseur est requis." }),
    type: z.enum(["wholesaler", "lab", "para", "equipment", "other"]),
    contactPerson: z.string().optional(),
    email: z.string().email("Email invalide").optional().or(z.literal("")),
    phone: z.string().optional(),
    minOrder: z.string().optional(), // Will convert to number
    deliveryDays: z.string().optional(), // Comma separated days
    notes: z.string().optional(),
});

interface CreateSupplierDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    initialData?: Supplier;
    onSubmit: (data: any) => void;
}

export function CreateSupplierDialog({ open, onOpenChange, initialData, onSubmit }: CreateSupplierDialogProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            type: "wholesaler",
            contactPerson: "",
            email: "",
            phone: "",
            minOrder: "",
            deliveryDays: "",
            notes: "",
        },
    });

    useEffect(() => {
        if (initialData) {
            form.reset({
                name: initialData.name,
                type: initialData.type,
                contactPerson: initialData.contactInfo.contactPerson || "",
                email: initialData.contactInfo.email || "",
                phone: initialData.contactInfo.phone || "",
                minOrder: initialData.conditions?.minOrder?.toString() || "",
                deliveryDays: initialData.conditions?.deliveryDays?.join(", ") || "",
                notes: "", // Not in mock data currently, but part of form
            });
        } else {
            form.reset({
                name: "",
                type: "wholesaler",
                contactPerson: "",
                email: "",
                phone: "",
                minOrder: "",
                deliveryDays: "",
                notes: "",
            });
        }
    }, [initialData, form, open]);

    function handleSubmit(values: z.infer<typeof formSchema>) {
        const processedValues = {
            ...values,
            // Convert minOrder to number if present
            minOrder: values.minOrder ? parseFloat(values.minOrder) : undefined,
            // Split delivery days by comma
            deliveryDays: values.deliveryDays ? values.deliveryDays.split(",").map(d => d.trim()).filter(Boolean) : [],
        };
        onSubmit(processedValues);
        onOpenChange(false);
        form.reset();
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Modifier le fournisseur" : "Nouveau fournisseur"}</DialogTitle>
                    <DialogDescription>
                        {initialData ? "Modifiez les informations du fournisseur ci-dessous." : "Ajoutez un nouveau fournisseur à votre carnet d'adresses."}
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Nom Commercial</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Store className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                                <Input placeholder="Ex: Cerp Rouen" className="pl-8" {...field} />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="type"
                                render={({ field }) => (
                                    <FormItem className="col-span-2 sm:col-span-1">
                                        <FormLabel>Type</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Sélectionner le type" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="wholesaler">Grossiste</SelectItem>
                                                <SelectItem value="lab">Laboratoire</SelectItem>
                                                <SelectItem value="para">Parapharmacie</SelectItem>
                                                <SelectItem value="equipment">Matériel Médical</SelectItem>
                                                <SelectItem value="other">Autre</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="col-span-2 pt-2 pb-1 border-b">
                                <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <Phone className="h-4 w-4" /> Contacts
                                </h4>
                            </div>

                            <FormField
                                control={form.control}
                                name="contactPerson"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Interlocuteur</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Nom du contact" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Téléphone</FormLabel>
                                        <FormControl>
                                            <Input placeholder="01 23 45 67 89" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Mail className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                                <Input type="email" placeholder="contact@fournisseur.com" className="pl-8" {...field} />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="col-span-2 pt-2 pb-1 border-b">
                                <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <Clock className="h-4 w-4" /> Conditions & Notes
                                </h4>
                            </div>

                            <FormField
                                control={form.control}
                                name="minOrder"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Minimum de commande (€)</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="ex: 150" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="deliveryDays"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Jours de livraison</FormLabel>
                                        <FormControl>
                                            <Input placeholder="ex: Lundi, Mercredi, Vendredi" {...field} />
                                        </FormControl>
                                        <FormDescription className="text-xs">Séparés par des virgules</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="notes"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Notes internes</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Informations utiles..."
                                                className="resize-none"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                                Annuler
                            </Button>
                            <Button type="submit">
                                {initialData ? "Enregistrer les modifications" : "Créer le fournisseur"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
