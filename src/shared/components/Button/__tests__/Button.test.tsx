import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from '../Button';

describe('Button', () => {
  it('is a primary button by default', () => {
    render(<Button>Guardar</Button>);

    expect(screen.getByRole('button', { name: 'Guardar' })).toHaveClass('bg-primary');
  });

  it('does not submit the form that contains it unless asked to', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button>Cancelar</Button>
        <Button type='submit'>Guardar</Button>
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(onSubmit).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Guardar' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('gives each variant its own look, and only danger uses the error color', () => {
    render(
      <>
        <Button variant='primary'>primary</Button>
        <Button variant='secondary'>secondary</Button>
        <Button variant='ghost'>ghost</Button>
        <Button variant='danger'>danger</Button>
      </>,
    );

    expect(screen.getByRole('button', { name: 'secondary' })).toHaveClass('ring-primary');
    expect(screen.getByRole('button', { name: 'ghost' })).toHaveClass('bg-transparent');
    expect(screen.getByRole('button', { name: 'danger' })).toHaveClass('bg-error');
    expect(screen.getByRole('button', { name: 'primary' })).not.toHaveClass('bg-error');
    expect(screen.getByRole('button', { name: 'secondary' })).not.toHaveClass('bg-error');
    expect(screen.getByRole('button', { name: 'ghost' })).not.toHaveClass('bg-error');
  });

  it('shows the icon next to the text without announcing it', () => {
    render(<Button icon='plus'>Registrar movimiento</Button>);

    const button = screen.getByRole('button', { name: 'Registrar movimiento' });

    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is at least 44 px tall and shows a focus ring', () => {
    render(<Button>Guardar</Button>);

    expect(screen.getByRole('button')).toHaveClass('min-h-11', 'focus-visible:outline-primary');
  });

  it('runs its action when pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Guardar</Button>);

    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not run its action when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Guardando…
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Guardando…' }));

    expect(screen.getByRole('button')).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });
});
