"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { UserRole } from "@/types";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner"; // Using sonner
// import { useToast } from "@/hooks/use-toast";

// Zod Schema for Invitation
const inviteFormSchema = z.object({
    email: z.string().email({ message: "Email invalide." }),
    role: z.enum(["admin", "member", "guest"] as const),
});

interface InviteUserDialogProps {
    onInvite: (email: string, role: UserRole) => void;
}

export function InviteUserDialog({ onInvite }: InviteUserDialogProps) {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof inviteFormSchema>>({
        resolver: zodResolver(inviteFormSchema),
        defaultValues: {
            email: "",
            role: "member",
        },
    });

    const onSubmit = (values: z.infer<typeof inviteFormSchema>) => {
        onInvite(values.email, values.role);
        setOpen(false);
        form.reset();
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Mail className="h-4 w-4" /> Inviter un membre
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Inviter un membre</DialogTitle>
                    <DialogDescription>
                        Envoyez une invitation par email pour rejoindre l'espace.
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email professionnel</FormLabel>
                                    <FormControl>
                                        <Input placeholder="colt.seahvers@pharm.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Rôle</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Sélectionner un rôle" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="admin">Administrateur</SelectItem>
                                            <SelectItem value="member">Membre (Staff)</SelectItem>
                                            <SelectItem value="guest">Invité (Lecture seule)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter>
                            <Button type="submit">
                                <Send className="mr-2 h-4 w-4" /> Envoyer l'invitation
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
