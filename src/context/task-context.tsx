"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TaskItem } from "@/types";
import { MOCK_TASKS } from "@/lib/mock-data";

interface TaskContextType {
    tasks: TaskItem[];
    addTask: (task: TaskItem) => void;
    updateTask: (task: TaskItem) => void;
    deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
    const [tasks, setTasks] = useState<TaskItem[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // Initialize from localStorage or Mock Data on mount
    useEffect(() => {
        const storedTasks = localStorage.getItem("pharmup-tasks");
        if (storedTasks) {
            try {
                setTasks(JSON.parse(storedTasks));
            } catch (e) {
                console.error("Failed to parse tasks from localStorage", e);
                setTasks(MOCK_TASKS);
            }
        } else {
            // First time load: use mocks
            setTasks(MOCK_TASKS);
        }
        setIsInitialized(true);
    }, []);

    // Sync to localStorage whenever tasks change
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("pharmup-tasks", JSON.stringify(tasks));
        }
    }, [tasks, isInitialized]);

    const addTask = (task: TaskItem) => {
        setTasks((prev) => [task, ...prev]);
    };

    const updateTask = (updatedTask: TaskItem) => {
        setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    };

    const deleteTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    if (!isInitialized) {
        return null; // or a loading spinner
    }

    return (
        <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error("useTasks must be used within a TaskProvider");
    }
    return context;
}
