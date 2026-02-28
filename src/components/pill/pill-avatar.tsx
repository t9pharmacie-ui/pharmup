import { cn } from "@/lib/utils";
import { Pill } from "lucide-react";

interface PillAvatarProps {
    className?: string;
    size?: "sm" | "md" | "lg";
}

export function PillAvatar({ className, size = "md" }: PillAvatarProps) {
    const sizeClasses = {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-16 w-16"
    };

    const iconSizes = {
        sm: "h-5 w-5",
        md: "h-6 w-6",
        lg: "h-10 w-10"
    };

    return (
        <div className={cn(
            "flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-blue-100 border border-emerald-200 shadow-sm",
            sizeClasses[size],
            className
        )}>
            <Pill className={cn("text-emerald-600 rotate-45", iconSizes[size])} />
        </div>
    );
}
