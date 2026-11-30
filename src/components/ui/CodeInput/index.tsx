import { useId, useRef, useState } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import { CODE_LENGTH, normalizeCode } from '@/lib/validation';

export interface CodeInputProps {
  value: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
  disabled?: boolean;
  error?: string | null;
  helper?: string;
  label?: string;
  autoFocus?: boolean;
  id?: string;
}

export function CodeInput({
  value,
  onChange,
  onEnter,
  disabled = false,
  error,
  helper = he.home.joinHelper,
  label = he.home.joinLabel,
  autoFocus = false,
  id,
}: CodeInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const chars = Array.from(value);

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-2 block text-[14px] font-semibold text-[var(--color-text-primary)]"
      >
        {label}
      </label>

      <div
        dir="ltr"
        className={clsx(
          'code-cells relative mx-auto flex w-full max-w-[300px] justify-center gap-2 rounded-[14px]',
          error && 'animate-shake',
        )}
        onClick={() => inputRef.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && onEnter) onEnter();
        }}
      >
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          onChange={(event) => onChange(normalizeCode(event.target.value))}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && onEnter) onEnter();
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          autoFocus={autoFocus}
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={CODE_LENGTH}
          aria-label={he.a11y.codeLabel}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helperId}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        {Array.from({ length: CODE_LENGTH }).map((_, index) => {
          const char = chars[index] ?? '';
          const active = focused && index === Math.min(chars.length, CODE_LENGTH - 1);
          return (
            <div
              key={index}
              aria-hidden="true"
              className={clsx(
                'flex h-[52px] w-[46px] shrink-0 items-center justify-center rounded-[12px] border bg-white',
                'font-numeric text-[24px] font-extrabold text-[var(--color-navy)] tabular-nums',
                error
                  ? 'border-[var(--color-danger-500)] bg-[var(--color-danger-soft)]'
                  : active
                    ? 'border-[var(--color-blue-700)] shadow-[var(--shadow-focus)]'
                    : 'border-[var(--color-border-input)]',
                disabled && 'opacity-45',
              )}
            >
              {char || (active ? <span className="h-6 w-0.5 animate-pulse bg-[var(--color-blue-700)]" /> : '')}
            </div>
          );
        })}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-[13px] font-medium text-[var(--color-danger-700)]">
          {error}
        </p>
      ) : (
        <p id={helperId} className="mt-2 text-[12px] text-[var(--color-text-secondary)]">
          {helper}
        </p>
      )}
    </div>
  );
}
