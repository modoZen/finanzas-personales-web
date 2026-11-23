import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import IconButton from '../IconButton';

describe('IconButton', () => {
  it('takes its accessible name from the label', () => {
    render(<IconButton icon='close' label='Cerrar' />);

    expect(screen.getByRole('button', { name: 'Cerrar' })).toBeInTheDocument();
  });

  it('hides the icon from assistive technology', () => {
    render(<IconButton icon='left' label='Mes anterior' />);

    expect(screen.getByRole('button').querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is a 44 px button in the primary color that does not submit forms', () => {
    render(<IconButton icon='right' label='Mes siguiente' />);

    const button = screen.getByRole('button');

    expect(button).toHaveClass('size-11', 'text-primary');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('runs its action when pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon='close' label='Cerrar' onClick={onClick} />);

    await user.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
