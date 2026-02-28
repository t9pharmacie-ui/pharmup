"use client";

import { InboxItem } from "@/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Clock, AlertTriangle, FileText, User as UserIcon, Shield, Info, ArrowRight, Eye, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

interface InboxItemCardProps {
    item: InboxItem;
    onMarkAsRead: (id: string) => void;
    onMarkAsTreated: (id: string) => void;
}

const getIcon = (type: InboxItem['type']) => {
    switch (type) {
        case 'alert': return <AlertTriangle className="h-5 w-5 text-destructive" />;
        case 'mention': return <UserIcon className="h-5 w-5 text-primary" />;
        case 'action': return <FileText className="h-5 w-5 text-orange-500" />;
        case 'access': return <Shield className="h-5 w-5 text-indigo-500" />;
        default: return <Info className="h-5 w-5 text-muted-foreground" />;
    }
};

const getPriorityColor = (priority: InboxItem['priority']) => {
    switch (priority) {
        case 'urgent': return "bg-red-100 text-red-700 border-red-200 hover:bg-red-100";
        case 'high': return "bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-100";
        case 'medium': return "bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-100";
        default: return "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-100";
    }
};

export function InboxItemCard({ item, onMarkAsRead, onMarkAsTreated }: InboxItemCardProps) {
    const isUnread = item.status === 'unread';

    return (
        <Card className={cn(
            "transition-all hover:shadow-md",
            isUnread ? "border-l-4 border-l-primary bg-primary/5" : "border-l-4 border-l-transparent opacity-80 hover:opacity-100"
        )}>
            <div className="flex flex-col sm:flex-row gap-4 p-4">
                {/* Icon Column */}
                <div className="flex-shrink-0 pt-1">
                    <div className={cn("p-2 rounded-full bg-background border shadow-sm")}>
                        {getIcon(item.type)}
                    </div>
                </div>

                {/* Content Column */}
                <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className={cn("text-[10px] uppercase font-bold", getPriorityColor(item.priority))}>
                                {item.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true, locale: fr })}
                            </span>
                        </div>
                        {item.status === 'treated' && (
                            <Badge variant="secondary" className="text-green-600 bg-green-50 border-green-100">
                                Traité
                            </Badge>
                        )}
                    </div>

                    <h3 className={cn("text-base font-semibold leading-none", isUnread ? "text-foreground" : "text-muted-foreground")}>
                        {item.title}
                    </h3>

                    <p className="text-sm text-muted-foreground max-w-2xl line-clamp-2">
                        {item.message}
                    </p>
                </div>

                {/* Actions Column */}
                <div className="flex-shrink-0 flex sm:flex-col gap-2 items-end justify-center">
                    {item.actionLink && (
                        <Button asChild size="sm" className="w-full sm:w-auto gap-2">
                            <Link href={item.actionLink}>
                                {item.actionLabel || "Voir"}
                                <ArrowRight className="h-3 w-3" />
                            </Link>
                        </Button>
                    )}

                    <div className="flex gap-2">
                        {isUnread && (
                            <Button variant="ghost" size="sm" onClick={() => onMarkAsRead(item.id)} title="Marquer comme lu">
                                <Eye className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        )}
                        {item.status !== 'treated' && (
                            <Button variant="ghost" size="sm" onClick={() => onMarkAsTreated(item.id)} title="Marquer comme traité" className="text-green-600 hover:text-green-700 hover:bg-green-50">
                                <CheckCircle2 className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
}
