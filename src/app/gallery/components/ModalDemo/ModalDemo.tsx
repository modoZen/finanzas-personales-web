import { useState, type FC } from 'react';
import AmountField from '@/shared/components/AmountField/AmountField';
import Button from '@/shared/components/Button/Button';
import Modal from '@/shared/components/Modal/Modal';
import TextField from '@/shared/components/TextField/TextField';

interface ModalDemoProps {
  closeOnBackdrop?: boolean;
}

// A modal cannot be shown next to the rest of the gallery: it needs a button that opens it.
const ModalDemo: FC<ModalDemoProps> = ({ closeOnBackdrop = false }) => {
  const [open, setOpen] = useState(false);
  const close = (): void => setOpen(false);

  return (
    <>
      <Button variant='secondary' onClick={() => setOpen(true)}>
        {closeOnBackdrop ? 'Abrir con cierre por la capa' : 'Abrir modal'}
      </Button>
      {open && (
        <Modal
          title='Registrar movimiento'
          onClose={close}
          closeOnBackdrop={closeOnBackdrop}
          footer={
            <>
              <Button variant='secondary' onClick={close}>
                Cancelar
              </Button>
              <Button onClick={close}>Guardar</Button>
            </>
          }
        >
          <AmountField label='Monto' prefixText='S/' placeholder='0.00' />
          <TextField label='Fecha' type='date' defaultValue='2026-12-11' />
        </Modal>
      )}
    </>
  );
};

export default ModalDemo;
