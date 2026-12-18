import { HONEYPOT_FIELD } from '@/lib/contact/contact-message-schema';

interface IHoneypotFieldProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function HoneypotField({ value, onChange }: IHoneypotFieldProps): React.JSX.Element {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={`contact-${HONEYPOT_FIELD}`}>Leave this field empty</label>
      <input
        id={`contact-${HONEYPOT_FIELD}`}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
