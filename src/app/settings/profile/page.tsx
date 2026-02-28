"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { MOCK_USER } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const profileFormSchema = z.object({
    firstName: z.string().min(2, "Le prénom est requis."),
    lastName: z.string().min(2, "Le nom est requis."),
    pseudo: z.string().optional(),
    jobTitle: z.string().min(2, "La fonction est requise."),
    email: z.string().email().readonly(), // Email is read-only
});

export default function ProfilePage() {
    const [user, setUser] = useState(MOCK_USER);

    const form = useForm<z.infer<typeof profileFormSchema>>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            firstName: user.firstName || user.name.split(" ")[0] || "",
            lastName: user.lastName || user.name.split(" ")[1] || "",
            pseudo: user.pseudo || "",
            jobTitle: user.jobTitle || "",
            email: user.email,
        },
    });

    const onSubmit = (values: z.infer<typeof profileFormSchema>) => {
        // Simulate updating the user
        const updatedUser = {
            ...user,
            ...values,
            name: `${values.firstName} ${values.lastName}`,
        };
        setUser(updatedUser);

        toast.success("Profil mis à jour", {
            description: "Vos informations ont été enregistrées.",
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Profil</h3>
                <p className="text-sm text-muted-foreground">
                    C'est ainsi que les autres vous verront sur la plateforme.
                </p>
            </div>
            <Separator />

            <div className="flex flex-col md:flex-row gap-8">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <CardTitle>Informations Personnelles</CardTitle>
                        <CardDescription>Mettez à jour votre photo et vos détails personnels.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-6 mb-8">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={user.avatar} />
                                <AvatarFallback className="text-xl">{user.initials}</AvatarFallback>
                            </Avatar>
                            <div className="space-y-1">
                                <Button variant="outline" size="sm">Changer l'avatar</Button>
                                <p className="text-xs text-muted-foreground">JPG, GIF ou PNG. Max 1MB.</p>
                            </div>
                        </div>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="firstName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Prénom</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Montassar" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="lastName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Nom</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Souir" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="pseudo"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pseudo</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Votre pseudo" {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                S'il est renseigné, le pseudo sera affiché à la place de votre nom complet.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="jobTitle"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Fonction</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Pharmacien Titulaire" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl>
                                                <Input {...field} disabled />
                                            </FormControl>
                                            <FormDescription>
                                                Contactez un administrateur pour changer votre email.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="flex justify-end">
                                    <Button type="submit">Enregistrer les modifications</Button>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
