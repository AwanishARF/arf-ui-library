import { useEffect, useId, useRef, type ReactNode } from 'react'
import { cx } from './cx'
import { Glyph } from './Glyph'

type CheckProps = {
  label: ReactNode
  description?: ReactNode
  checked: boolean
  indeterminate?: boolean
  disabled?: boolean
  invalid?: boolean
  onChange: (checked: boolean) => void
}

/** Square checkbox. Checked fills with brand (slate-deep on paper). */
export function Checkbox({ label, description, checked, indeterminate, disabled, invalid, onChange }: CheckProps) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate
  }, [indeterminate])
  const on = checked || indeterminate
  return (
    <label htmlFor={id} className={cx('group flex items-start gap-3', disabled ? 'cursor-not-allowed opacity-100' : 'cursor-pointer')}>
      <span className="relative mt-0.5 inline-flex size-[18px] shrink-0">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange(e.target.checked)}
          className="peer absolute inset-0 m-0 cursor-[inherit] appearance-none opacity-0"
        />
        <span
          aria-hidden="true"
          className={cx(
            'inline-flex size-full items-center justify-center border transition-colors peer-focus-visible:focus-ring',
            disabled
              ? 'border-border bg-surface-sunken text-text-muted'
              : on
                ? 'border-brand bg-brand text-on-brand'
                : invalid
                  ? 'border-critical bg-surface'
                  : 'border-rule bg-surface group-hover:bg-hover',
          )}
        >
          {indeterminate ? <Glyph name="minus" size={14} /> : checked ? <Glyph name="check" size={14} /> : null}
        </span>
      </span>
      <span className="flex flex-col">
        <span className={cx('type-body-s font-medium', disabled ? 'text-text-muted' : 'text-text')}>{label}</span>
        {description ? <span className="type-body-s text-text-muted">{description}</span> : null}
      </span>
    </label>
  )
}

export type RadioVariant = 'default' | 'filled' | 'card'
export type RadioSize = 'sm' | 'md' | 'lg'

export type RadioProps = {
  label: ReactNode
  description?: ReactNode
  checked: boolean
  name: string
  value: string
  variant?: RadioVariant
  size?: RadioSize
  disabled?: boolean
  invalid?: boolean
  onChange: (value: string) => void
  className?: string
}

const radioDims: Record<RadioSize, { box: string; ring: string; dot: string }> = {
  sm: { box: 'size-[18px]', ring: 'size-[11px]', dot: 'size-[5px]' },
  md: { box: 'size-[22px]', ring: 'size-[14px]', dot: 'size-[6px]' },
  lg: { box: 'size-[26px]', ring: 'size-[16px]', dot: 'size-[7px]' },
}

/** Radio: circular radio indicator housed inside a square frame with a very light colour stroke. */
export function Radio({
  label,
  description,
  checked,
  name,
  value,
  variant = 'default',
  size = 'md',
  disabled,
  invalid,
  onChange,
  className,
}: RadioProps) {
  const id = useId()
  const dim = radioDims[size]
  const isFilled = variant === 'filled'
  const isCard = variant === 'card'

  return (
    <label
      htmlFor={id}
      className={cx(
        'group flex items-start gap-3 transition-colors',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        isCard && 'w-full border p-3',
        isCard &&
          (disabled
            ? 'border-border bg-surface-sunken'
            : checked
              ? 'border-brand bg-selected'
              : invalid
                ? 'border-critical bg-surface'
                : 'border-border bg-surface hover:border-border-strong hover:bg-hover'),
        className,
      )}
    >
      <span className={cx('relative mt-0.5 inline-flex shrink-0', dim.box)}>
        <input
          id={id}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={() => onChange(value)}
          className="peer absolute inset-0 m-0 cursor-[inherit] appearance-none opacity-0"
        />
        {/* Outer square with a very light colour stroke */}
        <span
          aria-hidden="true"
          className={cx(
            'inline-flex size-full items-center justify-center border transition-colors peer-focus-visible:focus-ring',
            disabled
              ? 'border-border/50 bg-surface-sunken'
              : invalid
                ? 'border-critical/40 bg-surface'
                : checked
                  ? 'border-brand/35 bg-surface'
                  : 'border-border/75 bg-surface group-hover:border-border group-hover:bg-surface-raised',
          )}
        >
          {/* Inner circular radio button */}
          <span
            className={cx(
              'inline-flex items-center justify-center rounded-round border-[1.5px] transition-colors',
              dim.ring,
              disabled
                ? checked
                  ? isFilled
                    ? 'border-border-strong bg-border-strong'
                    : 'border-border-strong bg-transparent'
                  : 'border-border bg-transparent'
                : invalid
                  ? 'border-critical bg-transparent'
                  : checked
                    ? isFilled
                      ? 'border-brand bg-brand'
                      : 'border-brand bg-transparent'
                    : 'border-border-strong bg-transparent group-hover:border-rule',
            )}
          >
            {checked ? (
              <span
                className={cx(
                  'rounded-round transition-transform',
                  dim.dot,
                  disabled ? (isFilled ? 'bg-surface' : 'bg-text-muted') : isFilled ? 'bg-on-brand' : 'bg-brand',
                )}
              />
            ) : null}
          </span>
        </span>
      </span>
      <span className="flex min-w-0 flex-col">
        <span className={cx(size === 'lg' ? 'type-body font-medium' : 'type-body-s font-medium', disabled ? 'text-text-muted' : 'text-text')}>
          {label}
        </span>
        {description ? <span className="type-body-s text-text-muted">{description}</span> : null}
      </span>
    </label>
  )
}
