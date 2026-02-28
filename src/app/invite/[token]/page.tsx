"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { Building2, User, Lock, Briefcase } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const onboardingSchema = z.object({
    fullName: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
    pseudo: z.string().optional(),
    jobTitle: z.string().min(2, "La fonction est requise."),
    password: z.string().min(8, "Le mot de passe doit faire au moins 8 caractères."),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
});

export default function InvitePage() {
    const router = useRouter();
    const params = useParams();
    const token = params.token as string;

    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof onboardingSchema>>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            fullName: "",
            pseudo: "",
            jobTitle: "",
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof onboardingSchema>) => {
        setIsLoading(true);

        // Simulation of API Call
        await new Promise(resolve => setTimeout(resolve, 1500));

        toast.success("Compte créé avec succès !", {
            description: "Bienvenue dans l'espace de travail.",
        });

        // In a real app, this would log the user in.
        // Here we redirect to dashboards.
        router.push("/");
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
            <Card className="max-w-md w-full shadow-lg">
                <CardHeader className="space-y-1 text-center">
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
                        <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold">Pharmacie T9</CardTitle>
                    <CardDescription>
                        Vous avez été invité à rejoindre cet espace de travail.
                        Finalisez votre inscription ci-dessous.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                            <div className="grid gap-4">
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom Complet</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <User className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                    <Input className="pl-9" placeholder="Jean Dupont" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="pseudo"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pseudo (Optionnel)</FormLabel>
                                            <FormControl>
                                                <Input placeholder="PharmaBoy" {...field} />
                                            </FormControl>
                                            <p className="text-[0.8rem] text-muted-foreground">
                                                Sera affiché à la place de votre nom si renseigné.
                                            </p>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="jobTitle"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Fonction / Rôle</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Briefcase className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                    <Input className="pl-9" placeholder="ex: Pharmacien Adjoint" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Separator className="my-2" />

                            <div className="grid gap-4">
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Mot de passe</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Lock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                    <Input className="pl-9" type="password" placeholder="••••••••" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="confirmPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Confirmation</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Lock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                    <Input className="pl-9" type="password" placeholder="••••••••" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Button type="submit" className="w-full mt-6" disabled={isLoading}>
                                {isLoading ? "Création du compte..." : "Rejoindre l'espace"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
