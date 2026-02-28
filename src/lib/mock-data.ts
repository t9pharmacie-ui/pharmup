
import {
    LayoutDashboard,
    CheckSquare,
    Inbox,
    CalendarDays,
    MessageSquare,
    FileText,
    Users,
    Building2,
    Pill,
    Truck,
    AlertTriangle,
    ClipboardList,
    LucideIcon,
    CalendarClock
} from "lucide-react";
import { TaskItem, User, Workspace, Invitation, InboxItem, Priority, Attachment, Comment } from "@/types";

export type FileType = 'pdf' | 'image' | 'spreadsheet' | 'other';

export interface DocumentFile {
    id: string;
    spaceId: string;
    originalFilename: string;
    displayName: string;
    type: FileType;
    mimeType: string;
    size: number;
    url: string; // Signed URL or internal path

    createdBy: string;
    createdAt: string; // ISO

    lastOpenedAt?: string; // ISO
    lastOpenedBy?: string;

    deletedAt?: string;
}


export interface NavSubItem {
    title: string;
    href: string;
    icon?: LucideIcon;
}

export interface NavItem {
    title: string;
    href: string;
    icon: LucideIcon;
    badge?: number;
    subItems?: NavSubItem[];
    variant?: "default" | "ghost" | "secondary" | "outline";
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export const MOCK_WORKSPACES: Workspace[] = [
    {
        id: "ws1",
        name: "Groupe PharmaSud",
        domain: "pharmasud",
        plan: "pro"
    }
];

export const MOCK_USER: User = {
    id: "u1",
    name: "Montassar Souir",
    firstName: "Montassar",
    lastName: "Souir",
    initials: "MS",
    role: "admin",
    jobTitle: "Pharmacien Titulaire",
    avatar: undefined,
    email: "montassar@pharmup.com",
    status: "active",
    workspaceId: "ws1"
};

export const MOCK_USERS: User[] = [
    MOCK_USER,
    {
        id: "u2",
        name: "Sarah Prevost",
        firstName: "Sarah",
        lastName: "Prevost",
        initials: "SP",
        role: "member",
        jobTitle: "Pharmacien Adjoint",
        email: "sarah@pharm.com",
        status: "active",
        workspaceId: "ws1"
    },
    {
        id: "u3",
        name: "Marc Dubourg",
        firstName: "Marc",
        lastName: "Dubourg",
        initials: "MD",
        role: "member",
        jobTitle: "Préparateur",
        email: "marc@pharm.com",
        status: "active",
        workspaceId: "ws1"
    },
];

export const MOCK_INVITATIONS: Invitation[] = [
    {
        id: "inv1",
        email: "julien.stagiaire@pharm.com",
        role: "guest",
        token: "token-stagiaire-123",
        workspaceId: "ws1",
        expiresAt: "2024-12-31T23:59:59",
        status: "pending",
        createdBy: "u1"
    }
];

export const WORKSPACE_NAVIGATION: NavGroup[] = [
    {
        title: "Principal",
        items: [
            { title: "Accueil", icon: LayoutDashboard, href: "/" },
            { title: "Mes Tâches", icon: CheckSquare, href: "/my-tasks" },
            { title: "Inbox", icon: Inbox, href: "/inbox", badge: 3 },
            { title: "Planificateur", icon: CalendarDays, href: "/planner" },
        ]
    },
    {
        title: "Espaces",
        items: [
            {
                title: "Pharmacie T9", icon: Building2, href: "/spaces/pharma-t9",
                subItems: [
                    { title: "Ordonnances", icon: Pill, href: "/spaces/pharma-t9/ordos" },
                    { title: "Commandes", icon: Truck, href: "/spaces/pharma-t9/orders" },
                    { title: "Locations", icon: CalendarClock, href: "/spaces/pharma-t9/rentals" },
                    { title: "Ruptures", icon: AlertTriangle, href: "/spaces/pharma-t9/shoratges" },
                ]
            },
            { title: "Équipe & RH", icon: Users, href: "/admin/users" },
        ]
    },
    {
        title: "Outils",
        items: [
            { title: "Assistant PILL", icon: Pill, href: "/pill-chat" }, // Keep it simple without variant for now, or add if needed
            { title: "Messages", icon: MessageSquare, href: "/chat" },
            { title: "Qualité & Proc.", icon: ClipboardList, href: "/spaces/pharma-t9/quality" },
            { title: "Documents", icon: FileText, href: "/spaces/pharma-t9/documents" },
        ]
    }
];

const TODAY = new Date();
const YESTERDAY = new Date(Date.now() - 86400000);
const TOMORROW = new Date(Date.now() + 86400000);
const LAST_WEEK = new Date(Date.now() - 7 * 86400000);

// Helper to format ISO
const toISO = (d: Date) => d.toISOString();

// --- Prescription & Binder Types ---

export type PrescriptionStatus = 'pending' | 'dispute' | 'flagged' | 'resolved' | 'canceled';
export type DisputeReason = 'rejection' | 'rights_expired' | 'no_insurance' | 'other';

export interface Prescription {
    id: string;
    spaceId: string;
    patientName?: string;
    status: PrescriptionStatus;
    disputeReason?: DisputeReason;
    priority: Priority;
    executionDate?: string; // ISO Date for Planner
    source: "paper" | "email" | "other";
    metadata?: any;

    // Attachments & Comments
    attachments: Attachment[];
    comments: Comment[];

    assigneeIds: string[];
    createdAt: string;
}

export interface PlannerEvent {
    id: string;
    title: string;
    startAt: string;
    endAt?: string;
    sourceType: "prescription" | "task" | "manual";
    sourceId: string;
    color?: string;
    link?: string;
}

// --- Order Binder Types ---

export type SupplierType = 'wholesaler' | 'lab' | 'para' | 'equipment' | 'other';
export type OrderStatus = 'transmitted' | 'received' | 'dispute' | 'resolved' | 'cancelled';

export interface Supplier {
    id: string;
    spaceId: string;
    name: string;
    type: SupplierType;
    contactInfo: {
        phone?: string;
        email?: string;
        contactPerson?: string;
    };
    conditions?: {
        minOrder?: number;
        deliveryDays?: string[]; // "Mon", "Tue"...
    };
    status: 'active' | 'inactive';
}

export interface Order {
    id: string;
    spaceId: string;
    supplierId: string;
    status: OrderStatus;

    transmissionDate: string; // ISO
    expectedDeliveryDate?: string; // ISO
    receivedDate?: string; // ISO

    receivedByUserId?: string;
    assignedToUserId?: string;
    dueDate?: string; // ISO for follow-up

    priority: Priority;

    // Attachments & Comments reused from broader types or extended here
    attachments: Attachment[];
    comments: Comment[]; // Reusing existing Comment type

    // Dispute info (embedded for MVP simplicity, or separate relation later)
    disputeReason?: string;
    disputeStatus?: 'open' | 'resolved';

    totalAmount?: number;
    reference?: string;

    createdAt: string;
}

export const MOCK_SUPPLIERS: Supplier[] = [
    {
        id: "s1",
        spaceId: "pharma-t9",
        name: "Cerp Rouen",
        type: "wholesaler",
        contactInfo: { phone: "0102030405", email: "contact@cerp.com" },
        status: "active"
    },
    {
        id: "s2",
        spaceId: "pharma-t9",
        name: "Boiron",
        type: "lab",
        contactInfo: { contactPerson: "M. Homeo" },
        status: "active"
    },
    {
        id: "s3",
        spaceId: "pharma-t9",
        name: "Pierre Fabre",
        type: "para",
        contactInfo: {},
        status: "active"
    }
];

export const MOCK_ORDERS: Order[] = [
    {
        id: "o1",
        spaceId: "pharma-t9",
        supplierId: "s1",
        status: "transmitted",
        transmissionDate: toISO(TODAY),
        expectedDeliveryDate: toISO(TOMORROW),
        priority: "medium",
        totalAmount: 1250.50,
        reference: "CMD-2024-001",
        attachments: [],
        comments: [],
        createdAt: toISO(TODAY)
    },
    {
        id: "o2",
        spaceId: "pharma-t9",
        supplierId: "s2",
        status: "received",
        transmissionDate: toISO(LAST_WEEK),
        receivedDate: toISO(YESTERDAY),
        receivedByUserId: "u2",
        priority: "low",
        attachments: [],
        comments: [],
        createdAt: toISO(LAST_WEEK)
    },
    {
        id: "o3",
        spaceId: "pharma-t9",
        supplierId: "s3",
        status: "dispute",
        disputeReason: "Produits manquants (2 cartons)",
        disputeStatus: "open",
        transmissionDate: toISO(YESTERDAY),
        assignedToUserId: "u1", // Montassar
        dueDate: toISO(TOMORROW),
        priority: "high",
        attachments: [],
        comments: [
            { id: "oc1", authorId: "u2", content: "Il manque les laits bébé.", createdAt: toISO(TODAY) }
        ],
        createdAt: toISO(YESTERDAY)
    }
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
    {
        id: "p1",
        spaceId: "pharma-t9",
        patientName: "Mme Dupont",
        status: "pending",
        priority: "high",
        executionDate: toISO(TOMORROW), // Planned for tomorrow
        source: "email",
        attachments: [
            { id: "a1", name: "scanner_ordo.pdf", url: "#", type: "application/pdf", size: 1024 }
        ],
        comments: [
            { id: "c1", authorId: "u2", content: "Vérifier disponibilité stock.", createdAt: toISO(YESTERDAY) }
        ],
        assigneeIds: ["u2"],
        createdAt: toISO(YESTERDAY),
    },
    {
        id: "p2",
        spaceId: "pharma-t9",
        patientName: "M. Martin",
        status: "dispute",
        disputeReason: "no_insurance",
        priority: "medium",
        source: "paper",
        attachments: [],
        comments: [],
        assigneeIds: [],
        createdAt: toISO(TODAY),
    },
    {
        id: "p3",
        spaceId: "pharma-t9",
        patientName: "Mme Petit",
        status: "flagged",
        priority: "urgent",
        source: "other",
        metadata: { flaggedReason: "Suspicion interaction" },
        attachments: [],
        comments: [{ id: "c2", authorId: "u1", content: "@Sarah Regarde ça stp.", createdAt: toISO(TODAY) }],
        assigneeIds: ["u1"],
        createdAt: toISO(TODAY),
    }
];


export const MOCK_TASKS: TaskItem[] = [
    {
        id: "t1",
        listId: "l1",
        title: "Préparation Ordonnance Mme Michu",
        description: "Ordonnance complexe, vérifier les interactions.",
        status: "in-progress",
        priority: "high",
        assigneeIds: ["u3", "u2"],
        dueDate: toISO(TODAY), // Due Today
        createdAt: toISO(YESTERDAY),
        tags: ["Ordonnance", "Livraison"],

        commentsCount: 2,
        attachmentsCount: 1,
        comments: [
            {
                id: "c1",
                authorId: "u2",
                content: "Attention, la patiente a signalé une allergie à la Pénicilline lors de son dernier passage.",
                createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
            },
            {
                id: "c2",
                authorId: "u3",
                content: "Noté, j'ai vérifié l'historique.",
                createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
            }
        ]
    },
    {
        id: "t2",
        listId: "l1",
        title: "Commande Boiron manquante",
        status: "todo",
        priority: "medium",
        assigneeIds: ["u2"],
        createdAt: toISO(TODAY),
        dueDate: toISO(TODAY), // Due TODAY
        tags: ["Commande", "Litige"],
        commentsCount: 0,
        attachmentsCount: 0
    },
    {
        id: "t3",
        listId: "l1",
        title: "Mise à jour procédure Stupéfiants",
        status: "review",
        priority: "low",
        assigneeIds: ["u1"],
        dueDate: toISO(TOMORROW), // Due Tomorrow
        createdAt: toISO(LAST_WEEK),
        tags: ["Qualité"],
        commentsCount: 5,
        attachmentsCount: 2,
        comments: [
            {
                id: "c3",
                authorId: "u1",
                content: "Il faudrait ajouter le nouveau formulaire de déclaration.",
                createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            }
        ]
    },
    {
        id: "t4",
        listId: "l1",
        title: "Rangement Réserve",
        status: "done",
        priority: "low",
        assigneeIds: ["u3"],
        createdAt: toISO(YESTERDAY),
        completedAt: toISO(YESTERDAY), // Done Yesterday
        tags: [],
        commentsCount: 0,
        attachmentsCount: 0
    },
    {
        id: "t5",
        listId: "l1",
        title: "Commander Vaccins Grippe",
        status: "todo",
        priority: "urgent",
        assigneeIds: ["u1"],
        dueDate: toISO(YESTERDAY), // Overdue (Yesterday) -> Should roll over to Today view
        createdAt: toISO(LAST_WEEK),
        tags: ["Stock"],
        commentsCount: 1,
        attachmentsCount: 0,
        comments: [
            {
                id: "c4",
                authorId: "u1",
                content: "Vérifier les dates de péremption du stock actuel avant de commander.",
                createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
            }
        ]
    }
];

export const MOCK_INBOX: InboxItem[] = [
    {
        id: "ibx1",
        title: "Ordonnance à valider - Mme Dupont",
        message: "Ordonnance sécurisée nécessitant une double validation avant délivrance.",
        type: "action",
        category: "ordonnance",
        status: "unread",
        priority: "high",
        actionLabel: "Valider",
        actionLink: "/spaces/pharma-t9/ordos/123",
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    },
    {
        id: "ibx2",
        title: "Rupture Stock : Doliprane 1000mg",
        message: "Le stock est passé sous le seuil critique (5 boîtes). Commande recommandée.",
        type: "alert",
        category: "stock",
        status: "unread",
        priority: "urgent",
        actionLabel: "Commander",
        actionLink: "/spaces/pharma-t9/orders/new?ref=doli1000",
        createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    },
    {
        id: "ibx3",
        title: "Sarah t'a mentionné",
        message: "Peux-tu vérifier le dossier de M. Martin ? Il manque la carte mutuelle.",
        type: "mention",
        category: "task",
        status: "read",
        priority: "medium",
        actionLabel: "Voir Tâche",
        actionLink: "/my-tasks?taskId=t1",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    },
    {
        id: "ibx4",
        title: "Accès Admin accordé",
        message: "Tu as désormais les droits d'administration sur l'espace Pharmacie T9.",
        type: "access",
        category: "system",
        status: "read",
        priority: "low",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    },
    {
        id: "ibx5",
        title: "Procédure Stupéfiants mise à jour",
        message: "Une nouvelle version de la procédure de délivrance est disponible.",
        type: "info",
        category: "system",
        status: "unread",
        priority: "medium",
        actionLabel: "Lire",
        actionLink: "/docs/proc-stups-v2",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    }
];
// --- Rental Binder Types ---

export type RentalStatus = 'active' | 'completed' | 'overdue' | 'cancelled';
export type BillingType = 'weekly' | 'monthly';
export type BillingStatus = 'due' | 'paid' | 'overdue' | 'cancelled';
export type EquipmentType = 'bed' | 'breast_pump' | 'aerosol' | 'wheelchair' | 'suction' | 'oxygen' | 'other';

export interface BillingOccurrence {
    id: string;
    rentalId: string;
    dueDate: string; // ISO
    amount?: number;
    status: BillingStatus;
    assignedToUserId?: string;
    paidAt?: string; // ISO
    notes?: string;
}

export interface Rental {
    id: string;
    spaceId: string;

    // Patient Info
    patientLastName: string;
    patientFirstName: string;
    patientAddress?: string;
    patientPhone?: string;
    patientEmail?: string;

    // Equipment Info
    equipmentType: EquipmentType;
    equipmentDetails?: string;

    // Rental Terms
    startDate: string; // ISO
    endDate?: string; // ISO
    deposit?: number;
    billingType: BillingType;

    // Status
    status: RentalStatus;
    returnDateActual?: string; // ISO

    // Metadata
    notes?: string;
    attachments: Attachment[];
    comments: Comment[];

    // Billing Schedule (Embedded for MVP)
    occurrences: BillingOccurrence[];

    createdAt: string; // ISO
}

export const MOCK_RENTALS: Rental[] = [
    {
        id: "r1",
        spaceId: "pharma-t9",
        patientLastName: "Michu",
        patientFirstName: "Germaine",
        patientAddress: "12 Rue des Lilas, 31000 Toulouse",
        patientPhone: "06 01 02 03 04",
        equipmentType: "bed",
        equipmentDetails: "Lit médicalisé électrique 3 fonctions",
        startDate: toISO(new Date("2024-01-01")),
        billingType: "monthly",
        status: "active",
        deposit: 150,
        attachments: [],
        comments: [],
        occurrences: [
            { id: "bo1", rentalId: "r1", dueDate: toISO(new Date("2024-02-01")), status: "paid", paidAt: toISO(new Date("2024-02-02")), amount: 25 },
            { id: "bo2", rentalId: "r1", dueDate: toISO(new Date("2024-03-01")), status: "due", amount: 25 }
        ],
        createdAt: toISO(new Date("2024-01-01"))
    },
    {
        id: "r2",
        spaceId: "pharma-t9",
        patientLastName: "Durand",
        patientFirstName: "Paul",
        equipmentType: "aerosol",
        equipmentDetails: "Omron C28",
        startDate: toISO(new Date("2024-02-15")),
        billingType: "weekly",
        status: "active",
        attachments: [],
        comments: [],
        occurrences: [
            { id: "bo3", rentalId: "r2", dueDate: toISO(new Date("2024-02-22")), status: "overdue", amount: 10 }
        ],
        createdAt: toISO(new Date("2024-02-15"))
    }
];

// --- Quality & Procedures Module Types ---

export type PublicationStatus = 'draft' | 'published' | 'archived';
export type VisibilityLevel = 'public' | 'role_restricted' | 'private';
export type BlockType = 'text' | 'heading' | 'image' | 'alert' | 'checklist' | 'pdf_embed';

export interface ContentBlock {
    id: string;
    type: BlockType;
    content: any; // Flexible JSON content
    orderIndex: number;
}

export interface Page {
    id: string;
    chapterId: string;
    title: string;
    blocks: ContentBlock[];
    orderIndex: number;
    updatedAt: string; // ISO
}

export interface Chapter {
    id: string;
    bookId: string;
    title: string;
    pages: Page[];
    orderIndex: number;
}

export interface Book {
    id: string;
    spaceId: string;
    title: string;
    description?: string;
    category: string; // e.g., 'RH', 'Clinique'
    status: PublicationStatus;
    visibility: VisibilityLevel;
    updatedAt: string; // ISO
    chapters?: Chapter[]; // Hierarchy
    authorId?: string;
}

export interface Memo {
    id: string;
    spaceId: string;
    title: string;
    tags: string[];
    isPinned: boolean;
    blocks: ContentBlock[];
    updatedAt: string; // ISO
}

export const MOCK_BOOKS: Book[] = [
    {
        id: "b1",
        spaceId: "pharma-t9",
        title: "Procédures RH & Paie",
        description: "Guide complet pour la gestion des plannings, congés et fiches de paie.",
        category: "Administratif",
        status: "published",
        visibility: "public",
        updatedAt: toISO(new Date("2024-01-10")),
        authorId: "u1", // Montassar
        chapters: [
            {
                id: "ch1",
                bookId: "b1",
                title: "Gestion des Congés",
                orderIndex: 0,
                pages: [
                    {
                        id: "pg1",
                        chapterId: "ch1",
                        title: "Comment poser ses CP ?",
                        orderIndex: 0,
                        updatedAt: toISO(new Date("2024-01-10")),
                        blocks: [
                            {
                                id: "blk1",
                                type: "text",
                                orderIndex: 0,
                                content: { html: "<p>Les demandes de congés doivent être faites <strong>1 mois à l'avance</strong> via le portail RH.</p>" }
                            },
                            {
                                id: "blk2",
                                type: "alert",
                                orderIndex: 1,
                                content: { variant: "warning", title: "Période estivale", text: "Priorité aux parents d'enfants scolarisés." }
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "b2",
        spaceId: "pharma-t9",
        title: "Délivrance Stupéfiants",
        description: "Règles strictes de délivrance, enregistrement et stockage des stupéfiants.",
        category: "Clinique",
        status: "published",
        visibility: "role_restricted",
        updatedAt: toISO(new Date("2024-01-15")),
        authorId: "u1"
    }
];

export const MOCK_MEMOS: Memo[] = [
    {
        id: "m1",
        spaceId: "pharma-t9",
        title: "Taux TVA 2024",
        tags: ["Facturation", "Fiscalité"],
        isPinned: true,
        updatedAt: toISO(new Date("2024-01-01")),
        blocks: [
            { id: "mb1", type: "text", orderIndex: 0, content: { html: "<p>Médicaments remboursables : <strong>2.1%</strong><br>Médicaments non-remb : <strong>10%</strong><br>Para : <strong>20%</strong></p>" } }
        ]
    },
    {
        id: "m2",
        spaceId: "pharma-t9",
        title: "Numéros Urgence",
        tags: ["Sécurité"],
        isPinned: true,
        updatedAt: toISO(new Date("2024-01-01")),
        blocks: []
    }
];

// --- Document Binder Types ---

export const MOCK_DOCUMENTS: DocumentFile[] = [
    {
        id: "d1",
        spaceId: "pharma-t9",
        originalFilename: "Procedure_RH_v2.pdf",
        displayName: "Procédure RH - Congés 2024",
        type: "pdf",
        mimeType: "application/pdf",
        size: 1024 * 1024 * 1.5, // 1.5MB
        url: "#",
        createdBy: "u1",
        createdAt: toISO(new Date("2024-01-12")),
        lastOpenedAt: toISO(YESTERDAY),
        lastOpenedBy: "u2"
    },
    {
        id: "d2",
        spaceId: "pharma-t9",
        originalFilename: "Facture_Labo_X.png",
        displayName: "Facture Labo X - Janvier",
        type: "image",
        mimeType: "image/png",
        size: 1024 * 500, // 500KB
        url: "#",
        createdBy: "u2",
        createdAt: toISO(new Date("2024-01-10")),
        lastOpenedAt: toISO(new Date("2024-01-12"))
    },
    {
        id: "d3",
        spaceId: "pharma-t9",
        originalFilename: "Ordonnance_XYZ.jpg",
        displayName: "Scan Ordonnance - Mme Michu",
        type: "image",
        mimeType: "image/jpeg",
        size: 1024 * 750, // 750KB
        url: "#",
        createdBy: "u1",
        createdAt: toISO(new Date("2024-01-09"))
    },
    {
        id: "d4",
        spaceId: "pharma-t9",
        originalFilename: "Inventaire_2023.pdf",
        displayName: "Inventaire 2023 - Final",
        type: "pdf",
        mimeType: "application/pdf",
        size: 1024 * 1024 * 5, // 5MB
        url: "#",
        createdBy: "u1",
        createdAt: toISO(new Date("2023-12-31")),
        lastOpenedAt: toISO(new Date("2024-01-01"))
    }
];
