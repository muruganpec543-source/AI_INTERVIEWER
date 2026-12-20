interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  required?: boolean;
}

export function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  maxLength,
  minLength,
  required = true,
}: FormFieldProps) {
  return (
    <label htmlFor={name} className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      <input
        id={name}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        minLength={minLength}
        required={required}
        className="w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-ink outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/15"
      />
    </label>
  );
}
