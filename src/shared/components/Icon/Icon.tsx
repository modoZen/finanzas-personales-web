import type { FC, ReactNode } from 'react';

export type IconName =
  'plus' | 'close' | 'left' | 'right' | 'chevron-down' | 'alert' | 'list' | 'home' | 'chart';

interface IconProps {
  name: IconName;
  className?: string;
}

const icons: Record<IconName, ReactNode> = {
  plus: (
    <>
      <path d='M12 5v14' />
      <path d='M5 12h14' />
    </>
  ),
  close: (
    <>
      <path d='M6 6l12 12' />
      <path d='M18 6L6 18' />
    </>
  ),
  left: <path d='M15 6l-6 6 6 6' />,
  right: <path d='M9 6l6 6-6 6' />,
  'chevron-down': <path d='M6 9l6 6 6-6' />,
  alert: (
    <>
      <circle cx='12' cy='12' r='9' strokeWidth={2} />
      <path d='M12 7.5v5.5' />
      <path d='M12 16.5h.01' />
    </>
  ),
  list: (
    <>
      <path d='M8 7h11' />
      <path d='M8 12h11' />
      <path d='M8 17h11' />
      <path d='M4.5 7h.01' />
      <path d='M4.5 12h.01' />
      <path d='M4.5 17h.01' />
    </>
  ),
  home: <path d='M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z' />,
  chart: (
    <>
      <path d='M5 19V11' />
      <path d='M10 19V6' />
      <path d='M15 19v-5' />
      <path d='M20 19V9' />
    </>
  ),
};

const Icon: FC<IconProps> = ({ name, className }) => (
  <svg
    aria-hidden='true'
    width={24}
    height={24}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={2.2}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={`shrink-0 ${className ?? ''}`.trim()}
  >
    {icons[name]}
  </svg>
);

export default Icon;
