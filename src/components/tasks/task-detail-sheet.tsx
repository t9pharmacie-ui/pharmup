"use client";

import { useState } from "react";
import { TaskItem, Comment } from "@/types";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calendar, Flag, User as UserIcon, Tag, CheckCircle2, Check, XCircle, Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_USERS } from "@/lib/mock-data";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MoreHorizontal, Pencil, Trash } from "lucide-react";

interface TaskDetailSheetProps {
    task: TaskItem | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onUpdate?: (updatedTask: TaskItem) => void;
}

const getUser = (id: string) => MOCK_USERS.find(u => u.id === id);

export function TaskDetailSheet({ task, open, onOpenChange, onUpdate }: TaskDetailSheetProps) {
    if (!task) return null;

    const [newComment, setNewComment] = useState("");
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
    const [editedContent, setEditedContent] = useState("");

    const handleAddComment = () => {
        if (!newComment.trim() || !onUpdate) return;
        const comment: Comment = {
            id: `c-${Date.now()}`,
            authorId: "u1", // Mock user ID (Montassar)
            content: newComment,
            createdAt: new Date().toISOString()
        };
        const updatedComments = [...(task.comments || []), comment];
        onUpdate({ ...task, comments: updatedComments, commentsCount: updatedComments.length });
        setNewComment("");
    };

    const handleDeleteComment = (commentId: string) => {
        if (!onUpdate) return;
        const updatedComments = (task.comments || []).filter(c => c.id !== commentId);
        onUpdate({ ...task, comments: updatedComments, commentsCount: updatedComments.length });
    };

    const handleStartEdit = (comment: Comment) => {
        setEditingCommentId(comment.id);
        setEditedContent(comment.content);
    };

    const handleSaveEdit = () => {
        if (!onUpdate || !editingCommentId) return;

        const updatedComments = (task.comments || []).map(c => {
            if (c.id === editingCommentId) {
                return { ...c, content: editedContent };
            }
            return c;
        });

        onUpdate({ ...task, comments: updatedComments });
        setEditingCommentId(null);
        setEditedContent("");
    };

    const handleCancelEdit = () => {
        setEditingCommentId(null);
        setEditedContent("");
    };

    const handleAssignUser = (userId: string) => {
        if (!onUpdate) return;

        const isAssigned = task.assigneeIds.includes(userId);
        let newAssignees;

        if (isAssigned) {
            newAssignees = task.assigneeIds.filter(id => id !== userId);
        } else {
            newAssignees = [...task.assigneeIds, userId];
        }

        onUpdate({
            ...task,
            assigneeIds: newAssignees
        });
    };

    const handleStatusChange = (newStatus: any) => {
        if (!onUpdate) return;
        onUpdate({
            ...task,
            status: newStatus
        });
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-xl w-[90%] overflow-y-auto">
                <SheetHeader className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-muted-foreground mr-auto">
                            {task.listId} / #{task.id}
                        </Badge>
                        <div className="flex items-center gap-2">
                            <Button
                                size="sm"
                                variant="outline"
                                className="text-destructive border-destructive/20 bg-destructive/5 hover:bg-destructive/10 gap-2"
                                onClick={() => handleStatusChange("canceled")}
                            >
                                <XCircle className="h-4 w-4" />
                                Rejetée
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                className={cn(
                                    "gap-2",
                                    task.status === 'done' ? "bg-green-100 text-green-700 border-green-200" : "text-green-600 border-green-200 bg-green-50 hover:bg-green-100"
                                )}
                                onClick={() => handleStatusChange(task.status === 'done' ? 'todo' : 'done')}
                            >
                                <CheckCircle2 className="h-4 w-4" />
                                {task.status === 'done' ? 'Rouvrir' : 'Terminée'}
                            </Button>
                        </div>
                    </div>
                    <div>
                        <SheetTitle className="text-xl font-bold">{task.title}</SheetTitle>
                    </div>
                </SheetHeader>

                <div className="grid gap-6 py-6">
                    {/* Meta Data Row */}
                    <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 min-w-[120px]">
                            <span className="text-muted-foreground text-xs uppercase w-16">Statut</span>
                            <Badge>{task.status}</Badge>
                        </div>
                        <div className="flex items-center gap-2 min-w-[120px]">
                            <span className="text-muted-foreground text-xs uppercase w-16">Priorité</span>
                            <div className="flex items-center gap-1">
                                <Flag className="h-3 w-3" />
                                <span className="capitalize">{task.priority}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 min-w-[120px]">
                            <span className="text-muted-foreground text-xs uppercase w-16">Échéance</span>
                            <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "--"}</span>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    {/* Description */}
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Description</h4>
                        <div className="text-sm text-muted-foreground whitespace-pre-wrap p-3 bg-secondary/30 rounded-md min-h-[100px]">
                            {task.description || "Aucune description fournie."}
                        </div>
                    </div>

                    {/* Assignees */}
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            Assigné à
                        </h4>
                        <div className="flex gap-2 flex-wrap">
                            {task.assigneeIds.map(id => {
                                const user = getUser(id);
                                if (!user) return null;
                                return (
                                    <div key={id} className="flex items-center gap-2 bg-secondary/50 px-2 py-1 rounded-full border">
                                        <Avatar className="h-5 w-5">
                                            <AvatarImage src={user.avatar} />
                                            <AvatarFallback className="text-[9px]">{user.initials}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-xs">{user.name}</span>
                                    </div>
                                )
                            })}

                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="ghost" size="sm" className="h-7 w-7 rounded-full p-0 border border-dashed">
                                        <span className="text-xs">+</span>
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="p-0 w-[200px]" align="start">
                                    <Command>
                                        <CommandInput placeholder="Assigner..." />
                                        <CommandList>
                                            <CommandEmpty>Aucun utilisateur.</CommandEmpty>
                                            <CommandGroup heading="Membres">
                                                {MOCK_USERS.map(user => (
                                                    <CommandItem key={user.id} onSelect={() => handleAssignUser(user.id)}>
                                                        <div className={cn("mr-2 flex h-4 w-4 items-center justify-center")}>
                                                            {task.assigneeIds.includes(user.id) && <Check className="h-4 w-4" />}
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Avatar className="h-4 w-4">
                                                                <AvatarImage src={user.avatar} />
                                                                <AvatarFallback className="text-[8px]">{user.initials}</AvatarFallback>
                                                            </Avatar>
                                                            <span>{user.name}</span>
                                                        </div>
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    <Separator />

                    {/* Tabs Placeholder */}
                    {/* Comments Section */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            Activité & Commentaires
                            <Badge variant="secondary" className="text-[10px] h-5 px-1">{task.comments?.length || 0}</Badge>
                        </h4>

                        <div className="space-y-4">
                            {/* Input Area */}
                            <div className="flex gap-3">
                                <Avatar className="h-8 w-8 mt-1">
                                    <AvatarFallback className="bg-primary/10 text-primary text-xs">MS</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 space-y-2">
                                    <textarea
                                        className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                                        placeholder="Écrire une remarque..."
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleAddComment();
                                            }
                                        }}
                                    />
                                    <div className="flex justify-end">
                                        <Button size="sm" onClick={handleAddComment} disabled={!newComment.trim()}>
                                            <Send className="w-3 h-3 mr-2" />
                                            Envoyer
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* List */}
                            <div className="space-y-4">
                                {task.comments?.map(comment => (
                                    <div key={comment.id} className="flex gap-3 group">
                                        <Avatar className="h-8 w-8 border">
                                            {/* Mock User Avatar based on ID or fallback */}
                                            <AvatarFallback className="text-[10px]">{comment.authorId === 'u1' ? 'MS' : '??'}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-foreground">
                                                    {comment.authorId === 'u1' ? 'Montassar Souir' : 'Utilisateur'}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(comment.createdAt).toLocaleString()}
                                                </span>
                                            </div>

                                            {editingCommentId === comment.id ? (
                                                <div className="space-y-2">
                                                    <textarea
                                                        className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                                        value={editedContent}
                                                        onChange={(e) => setEditedContent(e.target.value)}
                                                    />
                                                    <div className="flex gap-2">
                                                        <Button size="sm" onClick={handleSaveEdit}>Enregistrer</Button>
                                                        <Button size="sm" variant="ghost" onClick={handleCancelEdit}>Annuler</Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="group relative">
                                                    <p className="text-sm text-foreground/80 leading-snug pr-8">
                                                        {comment.content}
                                                    </p>
                                                    {/* Action Menu - showed on hover */}
                                                    <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-muted">
                                                                    <MoreHorizontal className="h-3 w-3" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem onClick={() => handleStartEdit(comment)}>
                                                                    <Pencil className="mr-2 h-3.5 w-3.5" />
                                                                    Modifier
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => handleDeleteComment(comment.id)}>
                                                                    <Trash className="mr-2 h-3.5 w-3.5" />
                                                                    Supprimer
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {(!task.comments || task.comments.length === 0) && (
                                    <div className="text-center py-6 text-sm text-muted-foreground">
                                        Aucun commentaire pour le moment.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
