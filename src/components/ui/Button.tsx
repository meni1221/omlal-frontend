import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-blue-700)] text-white shadow-[var(--shadow-pop)] hover:bg-[var(--color-blue-600)]',
  secondary:
    'bg-white text-[var(--color-navy)] border border-[var(--color-border-input)] shadow-[var(--shadow-sm)] hover:bg-[var(--color-surface-muted)]',
  ghost:
    'bg-transparent text-[var(--color-navy)] hover:bg-[rgba(20,33,61,0.07)]',
  danger:
    'bg-[var(--color-danger-700)] text-white shadow-[var(--shadow-sm)] hover:bg-[#9c1d24]',
  accent:
    'bg-[var(--color-orange-500)] text-[var(--color-navy)] shadow-[var(--shadow-orange)] hover:bg-[var(--color-orange-400)]',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 text-[14px] leading-5',
  md: 'min-h-[48px] px-5 text-[16px] leading-6',
  lg: 'min-h-[56px] px-6 text-[18px] leading-6',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    fullWidth = true,
    leadingIcon,
    trailingIcon,
    className,
    children,
    disabled,
    type = 'button',
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || loading;
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={clsx(
        'game-button inline-flex items-center justify-center gap-2 rounded-[20px] font-display font-bold',
        'transition-[transform,background-color,box-shadow,opacity] duration-[140ms]',
        'active:scale-[.97] disabled:pointer-events-none disabled:opacity-[.45] disabled:shadow-none',
        'select-none',
        fullWidth ? 'w-full' : 'w-auto',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {loading ? (
        <svg
          className="animate-spin"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        leadingIcon
      )}
      <span className="truncate">{children}</span>
      {trailingIcon}
    </button>
  );
});
