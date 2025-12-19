import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AlertProps {
  variant?: "info" | "success" | "warning" | "classified" | "redacted";
  title?: string;
  children: ReactNode;
  className?: string;
}

const alertIcons = {
  info: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  success: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  classified: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  redacted: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
  ),
};

export function Alert({ variant = "info", title, children, className }: AlertProps) {
  const variants = {
    info: {
      container: "bg-democracy-950 border-democracy-500 text-democracy-100",
      icon: "text-democracy-400",
      title: "text-democracy-200",
    },
    success: {
      container: "bg-transparency-600/20 border-transparency-500 text-transparency-500",
      icon: "text-transparency-500",
      title: "text-transparency-500",
    },
    warning: {
      container: "bg-ai-500/20 border-ai-500 text-ai-400",
      icon: "text-ai-400",
      title: "text-ai-400",
    },
    classified: {
      container: "bg-brand-dark border-brand-orange text-brand-gray border-2 border-dashed",
      icon: "text-brand-orange",
      title: "text-brand-orange",
    },
    redacted: {
      container: "bg-brand-martinique border-red-600 text-red-400 border-l-4",
      icon: "text-red-500",
      title: "text-red-400",
    },
  };

  const style = variants[variant];

  return (
    <div
      className={cn(
        "rounded-lg border px-6 py-5",
        style.container,
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn("flex-shrink-0 mt-0.5", style.icon)}>
          {alertIcons[variant]}
        </div>
        <div className="flex-1 font-mono text-sm leading-relaxed">
          {title && (
            <h4 className={cn("font-semibold uppercase tracking-wider mb-2", style.title)}>
              {title}
            </h4>
          )}
          <div className="space-y-1">{children}</div>
        </div>
      </div>
    </div>
  );
}
