import { useId, type ComponentProps, type FC, type MouseEventHandler } from 'react';
import Field from '../Field/Field';

interface AmountFieldProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'inputMode' | 'prefix' | 'aria-describedby' | 'aria-invalid'
> {
  label: string;
  prefixText: string;
  hint?: string;
  error?: string;
}

// The border lives on the wrapper so the prefix can be as wide as its text.
const wrapperClasses =
  'flex min-h-12 cursor-text items-center gap-2 rounded-lg border-[1.5px] border-control-border bg-surface px-4 ' +
  'focus-within:border-primary focus-within:ring-3 focus-within:ring-primary-soft ' +
  'has-[[aria-invalid=true]]:border-error ' +
  'has-[[aria-invalid=true]]:focus-within:outline-2 has-[[aria-invalid=true]]:focus-within:outline-offset-2 ' +
  'has-[[aria-invalid=true]]:focus-within:outline-primary has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50';

const inputClasses =
  'min-w-0 flex-1 self-stretch bg-transparent text-heading text-ink tabular-nums ' +
  'placeholder:text-ink-muted focus:outline-hidden disabled:cursor-not-allowed';

// The whole box looks like the field, so pressing anywhere on it focuses the input. It runs on
// mousedown to keep an already focused input from blurring, which would trigger its validation.
const focusInput: MouseEventHandler<HTMLDivElement> = (event) => {
  const input = event.currentTarget.querySelector('input');

  if (event.target !== input) {
    event.preventDefault();
    input?.focus();
  }
};

const AmountField: FC<AmountFieldProps> = ({
  label,
  prefixText,
  hint,
  error,
  id,
  className,
  ...props
}) => {
  const prefixId = useId();

  return (
    <Field label={label} hint={hint} error={error} id={id} className={className}>
      {({ id: controlId, describedBy, invalid }) => (
        <div className={wrapperClasses} onMouseDown={focusInput}>
          <span id={prefixId} className='text-body-strong text-ink-muted'>
            {prefixText}
          </span>
          <input
            autoComplete='off'
            {...props}
            type='text'
            inputMode='decimal'
            id={controlId}
            aria-describedby={describedBy ? `${prefixId} ${describedBy}` : prefixId}
            aria-invalid={invalid || undefined}
            className={inputClasses}
          />
        </div>
      )}
    </Field>
  );
};

export default AmountField;
