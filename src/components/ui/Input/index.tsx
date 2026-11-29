import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string | null;
  counter?: string;
  leading?: ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    hint,
    error,
    counter,
    leading,
    className,
    containerClassName,
    id,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={clsx('w-full', containerClassName)}>
      {(label || counter) && (
        <div className="mb-2 flex items-baseline justify-between gap-2">
          {label && (
            <label
              htmlFor={inputId}
              className="text-[14px] font-semibold text-[var(--color-text-primary)]"
            >
              {label}
            </label>
          )}
          {counter && (
            <span className="text-[12px] font-semibold tabular-nums text-[var(--color-text-secondary)]">
              {counter}
            </span>
          )}
        </div>
      )}
      <div className="relative">
        {leading && (
          <span className="pointer-events-none absolute inset-y-0 start-4 flex items-center text-[var(--color-text-secondary)]">
            {leading}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={clsx(
            'w-full rounded-[14px] border bg-white px-4 text-[16px] text-[var(--color-navy)]',
            'min-h-[52px] outline-none transition placeholder:text-[var(--color-text-secondary)]',
            'border-[var(--color-border-input)] focus:border-[var(--color-blue-700)]',
            'focus:shadow-[var(--shadow-focus)]',
            leading ? 'ps-11' : '',
            error
              ? 'border-[var(--color-danger-500)] focus:border-[var(--color-danger-500)] focus:shadow-[0_0_0_3px_var(--color-danger-soft)]'
              : '',
            className,
          )}
          {...rest}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-[13px] font-medium text-[var(--color-danger-700)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-2 text-[12px] text-[var(--color-text-secondary)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
