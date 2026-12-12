import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import SegmentedControl from '../SegmentedControl';

const options = [
  { value: 'income', label: 'Ingreso' },
  { value: 'expense', label: 'Gasto' },
  { value: 'exchange', label: 'Cambio de moneda' },
] as const;

interface FormValues {
  type: string;
}

const TestForm: FC<{ onSubmit: (values: FormValues) => void }> = ({ onSubmit }) => {
  const { register, handleSubmit } = useForm<FormValues>({ defaultValues: { type: 'expense' } });

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(values))}>
      <SegmentedControl legend='Tipo' options={options} {...register('type')} />
      <button type='submit'>Guardar</button>
    </form>
  );
};

const RequiredForm: FC = () => {
  const { register, handleSubmit } = useForm<FormValues>();

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <SegmentedControl legend='Tipo' options={options} {...register('type', { required: true })} />
      <button type='submit'>Guardar</button>
    </form>
  );
};

const radio = (name: string) => screen.getByRole('radio', { name });

describe('SegmentedControl', () => {
  it('is a group named by its legend with one radio per option', () => {
    render(<SegmentedControl legend='Tipo' options={options} />);

    expect(screen.getByRole('group', { name: 'Tipo' })).toBeInTheDocument();
    expect(screen.getByText('Tipo')).toBeVisible();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('checks only the pressed option', async () => {
    const user = userEvent.setup();
    render(<SegmentedControl legend='Tipo' options={options} defaultValue='expense' />);

    expect(radio('Gasto')).toBeChecked();

    await user.click(screen.getByText('Ingreso'));

    expect(radio('Ingreso')).toBeChecked();
    expect(radio('Gasto')).not.toBeChecked();
  });

  it('is reached with Tab on the checked option and moves with the arrows', async () => {
    const user = userEvent.setup();
    render(<SegmentedControl legend='Tipo' options={options} defaultValue='expense' />);

    await user.tab();

    expect(radio('Gasto')).toHaveFocus();

    await user.keyboard('{ArrowRight}');

    expect(radio('Cambio de moneda')).toBeChecked();
    expect(radio('Cambio de moneda')).toHaveFocus();
  });

  it('highlights the checked option and the focused one', () => {
    render(<SegmentedControl legend='Tipo' options={options} />);

    expect(radio('Gasto').parentElement).toHaveClass(
      'has-[:checked]:bg-primary',
      'has-[:focus-visible]:outline-primary',
    );
  });

  it('marks the checked option with the system colors in high contrast mode', () => {
    render(<SegmentedControl legend='Tipo' options={options} />);

    expect(radio('Gasto').parentElement).toHaveClass(
      'forced-colors:has-[:checked]:bg-[Highlight]',
      'forced-colors:has-[:checked]:text-[HighlightText]',
      'forced-colors:has-[:focus-visible]:outline-[CanvasText]',
    );
  });

  it('uses the narrow-screen classes', () => {
    render(<SegmentedControl legend='Tipo' options={options} />);

    expect(screen.getByRole('group')).toHaveClass('min-w-0');
    expect(radio('Gasto').parentElement).toHaveClass('min-h-11', 'rounded-lg', 'py-1');
    expect(radio('Gasto').closest('div')).toHaveClass('items-center');
    expect(screen.getByText('Gasto')).toHaveClass('min-w-9');
  });

  it('does not change while disabled, and looks dimmed', async () => {
    const user = userEvent.setup();
    render(<SegmentedControl legend='Tipo' options={options} defaultValue='expense' disabled />);

    await user.click(screen.getByText('Ingreso'));

    expect(radio('Ingreso')).toBeDisabled();
    expect(radio('Gasto')).toBeChecked();
    expect(radio('Gasto').closest('div')).toHaveClass('has-disabled:opacity-50');
  });

  it('keeps two controls without a name independent', async () => {
    const user = userEvent.setup();
    render(
      <>
        <SegmentedControl legend='Desde' options={options} defaultValue='income' />
        <SegmentedControl legend='Hacia' options={options} defaultValue='expense' />
      </>,
    );

    const [first, second] = screen.getAllByRole('radio', { name: 'Cambio de moneda' });
    await user.click(first!);

    expect(first).toBeChecked();
    expect(second).not.toBeChecked();
    expect(screen.getAllByRole('radio', { name: 'Gasto' })[1]).toBeChecked();
  });

  it('adds className to the whole control', () => {
    render(<SegmentedControl legend='Tipo' options={options} className='col-span-2' />);

    expect(screen.getByRole('group')).toHaveClass('col-span-2');
  });

  it('is registered in a form without a Controller', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    expect(radio('Gasto')).toBeChecked();

    await user.click(screen.getByText('Ingreso'));
    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSubmit).toHaveBeenCalledWith({ type: 'income' });
  });

  it('receives the focus when the form rejects it', async () => {
    const user = userEvent.setup();
    render(<RequiredForm />);

    await user.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(radio('Ingreso')).toHaveFocus();
  });
});
