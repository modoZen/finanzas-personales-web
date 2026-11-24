import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GalleryPage from '../GalleryPage';

const colors = [
  'bg',
  'surface',
  'surface-muted',
  'ink',
  'ink-muted',
  'line',
  'control-border',
  'primary',
  'primary-hover',
  'primary-soft',
  'primary-tint',
  'on-primary',
  'income',
  'income-soft',
  'income-surface',
  'credit',
  'credit-soft',
  'error',
  'error-soft',
  'overlay',
];
const textStyles = ['display', 'title', 'heading', 'body-strong', 'body', 'caption', 'small'];
const radii = ['sm', 'md', 'lg', 'xl', 'pill'];
const shadows = ['card', 'raised', 'fab', 'modal'];

const renderGallery = () => {
  render(<GalleryPage />);

  return (name: string) => screen.getByRole('region', { name });
};

describe('GalleryPage', () => {
  it('shows the gallery title', () => {
    renderGallery();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Galería de componentes' }),
    ).toBeInTheDocument();
  });

  it('exposes each section as a region named after its heading', () => {
    const region = renderGallery();

    for (const name of [
      'Tokens',
      'Logo',
      'Icon',
      'Button',
      'IconButton',
      'Fab',
      'Spinner',
      'LoadingBar',
      'EmptyState',
      'ErrorNotice',
      'ErrorFallback',
    ]) {
      expect(region(name)).toBeInTheDocument();
    }
    expect(screen.getAllByRole('region')).toHaveLength(11);
  });

  describe('tokens section', () => {
    it.each([
      ['colors', colors, 'Colores'],
      ['text styles', textStyles, 'Estilos de texto'],
      ['radii', radii, 'Radios'],
      ['shadows', shadows, 'Sombras'],
    ])('shows every token of the %s group by name', (_group, names, heading) => {
      const region = renderGallery();
      const tokens = region('Tokens');
      const group = within(tokens).getByRole('heading', { name: heading }).parentElement;

      for (const name of names) {
        expect(within(group as HTMLElement).getByText(name)).toBeInTheDocument();
      }
      expect(within(group as HTMLElement).getAllByRole('listitem')).toHaveLength(names.length);
    });

    it('shows the utility class that each token is applied with', () => {
      const region = renderGallery();
      const tokens = region('Tokens');

      expect(within(tokens).getByText('bg-primary')).toBeInTheDocument();
      expect(within(tokens).getByText('text-body-strong')).toBeInTheDocument();
      expect(within(tokens).getByText('rounded-pill')).toBeInTheDocument();
      expect(within(tokens).getByText('shadow-fab')).toBeInTheDocument();
    });
  });

  it('shows the logo in full, with the tagline and as the symbol alone', () => {
    const region = renderGallery();

    const section = within(region('Logo'));

    expect(section.getAllByText('Yupana')).toHaveLength(2);
    expect(section.getByText('finanzas personales')).toBeInTheDocument();
    expect(section.getByRole('img', { name: 'Yupana' })).toBeInTheDocument();
  });

  it('shows each icon with its name', () => {
    const region = renderGallery();

    const section = within(region('Icon'));

    expect(section.getAllByRole('listitem')).toHaveLength(6);
    for (const name of ['plus', 'close', 'left', 'right', 'alert', 'list']) {
      expect(section.getByText(name)).toBeInTheDocument();
    }
  });

  it('shows the four button variants, with an icon and disabled', () => {
    const region = renderGallery();

    const section = within(region('Button'));

    for (const name of ['Guardar', 'Ver detalle', 'Eliminar', 'Registrar movimiento']) {
      expect(section.getAllByRole('button', { name }).length).toBeGreaterThan(0);
    }
    expect(section.getAllByRole('button', { name: 'Cancelar' })).toHaveLength(2);
    expect(section.getByRole('button', { name: 'Guardando…' })).toBeDisabled();
    expect(section.getAllByRole('button', { name: 'Eliminar' })[1]).toBeDisabled();
  });

  it('shows the icon buttons by their labels, one of them disabled', () => {
    const region = renderGallery();

    const section = within(region('IconButton'));

    for (const name of ['Mes anterior', 'Mes siguiente', 'Cerrar']) {
      expect(section.getByRole('button', { name })).toBeInTheDocument();
    }
    expect(section.getByRole('button', { name: 'Cerrar (deshabilitado)' })).toBeDisabled();
  });

  it('shows the floating button, enabled and disabled', () => {
    const region = renderGallery();

    const buttons = within(region('Fab')).getAllByRole('button', { name: 'Registrar movimiento' });

    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toBeEnabled();
    expect(buttons[1]).toBeDisabled();
  });

  it('shows the spinner with its default label', () => {
    const region = renderGallery();

    expect(within(region('Spinner')).getByRole('status')).toHaveTextContent('Cargando…');
  });

  it('shows the loading bar with its default label', () => {
    const region = renderGallery();

    expect(
      within(region('LoadingBar')).getByRole('progressbar', { name: 'Cargando' }),
    ).toBeInTheDocument();
  });

  it('shows the empty state complete and with only a title', () => {
    const region = renderGallery();

    const section = within(region('EmptyState'));

    expect(section.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(section.getByRole('button', { name: 'Registrar movimiento' })).toBeInTheDocument();
  });

  it('shows the error notice with only a title, with a message and with an action', () => {
    const region = renderGallery();

    const section = within(region('ErrorNotice'));
    const alerts = section.getAllByRole('alert');

    expect(alerts).toHaveLength(3);
    expect(alerts[0]).toHaveTextContent('Algo salió mal');
    expect(alerts[1]).toHaveTextContent('No se pudo guardar');
    expect(within(alerts[2]).getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });

  it('shows the page failure notice with its reload button', () => {
    const region = renderGallery();

    const section = within(region('ErrorFallback'));

    expect(section.getByRole('alert')).toBeInTheDocument();
    expect(section.getByRole('button', { name: 'Recargar página' })).toBeInTheDocument();
  });
});
