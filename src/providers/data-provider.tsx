"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
    Order, Supplier, Prescription, Rental, Book, Memo, DocumentFile,
    MOCK_ORDERS, MOCK_SUPPLIERS, MOCK_PRESCRIPTIONS, MOCK_TASKS, MOCK_INBOX, MOCK_RENTALS, MOCK_BOOKS, MOCK_MEMOS, MOCK_DOCUMENTS
} from "@/lib/mock-data";
import { TaskItem, InboxItem } from "@/types";

interface DataContextType {
    orders: Order[];
    suppliers: Supplier[];
    prescriptions: Prescription[];
    tasks: TaskItem[];
    inbox: InboxItem[];
    rentals: Rental[];
    books: Book[];
    memos: Memo[];
    documents: DocumentFile[];

    // Actions
    addOrder: (order: Order) => void;
    updateOrder: (order: Order) => void;
    deleteOrder: (id: string) => void;

    addSupplier: (supplier: Supplier) => void;
    updateSupplier: (supplier: Supplier) => void;
    deleteSupplier: (id: string) => void;

    // Add other actions as needed for other modules
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
    // Initialize state with mocks first to avoid hydration mismatch, then useEffect will load/save
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
    const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
    const [prescriptions, setPrescriptions] = useState<Prescription[]>(MOCK_PRESCRIPTIONS);
    const [tasks, setTasks] = useState<TaskItem[]>(MOCK_TASKS);
    const [inbox, setInbox] = useState<InboxItem[]>(MOCK_INBOX);
    const [rentals, setRentals] = useState<Rental[]>(MOCK_RENTALS);
    const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
    const [memos, setMemos] = useState<Memo[]>(MOCK_MEMOS);
    const [documents, setDocuments] = useState<DocumentFile[]>(MOCK_DOCUMENTS);

    const [isLoaded, setIsLoaded] = useState(false);

    // Initial Load
    useEffect(() => {
        const loadData = (key: string, setter: any, fallback: any) => {
            const stored = localStorage.getItem(`pharmup_${key}`);
            if (stored) {
                try {
                    setter(JSON.parse(stored));
                } catch (e) {
                    console.error(`Failed to parse ${key}`, e);
                    setter(fallback);
                }
            } else {
                setter(fallback);
            }
        };

        loadData('orders', setOrders, MOCK_ORDERS);
        loadData('suppliers', setSuppliers, MOCK_SUPPLIERS);
        // Add others...

        setIsLoaded(true);
    }, []);

    // Persistence Effects
    useEffect(() => { if (isLoaded) localStorage.setItem('pharmup_orders', JSON.stringify(orders)); }, [orders, isLoaded]);
    useEffect(() => { if (isLoaded) localStorage.setItem('pharmup_suppliers', JSON.stringify(suppliers)); }, [suppliers, isLoaded]);

    const addOrder = (order: Order) => setOrders(prev => [order, ...prev]);
    const updateOrder = (order: Order) => setOrders(prev => prev.map(o => o.id === order.id ? order : o));
    const deleteOrder = (id: string) => setOrders(prev => prev.filter(o => o.id !== id));

    const addSupplier = (supplier: Supplier) => setSuppliers(prev => [...prev, supplier]);
    const updateSupplier = (supplier: Supplier) => setSuppliers(prev => prev.map(s => s.id === supplier.id ? supplier : s));
    const deleteSupplier = (id: string) => setSuppliers(prev => prev.filter(s => s.id !== id));

    return (
        <DataContext.Provider value={{
            orders, suppliers, prescriptions, tasks, inbox, rentals, books, memos, documents,
            addOrder, updateOrder, deleteOrder,
            addSupplier, updateSupplier, deleteSupplier
        }}>
            {children}
        </DataContext.Provider>
    );
}

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error("useData must be used within a DataProvider");
    }
    return context;
};
