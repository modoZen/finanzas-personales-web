import type { FC } from 'react';
import { Link } from 'react-router';

interface NotFoundPageProps {
  title?: string;
  message?: string;
  linkLabel?: string;
  linkTo?: string;
}

const NotFoundPage: FC<NotFoundPageProps> = ({
  title = 'Página no encontrada',
  message = 'La dirección que buscas no existe.',
  linkLabel = 'Volver al inicio',
  linkTo = '/',
}) => (
  <section className='flex flex-col items-center gap-4 py-16 text-center text-ink'>
    <h1 className='text-title'>{title}</h1>
    <p className='text-body text-ink-muted'>{message}</p>
    <Link to={linkTo} className='text-body text-primary underline hover:text-primary-hover'>
      {linkLabel}
    </Link>
  </section>
);

export default NotFoundPage;
