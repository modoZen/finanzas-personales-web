import { render, screen } from '@testing-library/react';
import type { ComponentProps, FC } from 'react';
import { describe, expect, it } from 'vitest';
import Field from '../Field';

type TestFieldProps = Omit<ComponentProps<typeof Field>, 'label' | 'children'>;

const TestField: FC<TestFieldProps> = (props) => (
  <Field label='Título' {...props}>
    {({ id, describedBy, invalid }) => (
      <input id={id} aria-describedby={describedBy} aria-invalid={invalid || undefined} />
    )}
  </Field>
);

describe('Field', () => {
  it('names the control with its label', () => {
    render(<TestField />);

    expect(screen.getByRole('textbox', { name: 'Título' })).toBeInTheDocument();
  });

  it('uses the given id for the control', () => {
    render(<TestField id='title' />);

    expect(screen.getByRole('textbox', { name: 'Título' })).toHaveAttribute('id', 'title');
  });

  it('adds className to the container of the label, the control and the message', () => {
    render(<TestField className='col-span-2' />);

    expect(screen.getByText('Título').parentElement).toHaveClass('col-span-2', 'flex');
  });

  it('has no description without hint or error', () => {
    render(<TestField />);

    const input = screen.getByRole('textbox');

    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('describes the control with the hint', () => {
    render(<TestField hint='Máximo 60 caracteres.' />);

    const input = screen.getByRole('textbox');

    expect(input).toHaveAccessibleDescription('Máximo 60 caracteres.');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('replaces the hint with the error and marks the control as invalid', () => {
    render(<TestField hint='Máximo 60 caracteres.' error='Escribe un título.' />);

    const input = screen.getByRole('textbox');

    expect(input).toHaveAccessibleDescription('Escribe un título.');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('Máximo 60 caracteres.')).not.toBeInTheDocument();
  });

  it('shows the error with an icon and without announcing it as an alert', () => {
    render(<TestField error='Escribe un título.' />);

    expect(screen.getByText('Escribe un título.').querySelector('svg')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('shows the hint again when the error goes away, and nothing when both do', () => {
    const { rerender } = render(
      <TestField hint='Máximo 60 caracteres.' error='Escribe un título.' />,
    );

    rerender(<TestField hint='Máximo 60 caracteres.' />);

    const input = screen.getByRole('textbox');

    expect(screen.queryByText('Escribe un título.')).not.toBeInTheDocument();
    expect(input).toHaveAccessibleDescription('Máximo 60 caracteres.');
    expect(input).not.toHaveAttribute('aria-invalid');

    rerender(<TestField />);

    expect(screen.queryByText('Máximo 60 caracteres.')).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-describedby');
  });
});
