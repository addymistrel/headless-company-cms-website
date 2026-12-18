export interface IFormFieldProps {
  readonly name: string;
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly error?: string;
  readonly type?: 'text' | 'email';
  readonly autoComplete?: string;
  readonly maxLength?: number;
  readonly rows?: number;
  readonly hint?: string;
}

type FieldControlProps = Omit<IFormFieldProps, 'label' | 'hint'> & {
  readonly id: string;
  readonly errorId: string;
};

const CONTROL_CLASS =
  'w-full rounded-xl border bg-background px-4 py-3 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary';

export function FormField({ label, hint, ...control }: IFormFieldProps): React.JSX.Element {
  const id = `contact-${control.name}`;
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      <FieldControl {...control} id={id} errorId={errorId} />
      {control.error && (
        <p id={errorId} className="text-sm text-destructive">
          {control.error}
        </p>
      )}
    </div>
  );
}

function FieldControl({
  errorId,
  error,
  onChange,
  type = 'text',
  rows,
  ...attributes
}: FieldControlProps): React.JSX.Element {
  const shared = {
    ...attributes,
    required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `${CONTROL_CLASS} ${error ? 'border-destructive' : 'border-border'}`,
  };

  if (rows) {
    return <textarea {...shared} rows={rows} onChange={(event) => onChange(event.target.value)} />;
  }

  return <input {...shared} type={type} onChange={(event) => onChange(event.target.value)} />;
}
