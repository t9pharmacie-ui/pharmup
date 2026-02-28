import { ChatInterface } from "@/components/pill/chat-interface";
import { Info } from "lucide-react";

export default function PillChatPage() {
    return (
        <div className="h-full flex flex-col space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Assistant PILL</h1>
                    <p className="text-sm text-muted-foreground">Votre copilote pour l'orientation et le conseil</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-100">
                    <Info className="h-3 w-3" />
                    <span>Mode Démonstration</span>
                </div>
            </div>

            <div className="flex-1 h-[calc(100vh-140px)]">
                <ChatInterface />
            </div>
        </div>
    );
}
