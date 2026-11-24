import type { FC, ReactNode } from 'react';
import Icon from '../Icon/Icon';

interface ErrorNoticeProps {
  title: string;
  message?: string;
  action?: ReactNode;
}

const ErrorNotice: FC<ErrorNoticeProps> = ({ title, message, action }) => (
  <div role='alert' className='flex items-start gap-3 rounded-xl bg-error-soft px-5 py-4 text-ink'>
    <Icon name='alert' className='mt-0.5 size-[22px] text-error' />
    <div className='flex flex-1 flex-col gap-1'>
      <p className='text-body-strong text-error'>{title}</p>
      {message && <p className='text-body'>{message}</p>}
      {action && <div className='mt-2'>{action}</div>}
    </div>
  </div>
);

export default ErrorNotice;
