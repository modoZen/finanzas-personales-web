import { useId, type FC, type ReactNode } from 'react';
import Icon from '../Icon/Icon';

interface FieldControlProps {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
}

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
}

const Field: FC<FieldProps> = ({ label, hint, error, id, className, children }) => {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;

  return (
    <div className={`flex flex-col gap-1 ${className ?? ''}`.trim()}>
      <label htmlFor={controlId} className='text-caption text-ink-muted'>
        {label}
      </label>
      {children({
        id: controlId,
        describedBy: error || hint ? messageId : undefined,
        invalid: Boolean(error),
      })}
      {error ? (
        <p id={messageId} className='flex items-center gap-1 text-small text-error'>
          <Icon name='alert' className='size-3.5' />
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className='text-small text-ink-muted'>
            {hint}
          </p>
        )
      )}
    </div>
  );
};

export default Field;
