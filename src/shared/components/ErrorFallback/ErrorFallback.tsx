import type { FC } from 'react';
import Button from '../Button/Button';
import ErrorNotice from '../ErrorNotice/ErrorNotice';

const reloadPage = (): void => {
  window.location.reload();
};

const ErrorFallback: FC = () => (
  <ErrorNotice
    title='Algo salió mal'
    message='Ocurrió un error al mostrar esta página. Recarga la página para volver a intentarlo.'
    action={<Button onClick={reloadPage}>Recargar página</Button>}
  />
);

export default ErrorFallback;
