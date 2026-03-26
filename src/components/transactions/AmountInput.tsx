import { useRef, useEffect } from 'react';

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function AmountInput({ value, onChange }: AmountInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="flex items-center justify-center py-4">
      <span className="text-4xl font-bold text-[var(--color-text-muted)] mr-1">$</span>
      <input
        ref={inputRef}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          // Allow digits and one decimal point with up to 2 decimal places
          if (/^\d*\.?\d{0,2}$/.test(v) || v === '') {
            onChange(v);
          }
        }}
        placeholder="0.00"
        className="text-4xl font-bold text-[var(--color-text-primary)] bg-transparent outline-none w-48 text-center"
      />
    </div>
  );
}
