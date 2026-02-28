export type Priority = "low" | "medium" | "high" | "urgent";

export type ItemStatus = "todo" | "in-progress" | "review" | "done" | "blocked" | "canceled";

export type UserStatus = "active" | "invited" | "suspended";

export type UserRole = "admin" | "member" | "guest";

export type InboxItemType = 'action' | 'mention' | 'alert' | 'access' | 'info';
export type InboxItemCategory = 'ordonnance' | 'commande' | 'stock' | 'system' | 'task';
export type InboxItemStatus = 'unread' | 'read' | 'treated' | 'archived';

export interface InboxItem {
    id: string;
    title: string;
    message: string;
    type: InboxItemType;
    category: InboxItemCategory;
    status: InboxItemStatus;
    priority: Priority;
    actionLabel?: string;
    actionLink?: string;
    createdAt: string;
    metadata?: any;
}

export interface Workspace {
    id: string;
    name: string;
    domain: string;
    plan: "free" | "pro" | "enterprise";
}

export interface User {
    id: string;
    email: string;
    name: string; // Display name (Pseudo or First+Last)
    pseudo?: string;
    firstName?: string;
    lastName?: string;
    initials: string;
    avatar?: string;
    role: UserRole;
    jobTitle?: string;
    status: UserStatus;
    workspaceId: string;
}

export interface Invitation {
    id: string;
    email: string;
    workspaceId: string;
    role: UserRole;
    token: string;
    expiresAt: string; // ISO Date
    status: "pending" | "accepted" | "expired";
    createdBy: string; // User ID
}

export interface Attachment {
    id: string;
    name: string;
    url: string;
    type: string;
    size: number;
}

export interface Comment {
    id: string;
    authorId: string;
    content: string;
    createdAt: string;
    attachments?: Attachment[];
}

export interface TaskItem {
    id: string;
    listId: string;
    title: string;
    description?: string;
    status: ItemStatus;
    priority: Priority;
    assigneeIds: string[];
    dueDate?: string;
    completedAt?: string;
    createdAt: string;
    tags: string[];
    commentsCount: number;
    attachmentsCount: number;
    comments?: Comment[];
}

export interface List {
    id: string;
    title: string;
    spaceId: string;
    description?: string;
}
