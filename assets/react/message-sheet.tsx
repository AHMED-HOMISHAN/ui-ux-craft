// A question, warning or outcome, rising from the bottom (references/components.md §4). A native <dialog>: the page
// behind is inert, focus goes in and comes back, and Esc works.
//
//   <MessageSheet open={asking} onClose={() => setAsking(false)} onConfirm={cancelBooking} loses
//     title="Cancel this booking?" subject="Friday 8 January, 2 people" confirm="Cancel booking" keep="Keep it">
//     You won't be charged.
//   </MessageSheet>
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { isBackdropClick } from './sheet.js';

export function MessageSheet({ open, onClose, onConfirm, title, subject, confirm, keep, icon, loses = false, busy = false, children }: {
  open: boolean;
  /** Esc, the backdrop and the quiet button: nothing happened. */
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  /** Names the one thing among several that is about to change. */
  subject?: ReactNode;
  confirm: string;
  keep?: string;
  icon?: ReactNode;
  /** Something is lost: the title and the main button take the danger colour. */
  loses?: boolean;
  busy?: boolean;
  children?: ReactNode;
}) {
  const sheet = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const element = sheet.current;
    if (!element || !open) return;
    if (!element.open) element.showModal();
    return () => element.close();
  }, [open]);

  return (
    <dialog
      ref={sheet}
      className={`ask${loses ? '' : ' calm'}`}
      aria-labelledby={`${id}-title`}
      aria-describedby={children ? `${id}-said` : undefined}
      onCancel={(event) => { if (busy) event.preventDefault(); }}
      // Strict Mode closes and reopens on mount; the late event from that first close is not an answer.
      onClose={(event) => { if (open && !event.currentTarget.open) onClose(); }}
      onClick={(event) => { if (!busy && isBackdropClick(event)) onClose(); }}
    >
      {icon}
      <h2 className="title" id={`${id}-title`}>{title}</h2>
      {children && <div className="said" id={`${id}-said`}>{children}</div>}
      {subject && <p className="which">{subject}</p>}
      <div className="answers">
        {keep && <button type="button" className="btn plain press" onClick={onClose} disabled={busy}>{keep}</button>}
        <button type="button" className={`btn press${loses ? ' stop' : ''}`} aria-busy={busy || undefined} onClick={() => { if (!busy) onConfirm(); }}>
          {confirm}
        </button>
      </div>
    </dialog>
  );
}
