import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Icon, { type IconName } from '../Icon';

const names: IconName[] = [
  'plus',
  'close',
  'left',
  'right',
  'chevron-down',
  'alert',
  'list',
  'home',
  'chart',
];

describe('Icon', () => {
  it.each(names)('draws the %s icon as an SVG hidden from assistive technology', (name) => {
    const { container } = render(<Icon name={name} />);

    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg?.children.length).toBeGreaterThan(0);
  });

  it('draws a different shape for each name', () => {
    const shapes = names.map((name) => {
      const { container } = render(<Icon name={name} />);

      return container.querySelector('svg')?.innerHTML;
    });

    expect(new Set(shapes).size).toBe(names.length);
  });

  it('takes its color from the text', () => {
    const { container } = render(<Icon name='plus' />);

    expect(container.querySelector('svg')).toHaveAttribute('stroke', 'currentColor');
  });

  it('is 24 px by default, set as attributes so any size class overrides it', () => {
    const { container } = render(<Icon name='plus' />);

    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('width', '24');
    expect(svg).toHaveAttribute('height', '24');
  });

  it('passes className to the SVG', () => {
    const { container } = render(<Icon name='plus' className='size-4' />);

    expect(container.querySelector('svg')).toHaveClass('size-4');
  });
});
