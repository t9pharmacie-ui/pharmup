"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Rental, EquipmentType, BillingType } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription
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
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarIcon, User, Package, CreditCard } from "lucide-react";
import { useEffect } from "react";

const formSchema = z.object({
    // Patient
    patientLastName: z.string().min(2, "Nom requis"),
    patientFirstName: z.string().min(2, "Prénom requis"),
    patientAddress: z.string().optional(),
    patientPhone: z.string().optional(),
    patientEmail: z.string().email("Email invalide").optional().or(z.literal("")),

    // Equipment
    equipmentType: z.enum(['bed', 'breast_pump', 'aerosol', 'wheelchair', 'suction', 'oxygen', 'other']),
    equipmentDetails: z.string().optional(),

    // Contract
    startDate: z.date(),
    billingType: z.enum(['weekly', 'monthly']),
    deposit: z.string().optional(), // Parse to number on submit
    notes: z.string().optional(),
});

interface CreateRentalDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    initialData?: Rental;
    onSubmit: (data: any) => void;
}

export function CreateRentalDialog({ open, onOpenChange, initialData, onSubmit }: CreateRentalDialogProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            patientLastName: "",
            patientFirstName: "",
            patientAddress: "",
            patientPhone: "",
            patientEmail: "",
            equipmentType: "bed",
            equipmentDetails: "",
            startDate: new Date(),
            billingType: "monthly",
            deposit: "",
            notes: "",
        },
    });

    useEffect(() => {
        if (initialData) {
            form.reset({
                patientLastName: initialData.patientLastName,
                patientFirstName: initialData.patientFirstName,
                patientAddress: initialData.patientAddress || "",
                patientPhone: initialData.patientPhone || "",
                patientEmail: initialData.patientEmail || "",
                equipmentType: initialData.equipmentType,
                equipmentDetails: initialData.equipmentDetails || "",
                startDate: new Date(initialData.startDate),
                billingType: initialData.billingType,
                deposit: initialData.deposit?.toString() || "",
                notes: initialData.notes || "",
            });
        } else {
            form.reset({
                patientLastName: "",
                patientFirstName: "",
                patientAddress: "",
                patientPhone: "",
                patientEmail: "",
                equipmentType: "bed",
                equipmentDetails: "",
                startDate: new Date(),
                billingType: "monthly",
                deposit: "",
                notes: "",
            });
        }
    }, [initialData, form, open]);

    function handleSubmit(values: z.infer<typeof formSchema>) {
        const processed = {
            ...values,
            deposit: values.deposit ? parseFloat(values.deposit) : undefined,
        };
        onSubmit(processed);
        onOpenChange(false);
        form.reset();
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Modifier la Location" : "Nouvelle Location"}</DialogTitle>
                    <DialogDescription>
                        Saisissez les informations du patient et du matériel loué.
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">

                        {/* Section Patient */}
                        <div className="space-y-4 rounded-lg border p-4 bg-muted/10">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <User className="h-4 w-4" />
                                Informations Patient
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="patientLastName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Dupont" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="patientFirstName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Prénom</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Jean" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="patientPhone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Téléphone</FormLabel>
                                            <FormControl>
                                                <Input placeholder="06..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="patientEmail"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl>
                                                <Input placeholder="jean.dupont@email.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="patientAddress"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>Adresse Complète</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="12 Rue des Lilas..." className="resize-none h-20" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        {/* Section Matériel */}
                        <div className="space-y-4 rounded-lg border p-4 bg-muted/10">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <Package className="h-4 w-4" />
                                Matériel Loué
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="equipmentType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Type de Matériel</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Sélectionner" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="bed">Lit Médicalisé</SelectItem>
                                                    <SelectItem value="breast_pump">Tire-lait</SelectItem>
                                                    <SelectItem value="aerosol">Aérosol</SelectItem>
                                                    <SelectItem value="wheelchair">Fauteuil Roulant</SelectItem>
                                                    <SelectItem value="suction">Aspirateur Trachéal</SelectItem>
                                                    <SelectItem value="oxygen">Oxygène</SelectItem>
                                                    <SelectItem value="other">Autre</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="equipmentDetails"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Détails (Marque/Modèle/Série)</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Ex: Invacare SB 755, SN: 123456" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        {/* Section Contrat */}
                        <div className="space-y-4 rounded-lg border p-4 bg-muted/10">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <CreditCard className="h-4 w-4" />
                                Modalités de Location
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="startDate"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Date de Début</FormLabel>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <FormControl>
                                                        <Button
                                                            variant={"outline"}
                                                            className={cn(
                                                                "w-full pl-3 text-left font-normal",
                                                                !field.value && "text-muted-foreground"
                                                            )}
                                                        >
                                                            {field.value ? (
                                                                format(field.value, "PPP", { locale: fr })
                                                            ) : (
                                                                <span>Choisir une date</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={field.value}
                                                        onSelect={field.onChange}
                                                        disabled={(date) =>
                                                            date > new Date() || date < new Date("1900-01-01")
                                                        }
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="deposit"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Caution (€)</FormLabel>
                                            <FormControl>
                                                <Input type="number" placeholder="0.00" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="billingType"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>Type de Facturation</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Sélectionner" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="weekly">Hebdomadaire (7 jours)</SelectItem>
                                                    <SelectItem value="monthly">Mensuel (Mois anniversaire)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                                Annuler
                            </Button>
                            <Button type="submit">
                                {initialData ? "Enregistrer les modifications" : "Créer la Location"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
