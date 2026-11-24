import type { FC } from 'react';
import Button from '@/shared/components/Button/Button';
import ErrorFallback from '@/shared/components/ErrorFallback/ErrorFallback';
import EmptyState from '@/shared/components/EmptyState/EmptyState';
import ErrorNotice from '@/shared/components/ErrorNotice/ErrorNotice';
import Fab from '@/shared/components/Fab/Fab';
import IconButton from '@/shared/components/IconButton/IconButton';
import Icon, { type IconName } from '@/shared/components/Icon/Icon';
import Logo from '@/shared/components/Logo/Logo';
import LoadingBar from '@/shared/components/LoadingBar/LoadingBar';
import Spinner from '@/shared/components/Spinner/Spinner';

// Classes are written out in full: Tailwind only generates the ones it finds as literal text.
const colorTokens = [
  { name: 'bg', className: 'bg-bg' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'surface-muted', className: 'bg-surface-muted' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'ink-muted', className: 'bg-ink-muted' },
  { name: 'line', className: 'bg-line' },
  { name: 'control-border', className: 'bg-control-border' },
  { name: 'primary', className: 'bg-primary' },
  { name: 'primary-hover', className: 'bg-primary-hover' },
  { name: 'primary-soft', className: 'bg-primary-soft' },
  { name: 'primary-tint', className: 'bg-primary-tint' },
  { name: 'on-primary', className: 'bg-on-primary' },
  { name: 'income', className: 'bg-income' },
  { name: 'income-soft', className: 'bg-income-soft' },
  { name: 'income-surface', className: 'bg-income-surface' },
  { name: 'credit', className: 'bg-credit' },
  { name: 'credit-soft', className: 'bg-credit-soft' },
  { name: 'error', className: 'bg-error' },
  { name: 'error-soft', className: 'bg-error-soft' },
  { name: 'overlay', className: 'bg-overlay' },
] as const;

const textTokens = [
  { name: 'display', className: 'text-display' },
  { name: 'title', className: 'text-title' },
  { name: 'heading', className: 'text-heading' },
  { name: 'body-strong', className: 'text-body-strong' },
  { name: 'body', className: 'text-body' },
  { name: 'caption', className: 'text-caption' },
  { name: 'small', className: 'text-small' },
] as const;

const radiusTokens = [
  { name: 'sm', className: 'rounded-sm' },
  { name: 'md', className: 'rounded-md' },
  { name: 'lg', className: 'rounded-lg' },
  { name: 'xl', className: 'rounded-xl' },
  { name: 'pill', className: 'rounded-pill' },
] as const;

const shadowTokens = [
  { name: 'card', className: 'shadow-card' },
  { name: 'raised', className: 'shadow-raised' },
  { name: 'fab', className: 'shadow-fab' },
  { name: 'modal', className: 'shadow-modal' },
] as const;

const iconNames = [
  'plus',
  'close',
  'left',
  'right',
  'alert',
  'list',
] as const satisfies readonly IconName[];

const GalleryPage: FC = () => (
  <div className='flex flex-col gap-10 text-ink'>
    <h1 className='text-title'>Galería de componentes</h1>

    <section aria-labelledby='gallery-tokens' className='flex flex-col gap-6'>
      <h2 id='gallery-tokens' className='text-heading'>
        Tokens
      </h2>

      <div className='flex flex-col gap-2'>
        <h3 className='text-body-strong'>Colores</h3>
        <ul className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
          {colorTokens.map(({ name, className }) => (
            <li key={name} className='flex flex-col gap-1'>
              <div className={`h-12 rounded-md border border-line ${className}`} />
              <span className='text-caption'>{name}</span>
              <code className='text-small text-ink-muted'>{className}</code>
            </li>
          ))}
        </ul>
      </div>

      <div className='flex flex-col gap-2'>
        <h3 className='text-body-strong'>Estilos de texto</h3>
        <ul className='flex flex-col gap-3'>
          {textTokens.map(({ name, className }) => (
            <li key={name} className='flex flex-col'>
              <p className={className}>Gasto en supermercado</p>
              <p className='text-small text-ink-muted'>
                <span>{name}</span> · <code>{className}</code>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className='flex flex-col gap-2'>
        <h3 className='text-body-strong'>Radios</h3>
        <ul className='flex flex-wrap gap-4'>
          {radiusTokens.map(({ name, className }) => (
            <li key={name} className='flex flex-col gap-1'>
              <div className={`h-16 w-24 border border-line bg-surface-muted ${className}`} />
              <span className='text-caption'>{name}</span>
              <code className='text-small text-ink-muted'>{className}</code>
            </li>
          ))}
        </ul>
      </div>

      <div className='flex flex-col gap-2'>
        <h3 className='text-body-strong'>Sombras</h3>
        <ul className='flex flex-wrap gap-6'>
          {shadowTokens.map(({ name, className }) => (
            <li key={name} className='flex flex-col gap-2'>
              <div className={`h-16 w-24 rounded-md bg-surface ${className}`} />
              <span className='text-caption'>{name}</span>
              <code className='text-small text-ink-muted'>{className}</code>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby='gallery-logo' className='flex flex-col gap-2'>
      <h2 id='gallery-logo' className='text-heading'>
        Logo
      </h2>
      <div className='flex flex-wrap items-center gap-6'>
        <Logo />
        <Logo tagline />
        <Logo showName={false} />
      </div>
    </section>

    <section aria-labelledby='gallery-icon' className='flex flex-col gap-2'>
      <h2 id='gallery-icon' className='text-heading'>
        Icon
      </h2>
      <ul className='flex flex-wrap gap-6'>
        {iconNames.map((name) => (
          <li key={name} className='flex flex-col items-center gap-1'>
            <Icon name={name} className='text-ink' />
            <span className='text-caption'>{name}</span>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby='gallery-button' className='flex flex-col gap-4'>
      <h2 id='gallery-button' className='text-heading'>
        Button
      </h2>
      <div className='flex flex-wrap items-center gap-3'>
        <Button variant='primary'>Guardar</Button>
        <Button variant='secondary'>Cancelar</Button>
        <Button variant='ghost'>Ver detalle</Button>
        <Button variant='danger'>Eliminar</Button>
      </div>
      <div className='flex flex-wrap items-center gap-3'>
        <Button icon='plus'>Registrar movimiento</Button>
        <Button variant='secondary' icon='left'>
          Mes anterior
        </Button>
        <Button variant='secondary' icon='right'>
          Mes siguiente
        </Button>
      </div>
      <div className='flex flex-wrap items-center gap-3'>
        <Button disabled>Guardando…</Button>
        <Button variant='secondary' disabled>
          Cancelar
        </Button>
        <Button variant='ghost' disabled>
          Ver detalle
        </Button>
        <Button variant='danger' disabled>
          Eliminar
        </Button>
      </div>
    </section>

    <section aria-labelledby='gallery-icon-button' className='flex flex-col gap-2'>
      <h2 id='gallery-icon-button' className='text-heading'>
        IconButton
      </h2>
      <div className='flex flex-wrap items-center gap-3'>
        <IconButton icon='left' label='Mes anterior' />
        <IconButton icon='right' label='Mes siguiente' />
        <IconButton icon='close' label='Cerrar' />
        <IconButton icon='close' label='Cerrar (deshabilitado)' disabled />
      </div>
    </section>

    <section aria-labelledby='gallery-fab' className='flex flex-col gap-2'>
      <h2 id='gallery-fab' className='text-heading'>
        Fab
      </h2>
      <div className='flex flex-wrap items-center gap-3'>
        <Fab />
        <Fab disabled />
      </div>
    </section>

    <section aria-labelledby='gallery-spinner' className='flex flex-col gap-2'>
      <h2 id='gallery-spinner' className='text-heading'>
        Spinner
      </h2>
      <Spinner />
    </section>

    <section aria-labelledby='gallery-loading-bar' className='flex flex-col gap-2'>
      <h2 id='gallery-loading-bar' className='text-heading'>
        LoadingBar
      </h2>
      <LoadingBar />
    </section>

    <section aria-labelledby='gallery-empty-state' className='flex flex-col gap-4'>
      <h2 id='gallery-empty-state' className='text-heading'>
        EmptyState
      </h2>
      <EmptyState
        title='Aún no hay movimientos en noviembre'
        text='Registra tu primer ingreso o gasto y aquí verás cómo se mueve tu caja.'
        action={<Button icon='plus'>Registrar movimiento</Button>}
      />
      <EmptyState title='Sin datos' />
    </section>

    <section aria-labelledby='gallery-error-notice' className='flex flex-col gap-4'>
      <h2 id='gallery-error-notice' className='text-heading'>
        ErrorNotice
      </h2>
      <ErrorNotice title='Algo salió mal' />
      <ErrorNotice title='No se pudo guardar' message='Revisa tu conexión e inténtalo otra vez.' />
      <ErrorNotice
        title='No se pudieron cargar los movimientos'
        message='Revisa tu conexión e inténtalo otra vez.'
        action={<Button variant='secondary'>Reintentar</Button>}
      />
    </section>

    <section aria-labelledby='gallery-error-fallback' className='flex flex-col gap-2'>
      <h2 id='gallery-error-fallback' className='text-heading'>
        ErrorFallback
      </h2>
      <ErrorFallback />
    </section>
  </div>
);

export default GalleryPage;
