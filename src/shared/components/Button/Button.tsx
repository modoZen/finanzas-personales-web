import type { ButtonHTMLAttributes, FC } from 'react';
import Icon, { type IconName } from '../Icon/Icon';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  icon?: IconName;
}

const variantClasses = {
  primary: 'bg-primary text-on-primary shadow-fab enabled:hover:bg-primary-hover',
  secondary:
    'bg-surface text-primary ring-[1.5px] ring-inset ring-primary enabled:hover:bg-primary-soft',
  ghost: 'bg-transparent text-primary enabled:hover:bg-primary-soft',
  danger: 'bg-error text-on-primary',
} as const satisfies Record<ButtonVariant, string>;

const baseClasses =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-pill px-5 text-body-strong ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none';

const Button: FC<ButtonProps> = ({
  variant = 'primary',
  icon,
  type = 'button',
  className,
  children,
  ...props
}) => (
  <button
    type={type}
    className={`${baseClasses} ${variantClasses[variant]} ${className ?? ''}`.trim()}
    {...props}
  >
    {icon && <Icon name={icon} className='size-[18px]' />}
    {children}
  </button>
);

export default Button;
