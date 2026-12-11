import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import TextField from '../TextField';

interface FormValues {
  title: string;
  date: string;
}

const TestForm: FC<{ onSubmit: (values: FormValues) => void }> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues: { title: '', date: '' } });

  return (
    <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
      <TextField
        label='Título'
        error={errors.title?.message}
        {...register('title', { required: 'Escribe un título.' })}
      />
      <TextField label='Fecha' type='date' {...register('date')} />
      <button type='submit'>Guardar</button>
    </form>
  );
};

describe('TextField', () => {
  it('names the input with its label and focuses it when the label is clicked', async () => {
    const user = userEvent.setup();
    render(<TextField label='Título' />);

    await user.click(screen.getByText('Título'));

    expect(screen.getByRole('textbox', { name: 'Título' })).toHaveFocus();
  });

  it('passes className to the container of the whole field', () => {
    render(<TextField label='Título' className='mt-4' />);

    expect(screen.getByText('Título').parentElement).toHaveClass('mt-4');
  });

  it('keeps the label visible next to a placeholder', () => {
    render(<TextField label='Título' placeholder='Ej.: Luz' />);

    expect(screen.getByText('Título')).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Título' })).toHaveAttribute(
      'placeholder',
      'Ej.: Luz',
    );
  });

  it('describes the input with the hint', () => {
    render(<TextField label='Título' hint='Máximo 60 caracteres.' />);

    const input = screen.getByRole('textbox');

    expect(input).toHaveAccessibleDescription('Máximo 60 caracteres.');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('marks the input as invalid and describes it only with the error', () => {
    render(<TextField label='Título' hint='Máximo 60 caracteres.' error='Escribe un título.' />);

    const input = screen.getByRole('textbox');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Escribe un título.');
    expect(input).toHaveClass('aria-invalid:border-error', 'aria-invalid:focus:outline-primary');
  });

  it('shows a focus indicator', () => {
    render(<TextField label='Título' />);

    expect(screen.getByRole('textbox')).toHaveClass('focus:border-primary', 'focus:ring-3');
  });

  it('does not change while disabled', async () => {
    const user = userEvent.setup();
    render(<TextField label='Título' defaultValue='Luz' disabled />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'Agua');

    expect(input).toBeDisabled();
    expect(input).toHaveClass('disabled:opacity-50');
    expect(input).toHaveValue('Luz');
  });

  it('works as a date field', async () => {
    const user = userEvent.setup();
    render(<TextField label='Fecha' type='date' />);

    const input = screen.getByLabelText('Fecha');
    await user.type(input, '2026-12-10');

    expect(input).toHaveAttribute('type', 'date');
    expect(input).toHaveValue('2026-12-10');
  });

  it('is registered in a form without a Controller', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Título'), 'Luz');
    await user.type(screen.getByLabelText('Fecha'), '2026-12-10');
    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).toHaveBeenCalledWith({ title: 'Luz', date: '2026-12-10' });
  });

  it('receives the focus when the form rejects it', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Título')).toHaveFocus();
    expect(screen.getByLabelText('Título')).toHaveAccessibleDescription('Escribe un título.');
  });
});
