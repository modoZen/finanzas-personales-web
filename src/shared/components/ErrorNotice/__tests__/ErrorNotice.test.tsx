import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ErrorNotice from '../ErrorNotice';

describe('ErrorNotice', () => {
  it('is announced as an alert with the title and the message', () => {
    render(<ErrorNotice title='No se pudo guardar' message='Revisa tu conexión.' />);

    const alert = screen.getByRole('alert');

    expect(alert).toHaveTextContent('No se pudo guardar');
    expect(alert).toHaveTextContent('Revisa tu conexión.');
  });

  it('shows only the title when there is no message', () => {
    render(<ErrorNotice title='Algo salió mal' />);

    expect(screen.getByRole('alert').querySelectorAll('p')).toHaveLength(1);
  });

  it('hides the icon from assistive technology', () => {
    render(<ErrorNotice title='Algo salió mal' />);

    expect(screen.getByRole('alert').querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no buttons unless it is given an action', () => {
    render(<ErrorNotice title='Algo salió mal' message='No se pudo cargar.' />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows the action and keeps it operable', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(
      <ErrorNotice title='Algo salió mal' action={<button onClick={onRetry}>Reintentar</button>} />,
    );

    await user.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
