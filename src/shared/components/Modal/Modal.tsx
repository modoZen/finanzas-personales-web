import {
  useId,
  useLayoutEffect,
  useRef,
  type FC,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import IconButton from '../IconButton/IconButton';

interface ModalProps {
  title: string;
  onClose: () => void;
  children?: ReactNode;
  footer?: ReactNode;
  closeOnBackdrop?: boolean;
}

// The browser centers a <dialog> with `margin: auto` and sizes it with its own maximums, but the
// Tailwind preflight resets the margin, hence `m-auto`. `open:flex` and not `flex`: a plain `flex`
// would override the `display: none` of a closed dialog. The border only shows in forced colors,
// where the shadow disappears.
const dialogClasses =
  'm-auto w-[calc(100%-2rem)] max-w-120 max-h-[calc(100dvh-2rem)] flex-col overflow-hidden ' +
  'rounded-xl bg-surface text-ink shadow-modal open:flex backdrop:bg-overlay ' +
  'forced-colors:border forced-colors:border-[CanvasText]';

const Modal: FC<ModalProps> = ({ title, onClose, children, footer, closeOnBackdrop = false }) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressStartedOnBackdrop = useRef(false);
  const pressEndedOnBackdrop = useRef(false);

  // Layout effect: the cleanup must run before React removes the node, because removing an open
  // modal dialog from the DOM does not return the focus; close() does.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // The modal never closes itself: it asks, and whoever uses it decides whether to unmount it.
  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  // The browser's own cancel request (the back gesture on Android does not pass through keydown).
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>): void => {
    event.preventDefault();
    onClose();
  };

  const handleMouseDown = (event: MouseEvent<HTMLDialogElement>): void => {
    pressStartedOnBackdrop.current = event.target === event.currentTarget;
  };

  const handleMouseUp = (event: MouseEvent<HTMLDialogElement>): void => {
    pressEndedOnBackdrop.current = event.target === event.currentTarget;
  };

  // The click of a press that starts and ends on different elements targets their common ancestor,
  // which can be the dialog itself: only a press that started and ended on the backdrop counts.
  const handleClick = (event: MouseEvent<HTMLDialogElement>): void => {
    const pressedOnBackdrop = pressStartedOnBackdrop.current && pressEndedOnBackdrop.current;
    pressStartedOnBackdrop.current = false;
    pressEndedOnBackdrop.current = false;
    if (closeOnBackdrop && pressedOnBackdrop && event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onKeyDown={handleKeyDown}
      onCancel={handleCancel}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      className={dialogClasses}
    >
      <div className='relative flex min-h-0 flex-1 flex-col'>
        <header className='px-6 pt-4 pr-18 pb-2'>
          <h2 id={titleId} className='flex min-h-11 items-center text-heading'>
            {title}
          </h2>
        </header>
        <div className='flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pt-2 pb-4'>
          {children}
        </div>
        {footer && <footer className='flex justify-end gap-2 px-6 pt-4 pb-6'>{footer}</footer>}
        {/* Last in the DOM so the initial focus lands on the body; placed top right with CSS. */}
        <IconButton
          icon='close'
          label='Cerrar'
          onClick={onClose}
          className='absolute top-4 right-4'
        />
      </div>
    </dialog>
  );
};

export default Modal;
