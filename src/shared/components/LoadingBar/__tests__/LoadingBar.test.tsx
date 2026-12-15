import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LoadingBar from '../LoadingBar';

describe('LoadingBar', () => {
  it('is announced as a progress bar labelled «Cargando» by default', () => {
    render(<LoadingBar />);

    expect(screen.getByRole('progressbar', { name: 'Cargando' })).toBeInTheDocument();
  });

  it('uses a custom label', () => {
    render(<LoadingBar label='Guardando' />);

    expect(screen.getByRole('progressbar', { name: 'Guardando' })).toBeInTheDocument();
  });

  it('renders nothing when it is not active', () => {
    const { container } = render(<LoadingBar active={false} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('is a thin bar that does not block the screen', () => {
    render(<LoadingBar />);

    expect(screen.getByRole('progressbar')).toHaveClass('h-[3px]', 'w-full', 'bg-primary-soft');
  });

  it('slides, and stays still and dimmed when the user asks for reduced motion', () => {
    render(<LoadingBar />);

    const segment = screen.getByRole('progressbar').firstElementChild;

    expect(segment).toHaveClass('animate-loading-slide', 'bg-primary');
    expect(segment).toHaveClass(
      'motion-reduce:animate-none',
      'motion-reduce:w-full',
      'motion-reduce:opacity-60',
    );
  });

  it('paints the segment with a system color in high contrast', () => {
    render(<LoadingBar />);

    expect(screen.getByRole('progressbar').firstElementChild).toHaveClass(
      'forced-colors:bg-[Highlight]',
    );
  });
});
