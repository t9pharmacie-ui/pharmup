"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { TaskItem, ItemStatus } from "@/types";
import { KanbanCard } from "./kanban-card";
import { Badge } from "@/components/ui/badge";

interface KanbanColumnProps {
    id: ItemStatus;
    title: string;
    tasks: TaskItem[];
    onTaskClick?: (task: TaskItem) => void;
}

export function KanbanColumn({ id, title, tasks, onTaskClick }: KanbanColumnProps) {
    const { setNodeRef } = useDroppable({
        id: id,
    });

    const getStatusColor = (status: ItemStatus) => {
        switch (status) {
            case "todo": return "bg-slate-100 border-slate-200";
            case "in-progress": return "bg-blue-50 border-blue-200";
            case "review": return "bg-orange-50 border-orange-200";
            case "done": return "bg-green-50 border-green-200";
            case "blocked": return "bg-red-50 border-red-200";
            default: return "bg-secondary";
        }
    };

    return (
        <div className="flex flex-col w-[280px] shrink-0">
            <div className={`flex items-center justify-between p-3 rounded-t-md border-b-2 ${getStatusColor(id)}`}>
                <h3 className="font-semibold text-sm">{title}</h3>
                <Badge variant="secondary" className="bg-background/80 text-foreground">
                    {tasks.length}
                </Badge>
            </div>

            <div
                ref={setNodeRef}
                className="flex-1 bg-secondary/20 p-2 space-y-2 rounded-b-md min-h-[500px]"
            >
                <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map(task => (
                        <KanbanCard key={task.id} task={task} onClick={onTaskClick} />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
}
