import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Logo from '../Logo';

describe('Logo', () => {
  it('shows the symbol and the name, without the tagline', () => {
    const { container } = render(<Logo />);

    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(screen.getByText('Yupana')).toBeInTheDocument();
    expect(screen.queryByText('finanzas personales')).not.toBeInTheDocument();
  });

  it('shows the tagline when asked to', () => {
    render(<Logo tagline />);

    expect(screen.getByText('Yupana')).toBeInTheDocument();
    expect(screen.getByText('finanzas personales')).toBeInTheDocument();
    expect(screen.getByText('finanzas personales')).not.toHaveClass('hidden');
  });

  it('shows the tagline only on wide screens when asked to', () => {
    render(<Logo tagline='desktop' />);

    expect(screen.getByText('finanzas personales')).toHaveClass('hidden', 'md:inline');
  });

  it('shows only the symbol when the name is hidden, named «Yupana» for assistive technology', () => {
    const { container } = render(<Logo showName={false} />);

    expect(screen.getByRole('img', { name: 'Yupana' })).toBeInTheDocument();
    expect(screen.queryByText('Yupana')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('does not show the tagline without the name', () => {
    render(<Logo showName={false} tagline />);

    expect(screen.queryByText('finanzas personales')).not.toBeInTheDocument();
  });

  it('hides the symbol from assistive technology, so only the name is announced', () => {
    const { container } = render(<Logo />);

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('draws the symbol with the primary tokens', () => {
    const { container } = render(<Logo />);

    expect(container.querySelector('rect')).toHaveClass('fill-primary');
    expect(container.querySelectorAll('circle.fill-on-primary')).toHaveLength(2);
    expect(container.querySelectorAll('circle.fill-primary-tint')).toHaveLength(2);
  });
});
