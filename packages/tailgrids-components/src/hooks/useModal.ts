import { useEffect, useRef, useState } from "react";

export interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  modalRef: React.RefObject<HTMLDivElement>;
}

export const useModal = (initialState = false): UseModalReturn => {
  const [isOpen, setIsOpen] = useState(initialState);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen(!isOpen);

  // Close on click outside
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!modalRef.current) return;
      if (
        !isOpen ||
        modalRef.current.contains(target as Node) ||
        triggerRef.current?.contains(target as Node)
      ) {
        return;
      }
      close();
    };

    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  }, [isOpen]);

  // Close on ESC key press
  useEffect(() => {
    const keyHandler = ({ key }: KeyboardEvent) => {
      if (!isOpen || key !== "Escape") return;
      close();
    };

    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  }, [isOpen]);

  return {
    isOpen,
    open,
    close,
    toggle,
    triggerRef,
    modalRef,
  };
};
