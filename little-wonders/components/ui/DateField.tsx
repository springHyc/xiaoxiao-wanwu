import Colors from '@/constants/Colors';

import type { DateFieldProps } from './DateField.types';

export function DateField({ value, label, min, max, onChange }: DateFieldProps) {
  return (
    <input
      type="date"
      aria-label={label}
      value={value}
      min={min}
      max={max}
      onInput={(event) => onChange(event.currentTarget.value)}
      onBlur={(event) => onChange(event.currentTarget.value)}
      style={{
        fontSize: 16, padding: 14, backgroundColor: Colors.surface, color: Colors.text,
        border: `1px solid ${Colors.border}`, borderRadius: 14, marginBottom: 14, boxSizing: 'border-box',
      }}
    />
  );
}
