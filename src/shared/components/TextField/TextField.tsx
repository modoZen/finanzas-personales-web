import type { ComponentProps, FC } from 'react';
import Field from '../Field/Field';

interface TextFieldProps extends Omit<
  ComponentProps<'input'>,
  'aria-describedby' | 'aria-invalid'
> {
  label: string;
  hint?: string;
  error?: string;
}

const baseClasses =
  'min-h-12 w-full rounded-lg border-[1.5px] border-control-border bg-surface px-4 text-body text-ink ' +
  'placeholder:text-ink-muted focus:border-primary focus:ring-3 focus:ring-primary-soft focus:outline-hidden ' +
  'aria-invalid:border-error aria-invalid:focus:outline-2 aria-invalid:focus:outline-offset-2 aria-invalid:focus:outline-primary aria-invalid:focus:outline-solid disabled:cursor-not-allowed disabled:opacity-50';

const TextField: FC<TextFieldProps> = ({ label, hint, error, id, className, ...props }) => (
  <Field label={label} hint={hint} error={error} id={id} className={className}>
    {({ id: controlId, describedBy, invalid }) => (
      <input
        {...props}
        id={controlId}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        className={baseClasses}
      />
    )}
  </Field>
);

export default TextField;
