"use client";

import { ContentBlock } from "@/lib/mock-data";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertTriangle, Info, CheckCircle2 } from "lucide-react";

interface BlockRendererProps {
    block: ContentBlock;
}

export function BlockRenderer({ block }: BlockRendererProps) {
    switch (block.type) {
        case "text":
            return (
                <div
                    className="prose prose-slate max-w-none text-slate-700"
                    dangerouslySetInnerHTML={{ __html: block.content.html }}
                />
            );

        case "heading":
            const Tag = block.content.level === 1 ? 'h2' : 'h3';
            return <Tag className="font-bold text-slate-900 mt-6 mb-3">{block.content.text}</Tag>;

        case "alert":
            const iconMap = {
                warning: <AlertTriangle className="h-4 w-4" />,
                info: <Info className="h-4 w-4" />,
                success: <CheckCircle2 className="h-4 w-4" />
            };
            const variantMap = {
                warning: "destructive", // Close enough to warning
                info: "default",
                success: "default" // Custom styling needed for green
            };

            return (
                <Alert variant={variantMap[block.content.variant as keyof typeof variantMap] as any || "default"} className={`my-4 ${block.content.variant === 'success' ? 'border-green-500 text-green-700 bg-green-50' : ''}`}>
                    {iconMap[block.content.variant as keyof typeof iconMap] || <Info className="h-4 w-4" />}
                    <AlertTitle>{block.content.title}</AlertTitle>
                    <AlertDescription className="mt-1">
                        {block.content.text}
                    </AlertDescription>
                </Alert>
            );

        case "checklist":
            return (
                <div className="space-y-3 my-4 bg-slate-50 p-4 rounded-lg border">
                    {block.content.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex items-start gap-3">
                            <Checkbox id={`check-${block.id}-${idx}`} />
                            <label
                                htmlFor={`check-${block.id}-${idx}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 pt-0.5"
                            >
                                {item.text}
                            </label>
                        </div>
                    ))}
                </div>
            );

        default:
            return <div className="text-red-500 text-xs">Unknown block type: {block.type}</div>;
    }
}
