"use client";

import { useState } from "react";
import { MOCK_BOOKS, MOCK_MEMOS, Book, Memo } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Book as BookIcon, FileText, Pin, MoreVertical } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function QualityLibraryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
    const [memos, setMemos] = useState<Memo[]>(MOCK_MEMOS);

    const filteredBooks = books.filter(b =>
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredMemos = memos.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const pinnedMemos = filteredMemos.filter(m => m.isPinned);
    const otherMemos = filteredMemos.filter(m => !m.isPinned);

    return (
        <div className="h-full flex flex-col p-8 max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Qualité & Procédures</h1>
                    <p className="text-muted-foreground">Bibliothèque des manuels opératoires et fiches réflexes.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Rechercher une procédure..."
                            className="pl-9"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Nouveau
                    </Button>
                </div>
            </div>

            {/* Quick Access Memos */}
            {pinnedMemos.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider">
                        <Pin className="h-4 w-4" /> Fiches Réflexes (Épinglées)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {pinnedMemos.map(memo => (
                            <Card key={memo.id} className="hover:bg-slate-50 cursor-pointer transition-colors border-l-4 border-l-amber-400">
                                <CardHeader className="p-4 pb-2">
                                    <CardTitle className="text-base flex items-start justify-between">
                                        {memo.title}
                                        {/* <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1 -mr-2"><MoreVertical className="h-3 w-3" /></Button> */}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0">
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {memo.tags.map(tag => (
                                            <Badge key={tag} variant="secondary" className="text-xs font-normal">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Library */}
            <Tabs defaultValue="books" className="space-y-6">
                <TabsList>
                    <TabsTrigger value="books" className="gap-2"><BookIcon className="h-4 w-4" /> Manuels ({filteredBooks.length})</TabsTrigger>
                    <TabsTrigger value="memos" className="gap-2"><FileText className="h-4 w-4" /> Tous les Memos ({filteredMemos.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="books" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredBooks.map(book => (
                            <Card key={book.id} className="group hover:shadow-md transition-all cursor-pointer">
                                <CardHeader>
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                            {book.category}
                                        </Badge>
                                        {book.status !== 'published' && <Badge variant="secondary">{book.status}</Badge>}
                                    </div>
                                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                        {book.title}
                                    </CardTitle>
                                    <CardDescription className="line-clamp-2">
                                        {book.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardFooter className="text-xs text-muted-foreground border-t pt-4 flex justify-between">
                                    <span>Mis à jour le {format(new Date(book.updatedAt), "d MMM yyyy", { locale: fr })}</span>
                                    <span>{book.chapters?.length || 0} chapitres</span>
                                </CardFooter>
                            </Card>
                        ))}
                        {filteredBooks.length === 0 && (
                            <div className="col-span-full text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                                Aucune procédure trouvée pour "{searchQuery}".
                            </div>
                        )}
                    </div>
                </TabsContent>

                <TabsContent value="memos">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {filteredMemos.map(memo => (
                            <Card key={memo.id} className="hover:bg-slate-50 cursor-pointer">
                                <CardHeader className="p-4">
                                    <CardTitle className="text-base">{memo.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0">
                                    <div className="flex flex-wrap gap-1">
                                        {memo.tags.map(tag => (
                                            <Badge key={tag} variant="secondary" className="text-xs">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
