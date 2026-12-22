"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import styles from "./Dialog.module.css";

type Props = {
  open: boolean;
  /** Called for every dismissal: Esc, backdrop click, or `open` turning false. */
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Buttons, secondary first. At least one must close the dialog. */
  actions: ReactNode;
};

/** Modal built on native <dialog>, which handles focus trapping, Esc and focus return. */
export default function Dialog({ open, onClose, title, children, actions }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      // Only .panel fills the dialog, so events targeting the dialog itself are on
      // the backdrop. Checking the press too keeps a text-selection drag from closing it.
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      <div className={styles.panel}>
        <h2 id={titleId}>{title}</h2>
        <div className={styles.body}>{children}</div>
        <div className={styles.actions}>{actions}</div>
      </div>
    </dialog>
  );
}
