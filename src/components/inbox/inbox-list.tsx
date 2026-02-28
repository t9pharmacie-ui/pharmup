"use client";

import { InboxItem } from "@/types";
import { InboxItemCard } from "./inbox-item-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BellOff } from "lucide-react";

interface InboxListProps {
    items: InboxItem[];
    onMarkAsRead: (id: string) => void;
    onMarkAsTreated: (id: string) => void;
}

export function InboxList({ items, onMarkAsRead, onMarkAsTreated }: InboxListProps) {
    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[50dvh] text-center space-y-4">
                <div className="p-4 rounded-full bg-muted/50">
                    <BellOff className="h-10 w-10 text-muted-foreground" />
                </div>
                <div>
                    <h3 className="text-lg font-medium">Inbox Zéro !</h3>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        Vous avez tout traité. Profitez de ce moment de calme avant la prochaine urgence.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <ScrollArea className="h-[calc(100vh-140px)] pr-4">
            <div className="space-y-4 pb-10">
                {items.map(item => (
                    <InboxItemCard
                        key={item.id}
                        item={item}
                        onMarkAsRead={onMarkAsRead}
                        onMarkAsTreated={onMarkAsTreated}
                    />
                ))}
            </div>
        </ScrollArea>
    );
}
