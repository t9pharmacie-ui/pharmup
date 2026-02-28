"use client";

import { Rental, BillingOccurrence } from "@/lib/mock-data";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
    User,
    Package,
    Calendar,
    FileText,
    Phone,
    MapPin,
    CheckCircle2,
    AlertCircle,
    Clock
} from "lucide-react";

interface RentalDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    rental: Rental | null;
}

export function RentalDrawer({ open, onOpenChange, rental }: RentalDrawerProps) {
    if (!rental) return null;

    const getStatusColor = (status: BillingOccurrence["status"]) => {
        switch (status) {
            case "paid": return "text-green-600 bg-green-50 border-green-200";
            case "overdue": return "text-red-600 bg-red-50 border-red-200";
            case "cancelled": return "text-gray-500 bg-gray-50 border-gray-200";
            case "due":
            default: return "text-blue-600 bg-blue-50 border-blue-200";
        }
    };

    const getStatusIcon = (status: BillingOccurrence["status"]) => {
        switch (status) {
            case "paid": return <CheckCircle2 className="h-4 w-4" />;
            case "overdue": return <AlertCircle className="h-4 w-4" />;
            case "due": return <Clock className="h-4 w-4" />;
            default: return null;
        }
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-xl p-0 flex flex-col h-full bg-slate-50/50">

                {/* Header */}
                <div className="p-6 bg-white border-b">
                    <div className="flex items-start justify-between mb-2">
                        <div>
                            <Badge variant={rental.status === 'active' ? 'default' : 'secondary'} className="mb-2">
                                {rental.status === 'active' ? 'Location Active' : rental.status}
                            </Badge>
                            <SheetTitle className="text-xl">
                                {rental.patientLastName.toUpperCase()} {rental.patientFirstName}
                            </SheetTitle>
                            <SheetDescription className="flex items-center gap-2 mt-1">
                                <Package className="h-3 w-3" />
                                {rental.equipmentDetails || rental.equipmentType}
                            </SheetDescription>
                        </div>
                        <div className="text-right">
                            <div className="text-sm font-medium text-slate-900">
                                {rental.billingType === 'monthly' ? 'Mensuel' : 'Hebdomadaire'}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                Depuis le {format(new Date(rental.startDate), "dd/MM/yyyy")}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-hidden">
                    <Tabs defaultValue="overview" className="h-full flex flex-col">
                        <div className="px-6 pt-2 bg-white border-b">
                            <TabsList className="w-full justify-start h-auto p-0 bg-transparent gap-6">
                                <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2">
                                    Aperçu
                                </TabsTrigger>
                                <TabsTrigger value="billing" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2">
                                    Échéancier
                                </TabsTrigger>
                                <TabsTrigger value="documents" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2">
                                    Documents
                                </TabsTrigger>
                            </TabsList>
                        </div>

                        <ScrollArea className="flex-1">
                            <TabsContent value="overview" className="p-6 space-y-6 m-0">
                                {/* Patient Info Card */}
                                <div className="bg-white rounded-lg border p-4 shadow-sm space-y-3">
                                    <h3 className="font-medium flex items-center gap-2 text-sm text-slate-700">
                                        <User className="h-4 w-4" /> Coordonnées
                                    </h3>
                                    <div className="grid grid-cols-1 gap-2 text-sm">
                                        <div className="flex items-start gap-2 text-muted-foreground">
                                            <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                            <span>{rental.patientAddress || "Adresse non renseignée"}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Phone className="h-3.5 w-3.5" />
                                            <span>{rental.patientPhone || "Sans téléphone"}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Equipment & Terms Card */}
                                <div className="bg-white rounded-lg border p-4 shadow-sm space-y-3">
                                    <h3 className="font-medium flex items-center gap-2 text-sm text-slate-700">
                                        <Package className="h-4 w-4" /> Détails Location
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-xs text-muted-foreground block">Matériel</span>
                                            <span className="font-medium">{rental.equipmentType}</span>
                                        </div>
                                        <div>
                                            <span className="text-xs text-muted-foreground block">Caution</span>
                                            <span className="font-medium">{rental.deposit ? `${rental.deposit}€` : "Non"}</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-xs text-muted-foreground block">Détails Techniques</span>
                                            <span>{rental.equipmentDetails || "-"}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button className="w-full" variant="outline">
                                        <FileText className="mr-2 h-4 w-4" />
                                        Générer Contrat
                                    </Button>
                                    <Button className="w-full">
                                        Marquer Retour
                                    </Button>
                                </div>
                            </TabsContent>

                            <TabsContent value="billing" className="p-6 m-0">
                                <div className="space-y-4">
                                    <h3 className="text-sm font-medium text-muted-foreground">Historique des Échéances</h3>

                                    <div className="relative border-l-2 border-slate-200 ml-3 space-y-6 pl-6 py-2">
                                        {rental.occurrences?.map((occ) => (
                                            <div key={occ.id} className="relative">
                                                {/* Timeline dot */}
                                                <div className={`absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-white ring-1 ring-slate-200 bg-white flex items-center justify-center`}>
                                                    <div className={`h-2 w-2 rounded-full ${occ.status === 'paid' ? 'bg-green-500' : occ.status === 'overdue' ? 'bg-red-500' : 'bg-blue-500'}`} />
                                                </div>

                                                <div className="bg-white p-3 rounded-lg border shadow-sm flex items-center justify-between">
                                                    <div>
                                                        <div className="font-medium text-sm flex items-center gap-2">
                                                            {format(new Date(occ.dueDate), "d MMMM yyyy", { locale: fr })}
                                                        </div>
                                                        <div className="text-xs text-muted-foreground mt-0.5">
                                                            {occ.amount ? `${occ.amount}€` : "Montant à définir"}
                                                        </div>
                                                    </div>
                                                    <Badge variant="outline" className={`${getStatusColor(occ.status)} flex items-center gap-1`}>
                                                        {getStatusIcon(occ.status)}
                                                        {occ.status === 'paid' ? 'Payé' : occ.status === 'overdue' ? 'En Retard' : 'À régler'}
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))}

                                        {(!rental.occurrences || rental.occurrences.length === 0) && (
                                            <div className="text-sm text-muted-foreground italic">
                                                Aucune échéance générée.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="documents" className="p-6 m-0">
                                <div className="text-center py-10 text-muted-foreground text-sm border-2 border-dashed rounded-lg">
                                    Aucun document joint.
                                    <br />
                                    <Button variant="link" className="mt-2">Ajouter un fichier</Button>
                                </div>
                            </TabsContent>
                        </ScrollArea>
                    </Tabs>
                </div>
            </SheetContent>
        </Sheet>
    );
}
