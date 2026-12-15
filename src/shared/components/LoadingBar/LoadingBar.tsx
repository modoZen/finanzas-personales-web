import type { FC } from 'react';

interface LoadingBarProps {
  active?: boolean;
  label?: string;
}

const LoadingBar: FC<LoadingBarProps> = ({ active = true, label = 'Cargando' }) => {
  if (!active) {
    return null;
  }

  return (
    <div
      role='progressbar'
      aria-label={label}
      className='relative h-[3px] w-full overflow-hidden bg-primary-soft'
    >
      <div
        aria-hidden='true'
        className='absolute inset-y-0 left-0 w-[35%] animate-loading-slide rounded-sm bg-primary motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-60 forced-colors:bg-[Highlight]'
      />
    </div>
  );
};

export default LoadingBar;
