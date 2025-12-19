import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps {
  variant?: "default" | "classified" | "top-secret" | "confidential" | "unclassified" | "foia";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = "default", size = "md", children, className }: BadgeProps) {
  const variants = {
    default: "bg-surface-800 text-surface-200 border-surface-600",
    classified: "bg-brand-orange/20 text-brand-orange border-brand-orange animate-pulse",
    "top-secret": "bg-red-950 text-red-400 border-red-700",
    confidential: "bg-democracy-950 text-democracy-400 border-democracy-700",
    unclassified: "bg-transparency-600/20 text-transparency-500 border-transparency-600",
    foia: "bg-ai-500/20 text-ai-400 border-ai-500",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-3 py-1 text-xs",
    lg: "px-4 py-1.5 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-mono font-bold uppercase tracking-widest border rounded",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}

export function ClassificationStamp({ level }: { level: "unclassified" | "confidential" | "secret" | "top-secret" }) {
  const styles = {
    unclassified: {
      bg: "bg-transparency-600/10",
      border: "border-transparency-600",
      text: "text-transparency-500",
    },
    confidential: {
      bg: "bg-democracy-950",
      border: "border-democracy-600",
      text: "text-democracy-400",
    },
    secret: {
      bg: "bg-brand-orange/10",
      border: "border-brand-orange",
      text: "text-brand-orange",
    },
    "top-secret": {
      bg: "bg-red-950",
      border: "border-red-600",
      text: "text-red-500",
    },
  };

  const style = styles[level];

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center px-6 py-3 border-2 border-dashed rounded-sm rotate-[-3deg] font-agency text-lg font-black uppercase tracking-[0.3em]",
        style.bg,
        style.border,
        style.text
      )}
    >
      {level.replace("-", " ")}
    </div>
  );
}
