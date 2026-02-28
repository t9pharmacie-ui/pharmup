"use client";

import { TaskItem, ItemStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CalendarDays, ArrowRight } from "lucide-react";
import Link from "next/link";
import { format, isSameDay, isBefore, isAfter, startOfDay } from "date-fns";
import { fr } from "date-fns/locale";

interface DailyJournalProps {
    tasks: TaskItem[];
}

export function DailyJournal({ tasks }: DailyJournalProps) {
    const today = new Date();

    // 2. Tâches d'AUJOURD'HUI (Today Action)
    // Inclut : 
    // - Dues aujourd'hui
    // - Dues AVANT aujourd'hui et PAS FINIES (Retard / Report Auto)
    const todayAction = tasks.filter(task => {
        if (task.status === 'done') return false; // Already done, not for today

        if (!task.dueDate) return false; // No date, maybe backlog? (Ignored for daily journal focus)

        const dueDate = new Date(task.dueDate);

        // Exactement aujourd'hui
        const isDueToday = isSameDay(dueDate, today);

        // En retard (Avant aujourd'hui)
        const isOverdue = isBefore(dueDate, startOfDay(today));

        return isDueToday || isOverdue;
    });

    // 3. Tâches à VENIR (Upcoming Week)
    // Dues après aujourd'hui
    const upcoming = tasks.filter(task => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return isAfter(dueDate, startOfDay(today)) && !isSameDay(dueDate, today);
    }).sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold tracking-tight">Journal de Bord</h2>

            <div className="grid gap-4 md:grid-cols-2">
                {/* COLONNE 1 : AUJOURD'HUI (Focus) */}
                <Card className="border-l-4 border-l-primary shadow-sm bg-secondary/10">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold text-primary flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            Aujourd'hui ({format(today, 'EEEE d', { locale: fr })})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {todayAction.length === 0 ? (
                            <p className="text-xs text-muted-foreground italic">Rien de prévu pour le moment.</p>
                        ) : (
                            <ul className="space-y-3">
                                {todayAction.map(task => {
                                    const isOverdue = isBefore(new Date(task.dueDate!), startOfDay(today));
                                    return (
                                        <li key={task.id}>
                                            <Link href="/my-tasks" className="block text-sm p-2 rounded-md bg-background border hover:bg-accent/50 transition-colors cursor-pointer">
                                                <div className="flex justify-between items-start">
                                                    <span className="font-medium leading-tight">{task.title}</span>
                                                    {isOverdue && (
                                                        <Badge variant="destructive" className="text-[10px] px-1 h-5">Report</Badge>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    <Badge variant="outline" className="text-[10px] px-1 h-5 border-primary/20 text-primary">{task.priority}</Badge>
                                                </div>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </CardContent>
                </Card>

                {/* COLONNE 2 : À VENIR (Planning) */}
                <Card className="border-l-4 border-l-muted">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <CalendarDays className="h-4 w-4" />
                            À venir
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {upcoming.length === 0 ? (
                            <p className="text-xs text-muted-foreground italic">Aucune tâche planifiée.</p>
                        ) : (
                            <ul className="space-y-2">
                                {upcoming.slice(0, 5).map(task => (
                                    <li key={task.id} className="text-sm flex items-center gap-2">
                                        <span className="text-xs text-muted-foreground min-w-[60px]">
                                            {format(new Date(task.dueDate!), 'EEE d', { locale: fr })}
                                        </span>
                                        <ArrowRight className="h-3 w-3 text-muted-foreground/50" />
                                        <span className="truncate">{task.title}</span>
                                    </li>
                                ))}
                                {upcoming.length > 5 && (
                                    <li className="text-xs text-muted-foreground pt-1">
                                        + {upcoming.length - 5} autres tâches...
                                    </li>
                                )}
                            </ul>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
