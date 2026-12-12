import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import AmountField from '../AmountField';

interface FormValues {
  amount: string;
}

const TestForm: FC<{ onSubmit: (values: FormValues) => void }> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues: { amount: '' } });

  return (
    <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
      <AmountField
        label='Monto'
        prefixText='S/'
        error={errors.amount?.message}
        {...register('amount', { required: 'Ingresa un monto mayor a 0.' })}
      />
      <button type='submit'>Guardar</button>
    </form>
  );
};

describe('AmountField', () => {
  it('shows the prefix and includes it in the description', () => {
    render(<AmountField label='Monto' prefixText='S/' />);

    expect(screen.getByText('S/')).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Monto' })).toHaveAccessibleDescription('S/');
  });

  it('describes the input with the prefix and then the hint', () => {
    render(<AmountField label='Monto' prefixText='US$' hint='Monto que te depositaron.' />);

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(
      'US$ Monto que te depositaron.',
    );
  });

  it('describes the input with the prefix and then the error, and marks its box', () => {
    render(
      <AmountField
        label='Monto'
        prefixText='S/'
        hint='Monto que te depositaron.'
        error='Ingresa un monto mayor a 0.'
      />,
    );

    const input = screen.getByRole('textbox');

    expect(input).toHaveAccessibleDescription('S/ Ingresa un monto mayor a 0.');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.parentElement).toHaveClass(
      'has-[[aria-invalid=true]]:border-error',
      'has-[[aria-invalid=true]]:focus-within:ring-error',
    );
  });

  it('shows the placeholder with the same weight as the other fields', () => {
    render(<AmountField label='Monto' prefixText='S/' placeholder='0.00' />);

    expect(screen.getByRole('textbox')).toHaveClass('placeholder:font-medium');
  });

  it('asks for the decimal keyboard', () => {
    render(<AmountField label='Monto' prefixText='S/' />);

    expect(screen.getByRole('textbox')).toHaveAttribute('inputmode', 'decimal');
  });

  it('keeps the value exactly as typed', async () => {
    const user = userEvent.setup();
    render(<AmountField label='Monto' prefixText='S/' />);

    const input = screen.getByRole('textbox');
    await user.type(input, '4850.5');

    expect(input).toHaveValue('4850.5');
  });

  it('does not change while disabled', async () => {
    const user = userEvent.setup();
    render(<AmountField label='Monto' prefixText='S/' defaultValue='18' disabled />);

    const input = screen.getByRole('textbox');
    await user.type(input, '5');

    expect(input).toBeDisabled();
    expect(input).toHaveValue('18');
  });

  it('shows a focus indicator on its box', () => {
    render(<AmountField label='Monto' prefixText='S/' />);

    expect(screen.getByRole('textbox').parentElement).toHaveClass(
      'focus-within:border-primary',
      'focus-within:ring-1',
      'focus-within:outline-hidden',
    );
  });

  it.each(['prefix', 'box'])('focuses the input when its %s is pressed', async (part) => {
    const user = userEvent.setup();
    render(<AmountField label='Monto' prefixText='S/' />);
    const input = screen.getByRole('textbox');
    const prefix = screen.getByText('S/');

    await user.click(part === 'prefix' ? prefix : (input.parentElement as HTMLElement));

    expect(input).toHaveFocus();
  });

  it('does not blur an already focused input when its box is pressed', async () => {
    const user = userEvent.setup();
    const onBlur = vi.fn();
    render(<AmountField label='Monto' prefixText='S/' onBlur={onBlur} />);

    await user.click(screen.getByRole('textbox'));
    await user.click(screen.getByText('S/'));

    expect(onBlur).not.toHaveBeenCalled();
  });

  it('looks dimmed while disabled, with a forbidden cursor on the whole box', () => {
    render(<AmountField label='Monto' prefixText='S/' disabled />);

    expect(screen.getByRole('textbox').parentElement).toHaveClass(
      'has-[:disabled]:opacity-50',
      'has-[:disabled]:cursor-not-allowed',
    );
  });

  it('passes className to the container of the whole field', () => {
    render(<AmountField label='Monto' prefixText='S/' className='mt-4' />);

    expect(screen.getByText('Monto').parentElement).toHaveClass('mt-4');
  });

  it('is registered in a form without a Controller', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Monto'), '4850.5');
    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).toHaveBeenCalledWith({ amount: '4850.5' });
  });

  it('receives the focus when the form rejects it', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Monto')).toHaveFocus();
  });
});
