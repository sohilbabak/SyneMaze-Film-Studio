"use client";

import { X } from "lucide-react";
import { useId, useImperativeHandle, useRef } from "react";

export type DialogHandle = {
  // Opens the dialog. `opener` is the control that was used: focus returns to it on close.
  open(opener: HTMLElement): void;
};

// A native modal <dialog>: the browser traps focus, closes it on Esc and returns focus to
// the control that opened it. Open it with ref.current?.open(button).
export function Dialog({
  ref,
  title,
  lead,
  closeLabel,
  onClose,
  children,
}: {
  ref: React.Ref<DialogHandle>;
  title: string;
  lead?: React.ReactNode;
  closeLabel: string;
  // Called however the dialog closes: Esc, the close button or the backdrop.
  onClose?: () => void;
  children: React.ReactNode;
}): React.JSX.Element {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const pressedBackdrop = useRef(false);

  useImperativeHandle(
    ref,
    () => ({
      open(opener) {
        // Safari does not focus a clicked button. Focus it, so the dialog can hand focus
        // back to it when it closes.
        opener.focus();
        dialog.current?.showModal();
        // Opened again, it starts at the top, whatever was scrolled to last time.
        if (body.current) body.current.scrollTop = 0;
      },
    }),
    [],
  );

  return (
    <dialog
      ref={dialog}
      className="lp-dialog"
      aria-labelledby={id}
      onClose={onClose}
      // The dialog has no padding, so a pointer event that lands on it is on the backdrop.
      // Both the press and the release must be there: a text selection dragged out of the
      // dialog ends on the backdrop and must not close it.
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget)
          event.currentTarget.close();
      }}
    >
      <header className="lp-dialog__head">
        <div className="lp-dialog__titles">
          <h2 id={id} className="lp-dialog__title">
            {title}
          </h2>
          {lead}
        </div>
        <form method="dialog">
          <button
            type="submit"
            className="ui-button ui-button--ghost ui-button--icon"
            aria-label={closeLabel}
          >
            <X aria-hidden="true" />
          </button>
        </form>
      </header>
      {/* Focusable, so the keyboard can scroll a body that holds no control. */}
      <div
        ref={body}
        className="lp-dialog__body"
        role="region"
        aria-labelledby={id}
        tabIndex={0}
      >
        {children}
      </div>
    </dialog>
  );
}
