"use client";

import { Rental } from "@/lib/mock-data";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Edit, Trash, FileText, CalendarClock } from "lucide-react";

interface RentalListProps {
    data: Rental[];
    onOpenDrawer: (rental: Rental) => void;
    onEdit: (rental: Rental) => void;
    onDelete: (id: string) => void;
}

export function RentalList({ data, onOpenDrawer, onEdit, onDelete }: RentalListProps) {

    // Helper for status badge
    const getStatusVariant = (status: Rental["status"]) => {
        switch (status) {
            case "active": return "default"; // or success color if available
            case "completed": return "secondary";
            case "overdue": return "destructive";
            case "cancelled": return "outline";
            default: return "default";
        }
    };

    const getEquipmentLabel = (type: string) => {
        const map: Record<string, string> = {
            bed: "Lit Médical",
            breast_pump: "Tire-lait",
            aerosol: "Aérosol",
            wheelchair: "Fauteuil Roulant",
            suction: "Aspirateur",
            oxygen: "Oxygène",
            other: "Autre"
        };
        return map[type] || type;
    };

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Patient</TableHead>
                        <TableHead>Matériel</TableHead>
                        <TableHead>Type Fact.</TableHead>
                        <TableHead>Début Location</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((rental) => (
                        <TableRow key={rental.id} className="cursor-pointer hover:bg-muted/50" onClick={() => onOpenDrawer(rental)}>
                            <TableCell className="font-medium">
                                <div>{rental.patientLastName.toUpperCase()} {rental.patientFirstName}</div>
                                <div className="text-xs text-muted-foreground">{rental.patientPhone}</div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline">{getEquipmentLabel(rental.equipmentType)}</Badge>
                                    {rental.equipmentDetails && (
                                        <span className="text-xs text-muted-foreground truncate max-w-[150px]">
                                            {rental.equipmentDetails}
                                        </span>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={rental.billingType === 'monthly' ? "secondary" : "outline"}>
                                    {rental.billingType === 'monthly' ? 'Mensuel' : 'Hebdo'}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                {format(new Date(rental.startDate), "dd/MM/yyyy", { locale: fr })}
                            </TableCell>
                            <TableCell>
                                <Badge variant={getStatusVariant(rental.status)}>
                                    {rental.status === 'active' ? 'En Cours' :
                                        rental.status === 'overdue' ? 'Retard' :
                                            rental.status === 'completed' ? 'Terminé' : 'Annulé'}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                                    <Button variant="ghost" size="icon" onClick={() => onEdit(rental)}>
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => onDelete(rental.id)}>
                                        <Trash className="h-4 w-4" />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                    {data.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                Aucune location trouvée.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
