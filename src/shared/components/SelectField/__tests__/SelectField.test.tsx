import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import SelectField from '../SelectField';

const options = [
  { value: 'PEN', label: 'Soles' },
  { value: 'USD', label: 'Dólares' },
] as const;

interface FormValues {
  currency: string;
}

const TestForm: FC<{ onSubmit: (values: FormValues) => void }> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues: { currency: '' } });

  return (
    <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
      <SelectField
        label='Moneda'
        options={options}
        placeholder='Elige una moneda'
        error={errors.currency?.message}
        {...register('currency', { required: 'Elige una moneda para continuar.' })}
      />
      <button type='submit'>Guardar</button>
    </form>
  );
};

describe('SelectField', () => {
  it('names the select with its label and offers the options', async () => {
    const user = userEvent.setup();
    render(<SelectField label='Moneda' options={options} />);

    const select = screen.getByRole('combobox', { name: 'Moneda' });
    await user.selectOptions(select, 'Dólares');

    expect(screen.getAllByRole('option')).toHaveLength(2);
    expect(select).toHaveValue('USD');
  });

  it('passes className to the container of the whole field', () => {
    render(<SelectField label='Moneda' options={options} className='mt-4' />);

    expect(screen.getByText('Moneda').parentElement).toHaveClass('mt-4');
  });

  it('starts on an empty option with the placeholder text', () => {
    render(<SelectField label='Moneda' options={options} placeholder='Elige una moneda' />);

    expect(screen.getByRole('combobox')).toHaveValue('');
    expect(screen.getAllByRole('option')[0]).toHaveTextContent('Elige una moneda');
    expect(screen.getByRole('combobox')).toHaveClass(
      "has-[option[value='']:checked]:text-ink-muted",
    );
  });

  it('describes the select with the hint or, instead, with the error', () => {
    const { rerender } = render(
      <SelectField label='Moneda' options={options} hint='La de tu cuenta.' />,
    );
    const select = screen.getByRole('combobox');

    expect(select).toHaveAccessibleDescription('La de tu cuenta.');

    rerender(
      <SelectField
        label='Moneda'
        options={options}
        hint='La de tu cuenta.'
        error='Elige una moneda.'
      />,
    );

    expect(select).toHaveAccessibleDescription('Elige una moneda.');
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(select).toHaveClass('aria-invalid:focus:outline-primary');
  });

  it('draws a chevron that lets the clicks through', () => {
    const { container } = render(<SelectField label='Moneda' options={options} />);

    expect(container.querySelector('svg')).toHaveClass('pointer-events-none');
  });

  it('does not change while disabled', async () => {
    const user = userEvent.setup();
    render(<SelectField label='Moneda' options={options} disabled />);

    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'Dólares');

    expect(select).toBeDisabled();
    expect(select).toHaveClass('disabled:opacity-50');
    expect(select).toHaveValue('PEN');
  });

  it('shows a focus indicator', () => {
    render(<SelectField label='Moneda' options={options} />);

    expect(screen.getByRole('combobox')).toHaveClass('focus:border-primary', 'focus:ring-3');
  });

  it('is registered in a form without a Controller', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    await user.selectOptions(screen.getByLabelText('Moneda'), 'Soles');
    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).toHaveBeenCalledWith({ currency: 'PEN' });
  });

  it('receives the focus when the form rejects it', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Moneda')).toHaveFocus();
  });
});
