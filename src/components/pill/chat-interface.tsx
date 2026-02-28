"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Mic, Image as ImageIcon, Paperclip, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PillAvatar } from "./pill-avatar";
import { cn } from "@/lib/utils";

import { PillContext, INITIAL_CONTEXT } from "@/types/pill";
import { toast } from "sonner";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
    attachments?: string[];
    urgencyLevel?: "advice" | "consultation" | "teleconsultation" | "emergency" | "uncertain";
}

const INITIAL_MESSAGE: Message = {
    id: "welcome",
    role: "assistant",
    content: "Bonjour, je suis PILL. Je suis là pour vous aider à trier et orienter vos demandes patients. Je ne remplace pas votre jugement clinique. Comment puis-je vous aider ?",
    timestamp: new Date(),
    urgencyLevel: "advice"
};

export function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
    const [context, setContext] = useState<PillContext>(INITIAL_CONTEXT);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, isTyping]);

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: inputValue,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        setIsTyping(true);

        // Call API
        try {
            const response = await fetch('/api/pill/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg.content,
                    context: context,
                    history: messages.map(m => ({ role: m.role, content: m.content }))
                })
            });

            if (!response.ok) throw new Error("Erreur service PILL");

            const data = await response.json();

            // Update Context
            if (data.updatedContext) setContext(data.updatedContext);

            const responseMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: data.message,
                timestamp: new Date(),
                urgencyLevel: data.urgencyLevel || "uncertain"
            };
            setMessages(prev => [...prev, responseMsg]);

        } catch (error) {
            console.error(error);
            toast.error("Impossible de joindre PILL. Vérifiez votre connexion.");
            // Fallback simplistic logic or just stop
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant", // System message disguised
                content: "Désolé, je rencontre une erreur de connexion. Veuillez réessayer.",
                timestamp: new Date(),
                urgencyLevel: "uncertain"
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-emerald-50/30">
                <div className="flex items-center gap-3">
                    <PillAvatar size="md" />
                    <div>
                        <h2 className="font-semibold text-slate-800">Assistant PILL</h2>
                        <p className="text-xs text-emerald-600 flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            En ligne - Aide au triage
                        </p>
                    </div>
                </div>
                <Button variant="ghost" size="icon">
                    <MoreVertical className="h-5 w-5 text-slate-500" />
                </Button>
            </div>

            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4 bg-slate-50/50">
                <div className="flex flex-col gap-6 pb-4">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex gap-3 max-w-[85%]",
                                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                            )}
                        >
                            {msg.role === "assistant" ? (
                                <PillAvatar className="mt-1 shrink-0" size="sm" />
                            ) : (
                                <Avatar className="h-8 w-8 mt-1 shrink-0 bg-slate-200">
                                    <AvatarFallback>MO</AvatarFallback>
                                </Avatar>
                            )}

                            <div className={cn(
                                "rounded-2xl px-4 py-3 text-sm shadow-sm",
                                msg.role === "assistant"
                                    ? cn(
                                        "bg-white border text-slate-700 rounded-tl-none",
                                        msg.urgencyLevel === "emergency" && "border-red-500 bg-red-50 text-red-900",
                                        msg.urgencyLevel === "consultation" && "border-yellow-500 bg-yellow-50",
                                        msg.urgencyLevel === "teleconsultation" && "border-orange-500 bg-orange-50"
                                    )
                                    : "bg-emerald-600 text-white rounded-tr-none"
                            )}>
                                <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                                <span className={cn(
                                    "text-[10px] block mt-1 opacity-70",
                                    msg.role === "assistant" ? "text-slate-400" : "text-emerald-100"
                                )}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-3 mr-auto max-w-[85%]">
                            <PillAvatar className="mt-1 shrink-0" size="sm" />
                            <div className="bg-white border rounded-2xl rounded-tl-none px-4 py-4 shadow-sm flex items-center gap-1">
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 bg-white border-t">
                <div className="relative flex items-end gap-2 bg-slate-50 border rounded-xl p-2 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-slate-600">
                        <Paperclip className="h-5 w-5" />
                    </Button>
                    <textarea // Standard textarea for auto-grow simple impl
                        className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 py-2 text-sm text-slate-800 placeholder:text-slate-400"
                        placeholder="Décrivez les symptômes ou posez une question..."
                        rows={1}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        style={{ height: "40px", minHeight: "40px" }} // Fixed for now, could be dynamic
                    />
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-slate-600">
                        <Mic className="h-5 w-5" />
                    </Button>
                    <Button
                        size="icon"
                        className={cn(
                            "h-9 w-9 transition-all",
                            inputValue.trim() ? "bg-emerald-600 hover:bg-emerald-700" : "bg-slate-200 text-slate-400 hover:bg-slate-300"
                        )}
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim()}
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
                <div className="mt-2 text-center">
                    <p className="text-[10px] text-slate-400">
                        PILL est une aide à la décision, pas un médecin. En cas d'urgence vitale, appelez le 15.
                    </p>
                </div>
            </div>
        </div>
    );
}
