"use client";

import { useState } from "react";
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileType, DocumentFile } from "@/lib/mock-data";
import { FileText, Image as ImageIcon, MoreHorizontal, Eye, Download, Trash, Pencil, File } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface DocumentsTableProps {
    data: DocumentFile[];
    onRename: (id: string, newName: string) => void;
    onDelete: (id: string) => void;
    onPreview: (file: DocumentFile) => void;
}

const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

const getFileIcon = (type: FileType) => {
    switch (type) {
        case "pdf":
            return <FileText className="h-4 w-4 text-red-500" />;
        case "image":
            return <ImageIcon className="h-4 w-4 text-blue-500" />;
        default:
            return <File className="h-4 w-4 text-gray-500" />;
    }
};

export function DocumentsTable({ data, onRename, onDelete, onPreview }: DocumentsTableProps) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = useState({});

    // Inline Rename State
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingName, setEditingName] = useState("");

    const startEditing = (file: DocumentFile) => {
        setEditingId(file.id);
        setEditingName(file.displayName);
    };

    const saveEditing = () => {
        if (editingId && editingName.trim()) {
            onRename(editingId, editingName);
            setEditingId(null);
        }
    };

    const columns: ColumnDef<DocumentFile>[] = [
        {
            accessorKey: "type",
            header: "Type",
            cell: ({ row }) => <div className="pl-2">{getFileIcon(row.getValue("type"))}</div>,
            size: 50,
        },
        {
            accessorKey: "displayName",
            header: "Nom",
            cell: ({ row }) => {
                const file = row.original;
                if (editingId === file.id) {
                    return (
                        <div className="flex items-center gap-2">
                            <Input
                                value={editingName}
                                onChange={(e) => setEditingName(e.target.value)}
                                className="h-8 w-[200px]"
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") saveEditing();
                                    if (e.key === "Escape") setEditingId(null);
                                }}
                                onBlur={saveEditing}
                            />
                        </div>
                    )
                }
                return (
                    <div className="flex flex-col">
                        <span className="font-medium cursor-pointer hover:underline" onClick={() => onPreview(file)}>
                            {row.getValue("displayName")}
                        </span>
                        <span className="text-xs text-muted-foreground">{file.originalFilename}</span>
                    </div>
                );
            },
        },
        {
            accessorKey: "createdAt",
            header: "Ajouté le",
            cell: ({ row }) => {
                return <span className="text-muted-foreground">{format(new Date(row.getValue("createdAt")), "dd MMM yyyy", { locale: fr })}</span>;
            },
        },
        {
            accessorKey: "size",
            header: "Taille",
            cell: ({ row }) => <span className="text-muted-foreground font-mono text-xs">{formatFileSize(row.getValue("size"))}</span>,
        },
        {
            accessorKey: "lastOpenedAt",
            header: "Ouvert le",
            cell: ({ row }) => {
                const date = row.getValue("lastOpenedAt") as string | undefined;
                if (!date) return <span className="text-muted-foreground">-</span>;
                return <span className="text-muted-foreground text-xs">{format(new Date(date), "dd MMM yyyy HH:mm", { locale: fr })}</span>;
            },
        },
        {
            id: "actions",
            enableHiding: false,
            cell: ({ row }) => {
                const file = row.original;

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onPreview(file)}>
                                <Eye className="mr-2 h-4 w-4" /> Prévisualiser
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => startEditing(file)}>
                                <Pencil className="mr-2 h-4 w-4" /> Renommer
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Download className="mr-2 h-4 w-4" /> Télécharger
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600 focus:text-red-600" onClick={() => onDelete(file.id)}>
                                <Trash className="mr-2 h-4 w-4" /> Supprimer
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    });

    return (
        <div className="w-full space-y-4">
            <div className="flex items-center py-4">
                <Input
                    placeholder="Filtrer les fichiers..."
                    value={(table.getColumn("displayName")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("displayName")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />
            </div>
            <div className="rounded-md border bg-white">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    Aucun fichier trouvé.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="flex-1 text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length} sur{" "}
                    {table.getFilteredRowModel().rows.length} ligne(s) sélectionnée(s).
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Précédent
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Suivant
                    </Button>
                </div>
            </div>
        </div>
    );
}
