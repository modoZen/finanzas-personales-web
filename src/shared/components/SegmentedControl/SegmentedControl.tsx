import { useId, type ComponentProps, type FC } from 'react';

interface SegmentedOption {
  value: string;
  label: string;
}

// The attributes shared by every radio. Those that belong to a single one are left out.
interface SegmentedControlProps extends Omit<
  ComponentProps<'input'>,
  | 'type'
  | 'id'
  | 'value'
  | 'defaultValue'
  | 'checked'
  | 'defaultChecked'
  | 'children'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-describedby'
  | 'aria-invalid'
> {
  legend: string;
  options: readonly SegmentedOption[];
  defaultValue?: string;
  // Leaving them out of the type is not enough: JSX accepts any undeclared hyphenated attribute.
  'aria-label'?: never;
  'aria-labelledby'?: never;
  'aria-describedby'?: never;
  'aria-invalid'?: never;
}

const optionClasses =
  'relative flex min-h-11 cursor-pointer items-center justify-center rounded-lg px-2 py-1 ' +
  'text-center text-caption font-bold text-ink-muted ' +
  'has-[:checked]:bg-primary has-[:checked]:text-on-primary has-[:disabled]:cursor-not-allowed ' +
  'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ' +
  // High contrast mode replaces our colors, so the checked option takes the system selection ones.
  'forced-colors:has-[:checked]:bg-[Highlight] forced-colors:has-[:checked]:text-[HighlightText] ' +
  'forced-colors:has-[:checked]:forced-color-adjust-none forced-colors:has-[:focus-visible]:outline-[CanvasText]';

const SegmentedControl: FC<SegmentedControlProps> = ({
  legend,
  options,
  defaultValue,
  name,
  className,
  ...props
}) => {
  // Radios only exclude each other when they share a name.
  const generatedName = useId();

  return (
    <fieldset className={`min-w-0 ${className ?? ''}`.trim()}>
      <legend className='mb-1 text-caption text-ink-muted'>{legend}</legend>
      <div className='flex w-fit max-w-full items-center rounded-pill bg-surface p-0.5 shadow-raised has-disabled:opacity-50'>
        {options.map((option) => (
          <label key={option.value} className={optionClasses}>
            <input
              {...props}
              type='radio'
              name={name ?? generatedName}
              value={option.value}
              defaultChecked={
                defaultValue === undefined ? undefined : defaultValue === option.value
              }
              className='sr-only'
            />
            {/* The minimum width sits here so the option never shrinks below its longest word. */}
            <span className='min-w-9'>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default SegmentedControl;
