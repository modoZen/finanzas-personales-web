import type { FC } from 'react';

interface LogoProps {
  showName?: boolean;
  tagline?: boolean | 'desktop';
}

const Logo: FC<LogoProps> = ({ showName = true, tagline = false }) => (
  <span
    className='inline-flex items-center gap-2.5 text-ink'
    {...(showName ? {} : { role: 'img', 'aria-label': 'Yupana' })}
  >
    <svg aria-hidden='true' width={30} height={30} viewBox='0 0 28 28' className='shrink-0'>
      <rect width={28} height={28} rx={9} className='fill-primary' />
      <circle cx={9.5} cy={9.5} r={2.4} className='fill-primary-tint' />
      <circle cx={18.5} cy={9.5} r={2.4} className='fill-on-primary' />
      <circle cx={9.5} cy={18.5} r={2.4} className='fill-on-primary' />
      <circle cx={18.5} cy={18.5} r={2.4} className='fill-primary-tint' />
    </svg>
    {showName && <span className='text-heading'>Yupana</span>}
    {showName && tagline && (
      <span
        className={`text-caption text-ink-muted ${tagline === 'desktop' ? 'hidden md:inline' : ''}`.trim()}
      >
        finanzas personales
      </span>
    )}
  </span>
);

export default Logo;
