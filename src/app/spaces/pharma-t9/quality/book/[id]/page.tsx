"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { MOCK_BOOKS, Book, Chapter, Page } from "@/lib/mock-data";
import { BlockRenderer } from "@/components/quality/block-renderer";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ChevronRight, FileText, ChevronLeft, Menu, StickyNote } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function BookReaderPage() {
    const params = useParams();
    const bookId = "b1"; // Mock ID, normally params.id
    const book = MOCK_BOOKS.find(b => b.id === bookId);

    // State for navigation
    const [activePageId, setActivePageId] = useState<string>("pg1");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    if (!book) return <div>Livre non trouvé</div>;

    // Helper to find active page data
    const activePage = book.chapters?.flatMap(c => c.pages).find(p => p.id === activePageId);

    const NavigationContent = () => (
        <div className="py-4">
            <h2 className="px-4 text-lg font-bold mb-4 flex items-center gap-2">
                <Button variant="ghost" size="icon" className="-ml-2 h-8 w-8" asChild>
                    <a href="/spaces/pharma-t9/quality"><ChevronLeft className="h-4 w-4" /></a>
                </Button>
                {book.title}
            </h2>
            <div className="space-y-4">
                {book.chapters?.map((chapter) => (
                    <div key={chapter.id}>
                        <h3 className="px-4 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                            {chapter.title}
                        </h3>
                        <div className="space-y-0.5">
                            {chapter.pages.map((page) => (
                                <button
                                    key={page.id}
                                    onClick={() => {
                                        setActivePageId(page.id);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors ${activePageId === page.id
                                            ? "bg-slate-100 text-primary font-medium border-r-2 border-primary"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                        }`}
                                >
                                    <FileText className="h-3.5 w-3.5 shrink-0" />
                                    {page.title}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-white">
            {/* Desktop Sidebar */}
            <div className="hidden md:flex w-72 flex-col border-r bg-slate-50/50">
                <ScrollArea className="flex-1">
                    <NavigationContent />
                </ScrollArea>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Header */}
                <div className="md:hidden border-b p-4 flex items-center gap-3">
                    <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon"><Menu className="h-4 w-4" /></Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 w-80">
                            <NavigationContent />
                        </SheetContent>
                    </Sheet>
                    <span className="font-semibold truncate">{book.title}</span>
                </div>

                {/* Main Content */}
                <ScrollArea className="flex-1">
                    <div className="max-w-3xl mx-auto px-8 py-12">
                        {activePage ? (
                            <div className="space-y-8 animate-in fade-in duration-500">
                                <div>
                                    <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                                        {book.chapters?.find(c => c.id === activePage.chapterId)?.title}
                                        <ChevronRight className="h-3 w-3" />
                                    </div>
                                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                                        {activePage.title}
                                    </h1>
                                </div>

                                <Separator />

                                <div className="space-y-2">
                                    {activePage.blocks.map((block) => (
                                        <BlockRenderer key={block.id} block={block} />
                                    ))}
                                </div>

                                {/* Footer Navigation */}
                                <div className="mt-16 pt-8 border-t flex justify-between">
                                    <Button variant="outline">Précédent</Button>
                                    <Button variant="outline">Suivant</Button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 text-muted-foreground">
                                Sélectionner une page pour commencer la lecture.
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </div>

            {/* Right Panel: User Notes (Placeholder) */}
            <div className="hidden xl:flex w-80 border-l bg-slate-50/30 flex-col">
                <div className="p-4 border-b bg-white">
                    <h3 className="font-semibold flex items-center gap-2">
                        <StickyNote className="h-4 w-4" /> Mes Notes
                    </h3>
                </div>
                <div className="flex-1 p-4 text-sm text-muted-foreground italic text-center pt-20">
                    Cliquez sur "Ajouter une note" pour annoter cette page.
                </div>
                <div className="p-4 border-t bg-white">
                    <Button className="w-full" variant="outline" size="sm">
                        + Ajouter une note
                    </Button>
                </div>
            </div>
        </div>
    );
}
