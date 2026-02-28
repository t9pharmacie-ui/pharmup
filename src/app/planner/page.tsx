"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Calendar as CalendarIcon } from "lucide-react";
import { CalendarView } from "@/components/planner/calendar-view";
import { MOCK_PRESCRIPTIONS, PlannerEvent } from "@/lib/mock-data";
import { useTasks } from "@/context/task-context";

export default function PlannerPage() {
    const router = useRouter();
    const { tasks } = useTasks();

    // --- AGGREGATION & SYNC LOGIC ---
    // In a real app, this would be a backend query.
    const events = useMemo<PlannerEvent[]>(() => {
        const list: PlannerEvent[] = [];

        // 1. Sync Prescriptions
        MOCK_PRESCRIPTIONS.forEach(p => {
            if (p.executionDate && p.status !== 'resolved' && p.status !== 'canceled') {
                list.push({
                    id: p.id,
                    title: `Ordonnance: ${p.patientName || 'Anonyme'}`,
                    startAt: p.executionDate,
                    sourceType: "prescription",
                    sourceId: p.id,
                    color: p.priority === 'urgent' ? '#dc2626' : '#9333ea', // Red or Purple
                    link: `/spaces/${p.spaceId}/ordos?id=${p.id}` // Deep link target
                });
            }
        });

        // 2. Sync Tasks
        tasks.forEach(t => {
            if (t.dueDate && t.status !== 'done') {
                list.push({
                    id: t.id,
                    title: `Tâche: ${t.title}`,
                    startAt: t.dueDate,
                    sourceType: "task",
                    sourceId: t.id,
                    color: '#059669', // Emerald
                    link: `/my-tasks?taskId=${t.id}`
                });
            }
        });

        return list;
    }, [tasks]);

    const handleEventClick = (event: PlannerEvent) => {
        if (event.link) {
            router.push(event.link);
        }
    };

    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                    <CalendarIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Planificateur</h1>
                    <p className="text-sm text-muted-foreground">Agenda unifié des ordonnances et tâches</p>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-lg shadow-sm border p-6">
                <CalendarView events={events} onEventClick={handleEventClick} />
            </div>
        </div>
    );
}
