import type { ButtonHTMLAttributes, FC } from 'react';
import Icon, { type IconName } from '../Icon/Icon';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  icon: IconName;
  label: string;
}

const IconButton: FC<IconButtonProps> = ({ icon, label, type = 'button', className, ...props }) => (
  <button
    type={type}
    aria-label={label}
    className={`inline-flex size-11 cursor-pointer items-center justify-center rounded-pill text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary enabled:hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-50 ${className ?? ''}`.trim()}
    {...props}
  >
    <Icon name={icon} className='size-[22px]' />
  </button>
);

export default IconButton;
