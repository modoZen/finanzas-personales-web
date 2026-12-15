import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Modal from '../Modal';

describe('Modal', () => {
  it('opens as a dialog named after its title', () => {
    render(<Modal title='Registrar movimiento' onClose={vi.fn()} />);

    const dialog = screen.getByRole('dialog', { name: 'Registrar movimiento' });

    expect(dialog).toHaveAttribute('open');
  });

  it('shows its content and its footer', () => {
    render(
      <Modal title='Eliminar' onClose={vi.fn()} footer={<button type='button'>Cancelar</button>}>
        <p>Contenido</p>
      </Modal>,
    );

    expect(screen.getByText('Contenido')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancelar' })).toBeInTheDocument();
  });

  it('leaves no footer when none is given', () => {
    render(<Modal title='Eliminar' onClose={vi.fn()} />);

    expect(screen.getByRole('dialog').querySelector('footer')).toBeNull();
  });

  it('closes the dialog when it is unmounted', () => {
    const { unmount } = render(<Modal title='Eliminar' onClose={vi.fn()} />);
    const dialog = screen.getByRole('dialog');

    unmount();

    expect(dialog).not.toHaveAttribute('open');
  });

  it('asks to close with Escape without closing by itself', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal title='Eliminar' onClose={onClose}>
        <input aria-label='Campo' />
      </Modal>,
    );

    await user.click(screen.getByRole('textbox', { name: 'Campo' }));
    await user.keyboard('{Escape}');

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('dialog')).toHaveAttribute('open');
  });

  it('asks to close when the browser cancels the dialog, without closing by itself', () => {
    const onClose = vi.fn();
    render(<Modal title='Eliminar' onClose={onClose} />);
    const cancel = new Event('cancel', { cancelable: true });

    // fireEvent and not userEvent: no user action produces `cancel` in jsdom (on Android it comes
    // from the back gesture), so the event is dispatched directly.
    fireEvent(screen.getByRole('dialog'), cancel);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(cancel.defaultPrevented).toBe(true);
    expect(screen.getByRole('dialog')).toHaveAttribute('open');
  });

  it('asks to close with the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal title='Eliminar' onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('puts the close button last in the DOM order', () => {
    render(
      <Modal title='Eliminar' onClose={vi.fn()} footer={<button type='button'>Cancelar</button>}>
        <input aria-label='Campo' />
      </Modal>,
    );

    const controls = Array.from(screen.getByRole('dialog').querySelectorAll('input, button'));

    expect(
      controls.map((control) => control.getAttribute('aria-label') ?? control.textContent),
    ).toEqual(['Campo', 'Cancelar', 'Cerrar']);
  });

  it('does not close on the backdrop by default', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal title='Eliminar' onClose={onClose} />);

    await user.click(screen.getByRole('dialog'));

    expect(onClose).not.toHaveBeenCalled();
  });

  it('asks to close on the backdrop when closeOnBackdrop is set', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal title='Eliminar' onClose={onClose} closeOnBackdrop />);

    await user.click(screen.getByRole('dialog'));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close when the content is pressed, even with closeOnBackdrop', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal title='Eliminar' onClose={onClose} closeOnBackdrop>
        <p>Contenido</p>
      </Modal>,
    );

    await user.click(screen.getByText('Contenido'));

    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not close when the press starts on the backdrop and ends in the content', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal title='Eliminar' onClose={onClose} closeOnBackdrop>
        <p>Contenido</p>
      </Modal>,
    );

    await user.pointer([
      { keys: '[MouseLeft>]', target: screen.getByRole('dialog') },
      { keys: '[/MouseLeft]', target: screen.getByText('Contenido') },
    ]);

    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not close when the press starts in the content and ends on the backdrop', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal title='Eliminar' onClose={onClose} closeOnBackdrop>
        <p>Contenido</p>
      </Modal>,
    );

    await user.pointer([
      { keys: '[MouseLeft>]', target: screen.getByText('Contenido') },
      { keys: '[/MouseLeft]', target: screen.getByRole('dialog') },
    ]);

    expect(onClose).not.toHaveBeenCalled();
  });
});
