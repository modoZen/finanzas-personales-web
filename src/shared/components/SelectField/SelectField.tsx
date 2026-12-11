import type { ComponentProps, FC } from 'react';
import Field from '../Field/Field';
import Icon from '../Icon/Icon';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends Omit<
  ComponentProps<'select'>,
  'children' | 'multiple' | 'size' | 'aria-describedby' | 'aria-invalid'
> {
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  hint?: string;
  error?: string;
}

const baseClasses =
  'peer min-h-12 w-full appearance-none rounded-lg border-[1.5px] border-control-border bg-surface pr-12 pl-4 text-body text-ink ' +
  'focus:border-primary focus:ring-3 focus:ring-primary-soft focus:outline-hidden ' +
  "has-[option[value='']:checked]:text-ink-muted " +
  'aria-invalid:border-error aria-invalid:focus:outline-2 aria-invalid:focus:outline-offset-2 aria-invalid:focus:outline-primary aria-invalid:focus:outline-solid disabled:cursor-not-allowed disabled:opacity-50';

const SelectField: FC<SelectFieldProps> = ({
  label,
  options,
  placeholder,
  hint,
  error,
  id,
  className,
  ...props
}) => (
  <Field label={label} hint={hint} error={error} id={id} className={className}>
    {({ id: controlId, describedBy, invalid }) => (
      <div className='relative'>
        <select
          {...props}
          id={controlId}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={baseClasses}
        >
          {placeholder && <option value=''>{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value} className='text-ink'>
              {option.label}
            </option>
          ))}
        </select>
        <Icon
          name='chevron-down'
          className='pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink-muted peer-disabled:opacity-50'
        />
      </div>
    )}
  </Field>
);

export default SelectField;
