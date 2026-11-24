import type { FC, ReactNode } from 'react';
import Icon, { type IconName } from '../Icon/Icon';

interface EmptyStateProps {
  title: string;
  text?: string;
  action?: ReactNode;
  icon?: IconName;
}

const EmptyState: FC<EmptyStateProps> = ({ title, text, action, icon = 'list' }) => (
  <div className='flex flex-col items-center gap-2 rounded-xl bg-surface px-6 py-8 text-center text-ink'>
    <span className='mb-2 flex size-14 items-center justify-center rounded-pill bg-primary-soft text-primary'>
      <Icon name={icon} className='size-[26px]' />
    </span>
    <h3 className='text-heading'>{title}</h3>
    {text && <p className='mb-2 max-w-75 text-body text-ink-muted'>{text}</p>}
    {action}
  </div>
);

export default EmptyState;
