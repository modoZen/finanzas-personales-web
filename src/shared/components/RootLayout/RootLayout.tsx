import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { useEffect, type FC, type ReactNode } from 'react';
import { NavLink } from 'react-router';
import Icon, { type IconName } from '../Icon/Icon';
import LoadingBar from '../LoadingBar/LoadingBar';
import Logo from '../Logo/Logo';

export interface NavItem {
  label: string;
  to: string;
  icon: IconName;
}

interface RootLayoutProps {
  navItems: NavItem[];
  children: ReactNode;
}

// Equal to the bottom padding of <main>, so the fixed nav never hides the focused control.
const scrollPaddingClass = 'max-md:scroll-pb-23';

const linkClasses =
  'flex h-full flex-col items-center justify-center gap-0.5 text-small focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:h-11 md:rounded-pill md:px-5 md:text-caption md:focus-visible:outline-offset-2';

const RootLayout: FC<RootLayoutProps> = ({ navItems, children }) => {
  const fetching = useIsFetching();
  const mutating = useIsMutating();

  // Scroll padding only works on the element that scrolls, which is <html>, outside this tree.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add(scrollPaddingClass);

    return () => root.classList.remove(scrollPaddingClass);
  }, []);

  return (
    <div className='min-h-dvh bg-bg text-ink'>
      <div className='fixed inset-x-0 top-0 z-20'>
        <LoadingBar active={fetching + mutating > 0} />
      </div>
      {/* No transform, filter or backdrop-filter here: they would anchor the fixed nav to the header. */}
      <header className='md:border-b md:border-line md:bg-surface'>
        <div className='mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-4 pt-5 pb-2 md:px-8 md:py-3.5'>
          <Logo tagline='desktop' />
          <nav
            aria-label='Principal'
            className='fixed inset-x-0 bottom-0 z-10 h-19 border-t border-line bg-surface md:static md:h-auto md:border-0 md:bg-transparent'
          >
            <ul className='grid h-full auto-cols-fr grid-flow-col md:flex md:gap-1.5 md:rounded-pill md:bg-bg md:p-1'>
              {navItems.map(({ label, to, icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `${linkClasses} ${
                        isActive
                          ? 'font-bold text-primary md:bg-surface md:shadow-raised forced-colors:underline'
                          : 'text-ink-muted hover:text-primary md:font-semibold'
                      }`
                    }
                  >
                    <Icon name={icon} className='size-[22px] md:hidden' />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className='mx-auto max-w-[1180px] px-4 pt-4 pb-23 md:px-8 md:py-6'>{children}</main>
    </div>
  );
};

export default RootLayout;
