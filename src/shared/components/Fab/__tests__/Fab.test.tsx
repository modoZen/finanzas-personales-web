import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Fab from '../Fab';

describe('Fab', () => {
  it('is announced as «Registrar movimiento» by default', () => {
    render(<Fab />);

    expect(screen.getByRole('button', { name: 'Registrar movimiento' })).toBeInTheDocument();
  });

  it('uses a custom label when given one', () => {
    render(<Fab label='Nuevo gasto' />);

    expect(screen.getByRole('button', { name: 'Nuevo gasto' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Registrar movimiento' })).not.toBeInTheDocument();
  });

  it('is a round 56 px button that does not submit forms', () => {
    render(<Fab />);

    const button = screen.getByRole('button');

    expect(button).toHaveClass('size-14', 'rounded-pill', 'shadow-fab');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('runs its action when pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Fab onClick={onClick} />);

    await user.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
