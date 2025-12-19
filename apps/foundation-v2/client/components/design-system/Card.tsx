import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardProps {
  variant?: "default" | "classified" | "dossier" | "redacted";
  classification?: string;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function Card({
  variant = "default",
  classification,
  title,
  children,
  footer,
  className,
}: CardProps) {
  const variants = {
    default: {
      container: "bg-brand-dark border-surface-700",
      header: "border-surface-700",
      classification: "text-surface-400 bg-surface-900",
      title: "text-white",
      body: "text-brand-gray",
    },
    classified: {
      container: "bg-brand-dark border-brand-orange border-2",
      header: "border-brand-orange/50",
      classification: "text-brand-orange bg-brand-orange/20 animate-pulse",
      title: "text-brand-orange",
      body: "text-brand-gray",
    },
    dossier: {
      container: "bg-surface-950 border-democracy-700 border-l-4",
      header: "border-democracy-800",
      classification: "text-democracy-400 bg-democracy-950",
      title: "text-democracy-300",
      body: "text-surface-200",
    },
    redacted: {
      container: "bg-brand-martinique border-red-800 border-dashed border-2",
      header: "border-red-900",
      classification: "text-red-500 bg-red-950",
      title: "text-red-400",
      body: "text-surface-300",
    },
  };

  const style = variants[variant];

  return (
    <div
      className={cn(
        "rounded-lg border overflow-hidden",
        style.container,
        className
      )}
    >
      {(classification || title) && (
        <div className={cn("px-6 py-4 border-b", style.header)}>
          {classification && (
            <span
              className={cn(
                "inline-block px-2 py-1 text-xs font-mono font-bold uppercase tracking-widest rounded mb-2",
                style.classification
              )}
            >
              {classification}
            </span>
          )}
          {title && (
            <h3 className={cn("font-agency text-xl font-bold uppercase tracking-wide", style.title)}>
              {title}
            </h3>
          )}
        </div>
      )}
      <div className={cn("px-6 py-5 font-mono text-sm leading-relaxed", style.body)}>
        {children}
      </div>
      {footer && (
        <div className={cn("px-6 py-4 border-t", style.header)}>
          {footer}
        </div>
      )}
    </div>
  );
}

export interface DocumentCardProps {
  caseNumber?: string;
  date?: string;
  subject: string;
  excerpt: string;
  status?: "pending" | "approved" | "denied" | "redacted";
  onClick?: () => void;
}

export function DocumentCard({
  caseNumber,
  date,
  subject,
  excerpt,
  status = "pending",
  onClick,
}: DocumentCardProps) {
  const statusStyles = {
    pending: "text-democracy-400 bg-democracy-950",
    approved: "text-transparency-500 bg-transparency-600/20",
    denied: "text-red-400 bg-red-950",
    redacted: "text-brand-martinique bg-black line-through",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group bg-brand-dark border border-surface-700 rounded-lg overflow-hidden transition-all duration-200",
        onClick && "cursor-pointer hover:border-brand-orange hover:shadow-lg hover:shadow-brand-orange/10"
      )}
    >
      <div className="px-6 py-4 border-b border-surface-700 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {caseNumber && (
            <span className="font-mono text-xs text-surface-400 uppercase tracking-wider">
              Case #{caseNumber}
            </span>
          )}
          {date && (
            <span className="font-mono text-xs text-surface-500">
              {date}
            </span>
          )}
        </div>
        <span
          className={cn(
            "px-2 py-1 text-xs font-mono font-semibold uppercase tracking-wider rounded",
            statusStyles[status]
          )}
        >
          {status}
        </span>
      </div>
      <div className="px-6 py-5">
        <h4 className="font-agency text-lg font-bold text-white uppercase tracking-wide mb-3 group-hover:text-brand-orange transition-colors">
          {subject}
        </h4>
        <p className="font-mono text-sm text-brand-gray leading-relaxed line-clamp-3">
          {excerpt}
        </p>
      </div>
    </div>
  );
}
