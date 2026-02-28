"use client";

import { useState } from "react";
import { DataTable } from "@/components/tasks/data-table";
import { columns } from "@/components/tasks/columns";
import { MOCK_TASKS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ListFilter, SlidersHorizontal, LayoutList, KanbanSquare } from "lucide-react";
import { TaskItem } from "@/types";
import { TaskDetailSheet } from "@/components/tasks/task-detail-sheet";
import { KanbanBoard } from "@/components/tasks/kanban-board";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

import { useTasks } from "@/context/task-context";

export default function MyTasksPage() {
    const { tasks, addTask, updateTask, deleteTask } = useTasks();
    const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
    const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
    const [filterText, setFilterText] = useState("");
    const [statusFilter, setStatusFilter] = useState<string | null>(null);

    // --- Logic for Filters ---
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(filterText.toLowerCase()) ||
            task.tags.some(t => t.toLowerCase().includes(filterText.toLowerCase()));
        const matchesStatus = statusFilter ? task.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    const handleCreateTask = (newTask: Partial<TaskItem>) => {
        const task: TaskItem = {
            ...newTask,
            id: Math.random().toString(36).substr(2, 9), // Simple ID Gen
            listId: "l1",
            status: "todo",
            priority: newTask.priority || "medium",
            title: newTask.title || "Nouvelle tâche",
            assigneeIds: newTask.assigneeIds || [],
            tags: [],
            createdAt: new Date().toISOString(),
            commentsCount: 0,
            attachmentsCount: 0
        } as TaskItem;
        addTask(task);
    };

    const handleTaskUpdate = (updatedTask: TaskItem) => {
        updateTask(updatedTask);
        if (selectedTask?.id === updatedTask.id) {
            setSelectedTask(updatedTask);
        }
        if (editingTask?.id === updatedTask.id) {
            setEditingTask(null);
        }
    };

    const handleDeleteTask = (taskToDelete: TaskItem) => {
        if (confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
            deleteTask(taskToDelete.id);
            if (selectedTask?.id === taskToDelete.id) setSelectedTask(null);
        }
    };

    const handleStartEdit = (task: TaskItem) => {
        setEditingTask(task);
    };

    const statuses = [
        { value: "todo", label: "À faire" },
        { value: "in-progress", label: "En cours" },
        { value: "review", label: "À vérifier" },
        { value: "done", label: "Terminé" },
        { value: "urgent", label: "Urgent" }
    ];

    return (
        <div className="h-full flex flex-col space-y-4">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Mes Tâches</h1>
                    <p className="text-sm text-muted-foreground">Vue consolidée de toutes vos tâches</p>
                </div>
                <div className="flex items-center gap-2">
                    <CreateTaskDialog onCreate={handleCreateTask} />
                    {editingTask && (
                        <CreateTaskDialog
                            initialData={editingTask}
                            open={!!editingTask}
                            onOpenChange={(open) => !open && setEditingTask(null)}
                            onCreate={(task) => handleTaskUpdate(task as TaskItem)}
                        />
                    )}
                </div>
            </div>

            <Tabs defaultValue="list" className="flex-1 flex flex-col overflow-hidden">
                {/* Filters Toolbar & View Switcher */}
                <div className="flex items-center justify-between gap-2 p-1">
                    <div className="flex items-center gap-2 flex-1">
                        <Input
                            placeholder="Rechercher (Titre, tags)..."
                            value={filterText}
                            onChange={(e) => setFilterText(e.target.value)}
                            className="h-9 w-[250px] bg-background"
                        />

                        {/* Status Filter Popover */}
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline" size="sm" className={cn("h-9 border-dashed", statusFilter && "bg-secondary")}>
                                    <ListFilter className="mr-2 h-4 w-4" />
                                    {statusFilter ? statuses.find(s => s.value === statusFilter)?.label : "Statut"}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="p-0" align="start">
                                <Command>
                                    <CommandInput placeholder="Statut..." />
                                    <CommandList>
                                        <CommandEmpty>Aucun résultat.</CommandEmpty>
                                        <CommandGroup>
                                            <CommandItem onSelect={() => setStatusFilter(null)}>
                                                <div className={cn("mr-2 flex h-4 w-4 items-center justify-center")}>
                                                    {!statusFilter && <Check className="h-4 w-4" />}
                                                </div>
                                                Tous
                                            </CommandItem>
                                            {statuses.map(status => (
                                                <CommandItem key={status.value} onSelect={() => {
                                                    setStatusFilter(statusFilter === status.value ? null : status.value);
                                                }}>
                                                    <div className={cn("mr-2 flex h-4 w-4 items-center justify-center")}>
                                                        {statusFilter === status.value && <Check className="h-4 w-4" />}
                                                    </div>
                                                    {status.label}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>

                        <Button variant="outline" size="sm" className="h-9 border-dashed">
                            <SlidersHorizontal className="mr-2 h-4 w-4" /> Priorité
                        </Button>
                    </div>

                    <TabsList>
                        <TabsTrigger value="list">
                            <LayoutList className="h-4 w-4 mr-2" /> Liste
                        </TabsTrigger>
                        <TabsTrigger value="board">
                            <KanbanSquare className="h-4 w-4 mr-2" /> Tableau
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-hidden mt-2">
                    <TabsContent value="list" className="h-full mt-0">
                        <DataTable
                            columns={columns}
                            data={filteredTasks}
                            onRowClick={(task) => setSelectedTask(task)}
                            meta={{
                                onEdit: handleStartEdit,
                                onDelete: handleDeleteTask
                            }}
                        />
                    </TabsContent>
                    <TabsContent value="board" className="h-full mt-0 overflow-hidden">
                        <div className="h-full overflow-x-auto overflow-y-hidden">
                            <KanbanBoard
                                tasks={filteredTasks}
                                onTaskClick={(task) => setSelectedTask(task)}
                            />
                        </div>
                    </TabsContent>
                </div>
            </Tabs>

            <TaskDetailSheet
                task={selectedTask}
                open={!!selectedTask}
                onOpenChange={(open) => !open && setSelectedTask(null)}
                onUpdate={handleTaskUpdate}
            />
        </div>
    );
}
