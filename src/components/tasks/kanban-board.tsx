"use client";

import { useState } from "react";
import {
    DndContext,
    DragOverlay,
    useSensor,
    useSensors,
    PointerSensor,
    DragStartEvent,
    DragEndEvent,
    DragOverEvent,
    closestCorners
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { TaskItem, ItemStatus } from "@/types";
import { KanbanColumn } from "./kanban-column";
import { KanbanCard } from "./kanban-card";
import { createPortal } from "react-dom";

interface KanbanBoardProps {
    tasks: TaskItem[];
    onTaskClick?: (task: TaskItem) => void;
}

const COLUMNS: { id: ItemStatus; title: string }[] = [
    { id: "todo", title: "À faire" },
    { id: "in-progress", title: "En cours" },
    { id: "review", title: "À vérifier" },
    { id: "done", title: "Terminé" },
];

export function KanbanBoard({ tasks: initialTasks, onTaskClick }: KanbanBoardProps) {
    const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
    const [activeTask, setActiveTask] = useState<TaskItem | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // Avoid accidental drags on click
            },
        })
    );

    const onDragStart = (event: DragStartEvent) => {
        if (event.active.data.current?.type === "Task") {
            setActiveTask(event.active.data.current.task);
        }
    };

    const onDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveTask = active.data.current?.type === "Task";

        if (!isActiveTask) return;

        // On drop over a column directly (empty column or gap)
        const isOverColumn = COLUMNS.some(col => col.id === overId);

        if (isActiveTask && isOverColumn) {
            setTasks((prev) => {
                const activeIndex = prev.findIndex((t) => t.id === activeId);
                const activeTask = prev[activeIndex];
                // Change status locally
                if (activeTask.status !== overId) {
                    const newTasks = [...prev];
                    newTasks[activeIndex] = { ...activeTask, status: overId as ItemStatus };
                    return newTasks;
                }
                return prev;
            });
        }
    };

    const onDragEnd = (event: DragEndEvent) => {
        setActiveTask(null);
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        setTasks((prev) => {
            const activeIndex = prev.findIndex((t) => t.id === activeId);
            const overIndex = prev.findIndex((t) => t.id === overId);

            // If dropping over another task in same column
            if (overIndex !== -1) {
                const activeTask = prev[activeIndex];
                const overTask = prev[overIndex];

                // Update status if different
                if (activeTask.status !== overTask.status) {
                    activeTask.status = overTask.status;
                }

                return arrayMove(prev, activeIndex, overIndex);
            }

            // Dropping on a column (handled in dragOver mostly, but safety check)
            return prev;
        });
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDragEnd={onDragEnd}
        >
            <div className="flex h-full gap-4 overflow-x-auto pb-4">
                {COLUMNS.map((col) => (
                    <KanbanColumn
                        key={col.id}
                        id={col.id}
                        title={col.title}
                        tasks={tasks.filter((t) => t.status === col.id)}
                        onTaskClick={onTaskClick}
                    />
                ))}
            </div>

            {createPortal(
                <DragOverlay>
                    {activeTask && <KanbanCard task={activeTask} />}
                </DragOverlay>,
                document.body
            )}
        </DndContext>
    );
}
