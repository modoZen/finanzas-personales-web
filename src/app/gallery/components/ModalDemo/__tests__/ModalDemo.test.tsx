import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ModalDemo from '../ModalDemo';

describe('ModalDemo', () => {
  it('shows only its button until it is pressed', () => {
    render(<ModalDemo />);

    expect(screen.getByRole('button', { name: 'Abrir modal' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the modal with the button and closes it with the close button', async () => {
    const user = userEvent.setup();
    render(<ModalDemo />);

    await user.click(screen.getByRole('button', { name: 'Abrir modal' }));

    expect(screen.getByRole('dialog', { name: 'Registrar movimiento' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes with the footer buttons', async () => {
    const user = userEvent.setup();
    render(<ModalDemo />);

    await user.click(screen.getByRole('button', { name: 'Abrir modal' }));
    await user.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('does not close on the backdrop by default', async () => {
    const user = userEvent.setup();
    render(<ModalDemo />);

    await user.click(screen.getByRole('button', { name: 'Abrir modal' }));
    await user.click(screen.getByRole('dialog'));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('closes on the backdrop with closeOnBackdrop', async () => {
    const user = userEvent.setup();
    render(<ModalDemo closeOnBackdrop />);

    await user.click(screen.getByRole('button', { name: 'Abrir con cierre por la capa' }));
    await user.click(screen.getByRole('dialog'));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
