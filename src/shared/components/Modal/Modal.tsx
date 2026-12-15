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
    >
      <div>
        <h2 id={titleId}>{title}</h2>
        <div>{children}</div>
        {footer && <footer>{footer}</footer>}
        <IconButton icon='close' label='Cerrar' onClick={onClose} />
      </div>
    </dialog>
  );
};

export default Modal;
