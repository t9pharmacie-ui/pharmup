"use client";

import { useState } from "react";
import { DataTable } from "@/components/tasks/data-table"; // Reusing generic DataTable
import { columns } from "./columns";
import { MOCK_USERS, MOCK_INVITATIONS } from "@/lib/mock-data";
import { User, UserRole, Invitation } from "@/types";
import { InviteUserDialog } from "@/components/admin/invite-user-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, Mail } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminUsersPage() {
    // Merge real users and pending invitations for display
    // We convert invitations to "User-like" objects for the table
    const initialUsers = [...MOCK_USERS];
    const initialInvitedUsers: User[] = MOCK_INVITATIONS.map(inv => ({
        id: inv.id,
        email: inv.email,
        name: inv.email.split('@')[0], // Placeholder name
        initials: inv.email.substring(0, 2).toUpperCase(),
        role: inv.role,
        status: "invited",
        workspaceId: inv.workspaceId,
    }));

    const [users, setUsers] = useState<User[]>([...initialUsers, ...initialInvitedUsers]);

    const handleInvite = (email: string, role: UserRole) => {
        // Simulation: Create a token and "send" it
        const token = Math.random().toString(36).substring(7);
        const inviteLink = `${window.location.origin}/invite/${token}`;

        // Add to list immediately as "Invited"
        const newUser: User = {
            id: `inv-${Date.now()}`,
            email,
            name: email.split('@')[0],
            initials: email.substring(0, 2).toUpperCase(),
            role,
            status: "invited",
            workspaceId: "ws1"
        };

        setUsers([...users, newUser]);

        toast.success("Invitation envoyée !", {
            description: `Lien (Simulation): ${inviteLink}`,
            action: {
                label: "Copier",
                onClick: () => navigator.clipboard.writeText(inviteLink),
            },
            duration: 10000,
        });
    };

    return (
        <div className="h-full flex flex-col space-y-8 p-8 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Utilisateurs</h2>
                    <p className="text-muted-foreground">
                        Gérez les membres de votre espace et leurs permissions.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <InviteUserDialog onInvite={handleInvite} />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Membres</CardTitle>
                        <UsersIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{users.length}</div>
                        <p className="text-xs text-muted-foreground">
                            {users.filter(u => u.status === 'active').length} actifs, {users.filter(u => u.status === 'invited').length} invités
                        </p>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={users} />

            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Note sur la simulation</AlertTitle>
                <AlertDescription>
                    En mode démo, les invitations ne sont pas réellement envoyées par email.
                    Utilisez le lien affiché dans le Toast pour simuler l'arrivée d'un nouvel utilisateur.
                </AlertDescription>
            </Alert>
        </div>
    );
}

function UsersIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    )
}
