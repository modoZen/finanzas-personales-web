import { useMutation, useQuery } from '@tanstack/react-query';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FC, ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { renderWithRouterAndQuery } from '../../../test-utils/render-with-router-and-query';
import Icon, { type IconName } from '../../Icon/Icon';
import RootLayout, { type NavItem } from '../RootLayout';

const navItems: NavItem[] = [
  { label: 'Ejemplo', to: '/example', icon: 'home' },
  { label: 'Otro', to: '/otro', icon: 'chart' },
];

const Query: FC<{ queryFn: () => Promise<string> }> = ({ queryFn }) => {
  const { data } = useQuery({ queryKey: ['layout-test'], queryFn });

  return <p>{data ?? 'Contenido'}</p>;
};

const Mutation: FC = () => {
  const { mutate } = useMutation({ mutationFn: () => new Promise<void>(() => {}) });

  return (
    <button type='button' onClick={() => mutate()}>
      Enviar
    </button>
  );
};

const renderLayout = ({
  route = '/example',
  children = <p>Contenido</p>,
}: { route?: string; children?: ReactNode } = {}) =>
  renderWithRouterAndQuery(<RootLayout navItems={navItems}>{children}</RootLayout>, { route });

const iconShape = (name: IconName) =>
  render(<Icon name={name} />).container.querySelector('svg')?.innerHTML;

describe('RootLayout', () => {
  it('shows the brand in the header, with the tagline for wide screens', () => {
    renderLayout();

    const header = within(screen.getByRole('banner'));

    expect(header.getByText('Yupana')).toBeInTheDocument();
    expect(header.getByText('finanzas personales')).toHaveClass('hidden', 'md:inline');
  });

  it('renders each nav item once, with its icon, inside a named navigation', () => {
    renderLayout();

    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    const links = nav.getAllByRole('link');

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/example', '/otro']);
    expect(nav.getByRole('link', { name: 'Ejemplo' })).toBeInTheDocument();
    expect(nav.getByRole('link', { name: 'Otro' })).toBeInTheDocument();
    expect(links.map((link) => link.querySelector('svg')?.innerHTML)).toEqual([
      iconShape('home'),
      iconShape('chart'),
    ]);
  });

  it('marks only the link of the active route as the current page', () => {
    renderLayout();

    expect(screen.getByRole('link', { name: 'Ejemplo' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Otro' })).not.toHaveAttribute('aria-current');
  });

  it('renders the children outside the header', () => {
    renderLayout();

    expect(within(screen.getByRole('main')).getByText('Contenido')).toBeInTheDocument();
    expect(within(screen.getByRole('banner')).queryByText('Contenido')).not.toBeInTheDocument();
  });

  it('reserves the scroll padding of the bottom bar on <html> only while mounted', () => {
    const { unmount } = renderLayout();

    expect(document.documentElement).toHaveClass('max-md:scroll-pb-23');

    unmount();

    expect(document.documentElement).not.toHaveClass('max-md:scroll-pb-23');
  });

  it('shows the loading bar while a query is in flight and removes it afterwards', async () => {
    let resolve: (value: string) => void = () => {};
    const promise = new Promise<string>((done) => {
      resolve = done;
    });
    renderLayout({ children: <Query queryFn={() => promise} /> });

    expect(await screen.findByRole('progressbar', { name: 'Cargando' })).toBeInTheDocument();

    resolve('Listo');

    await waitFor(() => expect(screen.queryByRole('progressbar')).not.toBeInTheDocument());
    expect(screen.getByText('Listo')).toBeInTheDocument();
  });

  it('shows the loading bar while a mutation is in flight', async () => {
    const user = userEvent.setup();
    renderLayout({ children: <Mutation /> });

    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(await screen.findByRole('progressbar', { name: 'Cargando' })).toBeInTheDocument();
  });

  it('shows no loading bar without activity', () => {
    renderLayout();

    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });
});
