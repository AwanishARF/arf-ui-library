import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'

export type CardVariant = 'default' | 'raised' | 'sunken' | 'interactive'

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant
  title?: ReactNode
  subtitle?: ReactNode
  code?: string
  status?: ReactNode
  actions?: ReactNode
  footer?: ReactNode
  children: ReactNode
}

/**
 * Airawat Card Component.
 * Strict blueprint design: 0px square corners, 1px rule/border, zero drop shadow.
 */
export function Card({
  variant = 'default',
  title,
  subtitle,
  code,
  status,
  actions,
  footer,
  className,
  children,
  ...rest
}: CardProps) {
  const hasHeader = title || subtitle || code || status || actions

  return (
    <div
      className={cx(
        'flex flex-col border border-border transition-colors',
        variant === 'raised' && 'bg-surface-raised',
        variant === 'sunken' && 'bg-surface-sunken',
        variant === 'default' && 'bg-surface',
        variant === 'interactive' && 'bg-surface cursor-pointer hover:border-rule hover:bg-hover',
        className,
      )}
      {...rest}
    >
      {hasHeader ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-raised px-4 py-2.5">
          <div className="flex min-w-0 flex-col gap-0.5">
            {title ? <h4 className="truncate type-heading font-medium text-text">{title}</h4> : null}
            {subtitle ? <p className="truncate type-caption text-text-muted">{subtitle}</p> : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {status}
            {code ? <span className="font-mono text-[11px] text-text-label uppercase">{code}</span> : null}
            {actions}
          </div>
        </div>
      ) : null}

      <div className="flex-1 p-5 text-text">
        {children}
      </div>

      {footer ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-raised px-4 py-2.5">
          {footer}
        </div>
      ) : null}
    </div>
  )
}

