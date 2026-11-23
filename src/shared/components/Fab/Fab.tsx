import type { ButtonHTMLAttributes, FC } from 'react';
import Icon from '../Icon/Icon';

interface FabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  label?: string;
}

const Fab: FC<FabProps> = ({
  label = 'Registrar movimiento',
  type = 'button',
  className,
  ...props
}) => (
  <button
    type={type}
    aria-label={label}
    className={`inline-flex size-14 cursor-pointer items-center justify-center rounded-pill bg-primary text-on-primary shadow-fab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary enabled:hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none ${className ?? ''}`.trim()}
    {...props}
  >
    <Icon name='plus' />
  </button>
);

export default Fab;
