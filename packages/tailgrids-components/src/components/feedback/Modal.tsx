import { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";
import { useModal } from "../../hooks/useModal";
import { X } from "lucide-react";

/**
 * Modal size variants
 */
const modalVariants = cva("w-full rounded-2xl bg-white shadow-strong", {
  variants: {
    size: {
      sm: "max-w-md",
      md: "max-w-lg",
      lg: "max-w-2xl",
      xl: "max-w-4xl",
      full: "max-w-7xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface ModalProps extends VariantProps<typeof modalVariants> {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  title?: string;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  footer?: ReactNode;
}

/**
 * Modal Component
 *
 * A flexible modal dialog component with HOLE Foundation styling.
 * Supports multiple sizes, custom headers, footers, and configurable close behaviors.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <Modal
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Confirmation"
 *   size="md"
 *   footer={
 *     <>
 *       <Button onClick={() => setIsOpen(false)} variant="outline">Cancel</Button>
 *       <Button onClick={handleConfirm}>Confirm</Button>
 *     </>
 *   }
 * >
 *   <p>Are you sure you want to proceed?</p>
 * </Modal>
 * ```
 */
export const Modal = ({
  isOpen,
  onClose,
  children,
  className,
  title,
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  footer,
  size,
}: ModalProps) => {
  const { modalRef } = useModal({
    isOpen: isOpen,
    onClose: onClose,
    closeOnOverlayClick: closeOnOverlayClick,
    closeOnEscape: closeOnEscape,
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/80 px-4 py-5 animate-fade-in"
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? "modal-title" : undefined}
    >
      <div
        ref={modalRef}
        className={cn(modalVariants({ size }), "animate-slide-up", className)}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            {title && (
              <h3
                id="modal-title"
                className="text-xl font-semibold font-agency text-brand-martinique"
              >
                {title}
              </h3>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="ml-auto text-brand-gray hover:text-brand-martinique transition-colors p-1 rounded-md hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="px-6 py-6">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * ConfirmationModal Component
 *
 * A specialized modal for confirmation dialogs with pre-styled actions.
 */
export interface ConfirmationModalProps extends Omit<ModalProps, "footer"> {
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  confirmColor?: "martinique" | "orange" | "error" | "success";
  isLoading?: boolean;
}

export const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  children,
  title = "Confirm Action",
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmColor = "martinique",
  isLoading = false,
  ...props
}: ConfirmationModalProps) => {
  const handleConfirm = () => {
    onConfirm();
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-6 py-2.5 text-brand-gray border-2 border-brand-gray rounded-md hover:bg-brand-gray hover:text-white transition-colors disabled:opacity-50"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className={cn(
              "px-6 py-2.5 text-white rounded-md transition-colors disabled:opacity-50",
              {
                "bg-brand-martinique hover:bg-opacity-90":
                  confirmColor === "martinique",
                "bg-brand-orange hover:bg-opacity-90":
                  confirmColor === "orange",
                "bg-brand-error hover:bg-opacity-90": confirmColor === "error",
                "bg-brand-success hover:bg-opacity-90":
                  confirmColor === "success",
              }
            )}
          >
            {isLoading ? "Processing..." : confirmText}
          </button>
        </>
      }
      {...props}
    >
      {children}
    </Modal>
  );
};
