import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import EmptyState from '../EmptyState';

describe('EmptyState', () => {
  it('shows the title, the text and an operable action', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <EmptyState
        title='Aún no hay movimientos en noviembre'
        text='Registra tu primer ingreso o gasto.'
        action={<button onClick={onClick}>Registrar movimiento</button>}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 3, name: 'Aún no hay movimientos en noviembre' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Registra tu primer ingreso o gasto.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Registrar movimiento' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('shows neither text nor action when given only a title', () => {
    const { container } = render(<EmptyState title='Sin datos' />);

    expect(screen.getByRole('heading', { name: 'Sin datos' })).toBeInTheDocument();
    expect(container.querySelector('p')).toBeNull();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('hides the icon from assistive technology', () => {
    const { container } = render(<EmptyState title='Sin datos' />);

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws a different icon when asked to', () => {
    const { container: byDefault } = render(<EmptyState title='Sin datos' />);
    const { container: custom } = render(<EmptyState title='Sin datos' icon='alert' />);

    expect(custom.querySelector('svg')?.innerHTML).not.toBe(
      byDefault.querySelector('svg')?.innerHTML,
    );
  });
});
