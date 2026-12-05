import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import "./Modal.css";

type ModalProps = {
  /** id of the heading that names this dialog. */
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
};

/**
 * Pop-up shown on top of a dimmed page. Closes with Escape, the close button or a click outside.
 * Render it only while it is open.
 */
export default function Modal({ labelledBy, onClose, children, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    const { overflow } = document.body.style;

    dialog?.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={cn("modal", className)}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Clicks on the dimmed area outside the box land on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal__inner">
        <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
