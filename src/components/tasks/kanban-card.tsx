"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TaskItem } from "@/types";
import { MOCK_USERS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Flag, MessageSquare } from "lucide-react";

interface KanbanCardProps {
    task: TaskItem;
    onClick?: (task: TaskItem) => void;
}

const getUser = (id: string) => MOCK_USERS.find(u => u.id === id);

export function KanbanCard({ task, onClick }: KanbanCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
        data: {
            type: "Task",
            task,
        },
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="opacity-30 border-2 border-primary border-dashed rounded-lg h-[120px] bg-background"
            />
        );
    }

    const priorityColor = {
        "low": "text-slate-500",
        "medium": "text-blue-500",
        "high": "text-orange-500",
        "urgent": "text-red-500"
    };

    return (
        <Card
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={() => onClick?.(task)}
            className="cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors shadow-sm"
        >
            <CardHeader className="p-3 space-y-0.5">
                <div className="flex justify-between items-start gap-2">
                    <span className="text-sm font-medium leading-tight line-clamp-2">
                        {task.title}
                    </span>
                </div>
                <div className="flex gap-1 flex-wrap mt-1">
                    {task.tags.map(tag => (
                        <span key={tag} className="text-[9px] bg-secondary px-1 rounded text-muted-foreground">
                            {tag}
                        </span>
                    ))}
                </div>
            </CardHeader>
            <CardContent className="p-3 pt-0">
                <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                        <Flag className={`h-3 w-3 ${priorityColor[task.priority]}`} />
                        <div className="flex -space-x-1.5">
                            {task.assigneeIds.map(id => {
                                const u = getUser(id);
                                if (!u) return null;
                                return (
                                    <Avatar key={id} className="h-5 w-5 border border-background">
                                        <AvatarImage src={u.avatar} />
                                        <AvatarFallback className="text-[8px]">{u.initials}</AvatarFallback>
                                    </Avatar>
                                )
                            })}
                        </div>
                    </div>

                    {task.commentsCount > 0 && (
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <MessageSquare className="h-3 w-3" /> {task.commentsCount}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
