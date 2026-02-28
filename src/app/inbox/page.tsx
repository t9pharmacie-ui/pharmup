"use client";

import { useState } from "react";
import { MOCK_INBOX } from "@/lib/mock-data";
import { InboxItem, InboxItemCategory, InboxItemStatus } from "@/types";
import { InboxList } from "@/components/inbox/inbox-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Inbox, CheckCircle2, Clock, AlertTriangle, Filter, Archive } from "lucide-react";
import { cn } from "@/lib/utils";

type FilterType = 'all' | 'unread' | 'treated' | 'alert' | 'mention';

export default function InboxPage() {
    // Local state for items (simulating backend)
    const [items, setItems] = useState<InboxItem[]>(MOCK_INBOX);
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');

    // Stats
    const unreadCount = items.filter(i => i.status === 'unread').length;
    const alertCount = items.filter(i => i.type === 'alert' && i.status === 'unread').length;

    // Handlers
    const handleMarkAsRead = (id: string) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, status: 'read' as InboxItemStatus } : item
        ));
    };

    const handleMarkAsTreated = (id: string) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, status: 'treated' as InboxItemStatus } : item
        ));
    };

    // Filtering Logic
    const filteredItems = items.filter(item => {
        if (activeFilter === 'unread') return item.status === 'unread';
        if (activeFilter === 'treated') return item.status === 'treated';
        if (activeFilter === 'alert') return item.type === 'alert' && item.status !== 'treated';
        if (activeFilter === 'mention') return item.type === 'mention';
        // 'all' actually means "Active" (Unread + Read but not Treated) usually for Inbox Zero
        // But let's show everything except treated/archived by default? 
        // User request: "Inbox Zero". So 'all' should probably hide 'treated'.
        return item.status !== 'treated' && item.status !== 'archived';
    });

    const FilterButton = ({ filter, label, icon: Icon, count }: { filter: FilterType, label: string, icon: any, count?: number }) => (
        <Button
            variant={activeFilter === filter ? "secondary" : "ghost"}
            className={cn("w-full justify-start relative", activeFilter === filter && "bg-secondary font-medium")}
            onClick={() => setActiveFilter(filter)}
        >
            <Icon className="mr-2 h-4 w-4" />
            {label}
            {count !== undefined && count > 0 && (
                <Badge variant="secondary" className="ml-auto text-[10px] h-5 px-1 bg-background text-foreground shadow-sm">
                    {count}
                </Badge>
            )}
        </Button>
    );

    return (
        <div className="flex flex-col h-[calc(100vh-60px)]">
            <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-muted/40 px-6">
                <div className="flex items-center gap-2 font-semibold">
                    <Inbox className="h-5 w-5" />
                    <span>Inbox Opérationnelle</span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                    {unreadCount === 0 && (
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Tout est à jour
                        </Badge>
                    )}
                </div>
            </header>

            <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 border-r bg-muted/10 p-4 space-y-4 overflow-y-auto">
                    <div className="space-y-1">
                        <h4 className="text-sm font-medium text-muted-foreground px-2 pb-2">Vues Principales</h4>
                        <FilterButton filter="all" label="À traiter" icon={Inbox} count={unreadCount} />
                        <FilterButton filter="unread" label="Non lus" icon={Clock} />
                        <FilterButton filter="alert" label="Urgences" icon={AlertTriangle} count={alertCount} />
                        <FilterButton filter="mention" label="Mentions" icon={Filter} />
                    </div>

                    <Separator />

                    <div className="space-y-1">
                        <h4 className="text-sm font-medium text-muted-foreground px-2 pb-2">Historique</h4>
                        <FilterButton filter="treated" label="Déjà traité" icon={CheckCircle2} />
                    </div>
                </aside>

                {/* Main List Area */}
                <section className="flex-1 p-4 md:p-6 bg-background">
                    <div className="max-w-4xl mx-auto h-full flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold capitalize">
                                {activeFilter === 'all' ? 'À traiter' :
                                    activeFilter === 'alert' ? 'Urgences & Stock' :
                                        activeFilter === 'treated' ? 'Historique Traité' :
                                            activeFilter}
                            </h2>
                            <span className="text-xs text-muted-foreground">
                                {filteredItems.length} élément(s)
                            </span>
                        </div>

                        <div className="flex-1 min-h-0 bg-secondary/5 rounded-lg border border-dashed border-muted/50 p-1">
                            <InboxList
                                items={filteredItems}
                                onMarkAsRead={handleMarkAsRead}
                                onMarkAsTreated={handleMarkAsTreated}
                            />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
